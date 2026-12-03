import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ModuleCard } from '@/components/module-renderer';
import {
  Card,
  EmptyState,
  IconCircle,
  Row,
  Screen,
  SectionTitle,
  StatTile,
} from '@/components/ui';
import { countUnits, getSubject, subjects } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { useProgress } from '@/store/progress';
import { fontSize, radius, spacing } from '@/theme';

/** 静态导出：为每个学科预渲染一份 HTML，避免动态路由在浏览器端二次渲染 */
export function generateStaticParams(): Record<string, string>[] {
  return subjects.map((subject) => ({ id: subject.id }));
}

type Tab = 'modules' | 'path' | 'quiz';

export default function SubjectDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const palette = usePalette();
  const { state } = useProgress();
  const [tab, setTab] = useState<Tab>('modules');

  const subject = useMemo(() => getSubject(String(id)), [id]);

  if (!subject) {
    return (
      <Screen>
        <EmptyState icon="🤔" title="找不到这个学科" hint="返回上一页重新选择" />
      </Screen>
    );
  }

  const total = countUnits(subject);
  const done = subject.modules.reduce(
    (sum, m) => sum + m.units.filter((u) => state.units[u.id]).length,
    0
  );
  const rec = state.quiz[subject.id];
  const accuracy = rec && rec.total > 0 ? Math.round((rec.correct / rec.total) * 100) : null;
  const packCount = subject.questionPacks
    ? subject.questionPacks.reduce((n, p) => n + p.questions.length, 0)
    : 0;

  const tabs: { key: Tab; label: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
    { key: 'modules', label: '模块', icon: 'grid-outline' },
    { key: 'path', label: '路径', icon: 'git-branch-outline' },
  ];
  // 题库是可选包，没有练习包的学科不显示题库分段
  if (packCount > 0) {
    tabs.push({ key: 'quiz', label: '题库', icon: 'create-outline' });
  }

  return (
    <Screen>
      <View style={[styles.hero, { backgroundColor: subject.color }]}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={22} color="#fff" />
        </Pressable>
        <View style={styles.heroTop}>
          <IconCircle emoji={subject.emoji} color="#FFFFFF" size={52} />
          <View style={styles.heroTitleWrap}>
            <Text style={styles.heroTitle}>{subject.name}</Text>
            <Text style={styles.heroTagline}>{subject.tagline}</Text>
          </View>
        </View>
        <Text style={styles.heroDesc}>{subject.description}</Text>
        {subject.examInfo ? (
          <View style={styles.heroBadge}>
            <Ionicons name="ribbon-outline" size={14} color="#fff" />
            <Text style={styles.heroBadgeText}>{subject.examInfo.name}</Text>
          </View>
        ) : null}
      </View>

      <Card style={styles.statsCard}>
        <StatTile value={`${done}/${total}`} label="单元掌握" tone="primary" />
        {packCount > 0 ? (
          <StatTile value={packCount} label="题目总数" tone="success" />
        ) : (
          <StatTile value={subject.modules.length} label="模块数" tone="success" />
        )}
        <StatTile
          value={accuracy === null ? '—' : `${accuracy}%`}
          label="答题正确率"
          tone="warn"
        />
      </Card>

      {subject.examInfo ? (
        <Card style={styles.examCard}>
          <SectionTitle title="考试信息" />
          <Row>
            <Text style={[styles.examLabel, { color: palette.textSecondary }]}>科目</Text>
            <Text style={[styles.examValue, { color: palette.text }]}>
              {subject.examInfo.subjects.join(' / ')}
            </Text>
          </Row>
          <Row>
            <Text style={[styles.examLabel, { color: palette.textSecondary }]}>时长</Text>
            <Text style={[styles.examValue, { color: palette.text }]}>
              {subject.examInfo.duration}
            </Text>
          </Row>
          <Row>
            <Text style={[styles.examLabel, { color: palette.textSecondary }]}>及格</Text>
            <Text style={[styles.examValue, { color: palette.text }]}>
              {subject.examInfo.passRule}
            </Text>
          </Row>
          <Text style={[styles.examNote, { color: palette.textSecondary }]}>
            {subject.examInfo.note}
          </Text>
        </Card>
      ) : null}

      <View
        style={[
          styles.segment,
          { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
        ]}>
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <Pressable
              key={t.key}
              onPress={() => setTab(t.key)}
              style={[
                styles.segmentItem,
                active && { backgroundColor: palette.surface },
              ]}>
              <Ionicons
                name={t.icon}
                size={15}
                color={active ? subject.color : palette.textMuted}
              />
              <Text
                style={[
                  styles.segmentText,
                  { color: active ? palette.text : palette.textSecondary },
                ]}>
                {t.label}
              </Text>
            </Pressable>
          );
        })}
        <Pressable
          onPress={() =>
            router.push({ pathname: '/subject/[id]/outline', params: { id: subject.id } })
          }
          style={[styles.segmentItem, { backgroundColor: 'transparent' }]}>
          <Ionicons name="list-outline" size={15} color={palette.textMuted} />
          <Text style={[styles.segmentText, { color: palette.textSecondary }]}>全量</Text>
        </Pressable>
      </View>

      {tab === 'modules' ? (
        <View>
          <SectionTitle
            title="内容模块"
            subtitle={`共 ${subject.modules.length} 个模块 · ${total} 个单元`}
          />
          {subject.modules.map((m, i) => (
            <ModuleCard
              key={m.id}
              module={m}
              subjectId={subject.id}
              color={subject.color}
              defaultOpen={i === 0}
            />
          ))}
        </View>
      ) : null}

      {tab === 'path' ? (
        <View>
          <SectionTitle title="学习路径" subtitle={`${subject.path.length} 个阶段`} />
          {subject.path.map((stage, i) => (
            <Card key={stage.id} style={styles.stageCard}>
              <View style={styles.stageHead}>
                <View style={[styles.stageNo, { backgroundColor: subject.color }]}>
                  <Text style={styles.stageNoText}>{i + 1}</Text>
                </View>
                <Text style={[styles.stageTitle, { color: palette.text }]}>{stage.title}</Text>
                <Text style={[styles.stageWeeks, { color: palette.textMuted }]}>
                  {stage.durationWeeks} 周
                </Text>
              </View>
              <Text style={[styles.stageMilestone, { color: palette.textSecondary }]}>
                {stage.milestone}
              </Text>
              <View style={styles.focusRow}>
                {stage.focus.map((f) => (
                  <View
                    key={f}
                    style={[styles.focusChip, { backgroundColor: palette.surfaceAlt }]}>
                    <Text style={[styles.focusText, { color: palette.textSecondary }]}>{f}</Text>
                  </View>
                ))}
              </View>
              {stage.tasks.map((t) => (
                <View key={t} style={styles.taskRow}>
                  <Ionicons name="ellipse" size={6} color={palette.textMuted} />
                  <Text style={[styles.taskText, { color: palette.textSecondary }]}>{t}</Text>
                </View>
              ))}
            </Card>
          ))}
        </View>
      ) : null}

      {tab === 'quiz' && subject.questionPacks ? (
        <View>
          <SectionTitle title="练习包" subtitle={`共 ${packCount} 道题`} />
          {subject.questionPacks.map((pack) => (
            <Card
              key={pack.id}
              onPress={() =>
                router.push({
                  pathname: '/quiz/[subjectId]',
                  params: { subjectId: subject.id },
                })
              }
              style={styles.packCard}>
              <Text style={[styles.packTitle, { color: palette.text }]}>{pack.title}</Text>
              <Text style={[styles.packMeta, { color: palette.textMuted }]}>
                {pack.questions.length} 道题 · 带解析
              </Text>
            </Card>
          ))}
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: radius.xl, padding: spacing.lg, gap: spacing.sm },
  backBtn: { alignSelf: 'flex-start', padding: spacing.xs },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  heroTitleWrap: { flex: 1, gap: 2 },
  heroTitle: { color: '#fff', fontSize: fontSize.heading, fontWeight: '800' },
  heroTagline: { color: '#fff', fontSize: fontSize.caption, opacity: 0.9 },
  heroDesc: { color: '#fff', fontSize: fontSize.small, lineHeight: 21, opacity: 0.92 },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  heroBadgeText: { color: '#fff', fontSize: fontSize.caption, fontWeight: '600' },
  statsCard: { marginTop: spacing.md, flexDirection: 'row', gap: spacing.sm },
  examCard: { marginTop: spacing.md, gap: spacing.xs },
  examLabel: { fontSize: fontSize.caption, width: 44 },
  examValue: { flex: 1, fontSize: fontSize.small },
  examNote: { fontSize: fontSize.caption, lineHeight: 18, marginTop: spacing.xs },
  segment: {
    flexDirection: 'row',
    borderRadius: radius.md,
    padding: 3,
    marginTop: spacing.lg,
    gap: 2,
  },
  segmentItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  segmentText: { fontSize: fontSize.caption, fontWeight: '600' },
  stageCard: { marginBottom: spacing.md, gap: spacing.sm },
  stageHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  stageNo: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageNoText: { color: '#fff', fontSize: fontSize.caption, fontWeight: '800' },
  stageTitle: { flex: 1, fontSize: fontSize.title, fontWeight: '700' },
  stageWeeks: { fontSize: fontSize.caption },
  stageMilestone: { fontSize: fontSize.small, lineHeight: 21 },
  focusRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  focusChip: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radius.sm },
  focusText: { fontSize: fontSize.caption },
  taskRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  taskText: { flex: 1, fontSize: fontSize.small, lineHeight: 20 },
  packCard: { marginBottom: spacing.sm, gap: 2 },
  packTitle: { fontSize: fontSize.title, fontWeight: '700' },
  packMeta: { fontSize: fontSize.caption },
});
