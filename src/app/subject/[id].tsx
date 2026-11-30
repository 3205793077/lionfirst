import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  Button,
  Card,
  Chip,
  EmptyState,
  IconCircle,
  ProgressBar,
  Row,
  Screen,
  SectionTitle,
  StatTile,
} from '@/components/ui';
import { countPoints, getSubject, subjects } from '@/content';
import { difficultyMeta } from '@/theme';
import { usePalette } from '@/hooks/use-palette';
import { useProgress } from '@/store/progress';

/** 静态导出：为每个学科预渲染一份 HTML，避免动态路由在浏览器端二次渲染 */
export function generateStaticParams(): Record<string, string>[] {
  return subjects.map((subject) => ({ id: subject.id }));
}

type Tab = 'outline' | 'path' | 'quiz';

export default function SubjectDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const palette = usePalette();
  const { state, togglePoint } = useProgress();
  const [tab, setTab] = useState<Tab>('outline');
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>({});

  const subject = useMemo(() => getSubject(String(id)), [id]);

  if (!subject) {
    return (
      <Screen>
        <EmptyState icon="🤔" title="找不到这个学科" hint="返回上一页重新选择" />
      </Screen>
    );
  }

  const total = countPoints(subject);
  const done = subject.chapters.reduce(
    (sum, c) => sum + c.points.filter((p) => state.points[p.id]).length,
    0
  );
  const rec = state.quiz[subject.id];
  const accuracy =
    rec && rec.total > 0 ? Math.round((rec.correct / rec.total) * 100) : null;

  const tabs: { key: Tab; label: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
    { key: 'outline', label: '知识大纲', icon: 'list-outline' },
    { key: 'path', label: '学习路径', icon: 'git-branch-outline' },
    { key: 'quiz', label: '题库', icon: 'create-outline' },
  ];

  return (
    <Screen>
      {/* Hero */}
      <View style={[styles.hero, { backgroundColor: subject.color }]}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={22} color="#fff" />
        </Pressable>
        <View style={styles.heroTop}>
          <IconCircle emoji={subject.emoji} color="#FFFFFF" size={56} />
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

      {/* 指标 */}
      <Card style={styles.statsCard}>
        <StatTile value={`${done}/${total}`} label="知识点掌握" tone="primary" />
        <StatTile value={subject.questions.length} label="题目总数" tone="success" />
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

      {/* 分段切换 */}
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
      </View>

      {tab === 'outline' ? (
        <View>
          <SectionTitle
            title="知识大纲"
            subtitle={`共 ${subject.chapters.length} 章 · ${total} 个知识点`}
          />
          {subject.chapters.map((chapter) => {
            const open = openChapters[chapter.id];
            const chapterDone = chapter.points.filter(
              (p) => state.points[p.id]
            ).length;
            return (
              <Card key={chapter.id} style={styles.chapterCard}>
                <Pressable
                  onPress={() =>
                    setOpenChapters((prev) => ({
                      ...prev,
                      [chapter.id]: !prev[chapter.id],
                    }))
                  }>
                  <Row>
                    <View style={styles.chapterHead}>
                      <Text style={[styles.chapterTitle, { color: palette.text }]}>
                        {chapter.title}
                      </Text>
                      <Text
                        style={[styles.chapterGoal, { color: palette.textSecondary }]}>
                        {chapter.goal}
                      </Text>
                    </View>
                    <View style={styles.chapterRight}>
                      <Text
                        style={[styles.chapterCount, { color: palette.textMuted }]}>
                        {chapterDone}/{chapter.points.length}
                      </Text>
                      <Ionicons
                        name={open ? 'chevron-up' : 'chevron-down'}
                        size={18}
                        color={palette.textMuted}
                      />
                    </View>
                  </Row>
                </Pressable>

                <View style={styles.chapterProgress}>
                  <ProgressBar
                    value={chapterDone / chapter.points.length}
                    color={subject.color}
                    height={5}
                  />
                </View>

                {open ? (
                  <View style={styles.pointList}>
                    {chapter.points.map((point) => {
                      const mastered = !!state.points[point.id];
                      const meta = difficultyMeta[point.difficulty];
                      return (
                        <Pressable
                          key={point.id}
                          onPress={() =>
                            router.push({
                              pathname: '/point/[subjectId]/[pointId]',
                              params: { subjectId: subject.id, pointId: point.id },
                            })
                          }
                          style={[
                            styles.pointRow,
                            { borderTopColor: palette.border },
                          ]}>
                          <Pressable
                            hitSlop={8}
                            onPress={() => togglePoint(point.id)}
                            style={[
                              styles.check,
                              {
                                borderColor: mastered ? subject.color : palette.border,
                                backgroundColor: mastered ? subject.color : 'transparent',
                              },
                            ]}>
                            {mastered ? (
                              <Ionicons name="checkmark" size={13} color="#fff" />
                            ) : null}
                          </Pressable>
                          <View style={styles.pointMain}>
                            <Text
                              style={[
                                styles.pointTitle,
                                { color: palette.text },
                                mastered && styles.pointDone,
                              ]}>
                              {point.title}
                            </Text>
                            <Text
                              numberOfLines={2}
                              style={[styles.pointSummary, { color: palette.textSecondary }]}>
                              {point.summary}
                            </Text>
                            <View style={styles.pointMeta}>
                              <Chip
                                label={meta.label}
                                tone={meta.tone}
                                color={meta.tone === 'success' ? undefined : undefined}
                              />
                              <Chip label={`${point.minutes} 分钟`} />
                            </View>
                          </View>
                        </Pressable>
                      );
                    })}
                  </View>
                ) : null}
              </Card>
            );
          })}
        </View>
      ) : null}

      {tab === 'path' ? (
        <View>
          <SectionTitle
            title="学习路径"
            subtitle={`${subject.path.length} 个阶段 · 共 ${subject.path.reduce(
              (s, p) => s + p.durationWeeks,
              0
            )} 周`}
          />
          {subject.path.map((stage, i) => (
            <Card key={stage.id} style={styles.stageCard}>
              <View style={styles.stageHead}>
                <View
                  style={[
                    styles.stageIndex,
                    { backgroundColor: `${subject.color}1F` },
                  ]}>
                  <Text style={[styles.stageIndexText, { color: subject.color }]}>
                    {i + 1}
                  </Text>
                </View>
                <View style={styles.stageHeadText}>
                  <Text style={[styles.stageTitle, { color: palette.text }]}>
                    {stage.title}
                  </Text>
                  <Text style={[styles.stageDur, { color: palette.textMuted }]}>
                    建议 {stage.durationWeeks} 周
                  </Text>
                </View>
              </View>

              <Text style={[styles.stageMilestone, { color: palette.textSecondary }]}>
                🎯 {stage.milestone}
              </Text>

              <View style={styles.focusRow}>
                {stage.focus.map((f) => (
                  <Chip key={f} label={f} color={subject.color} />
                ))}
              </View>

              <Text style={[styles.taskTitle, { color: palette.text }]}>任务清单</Text>
              {stage.tasks.map((t) => (
                <View key={t} style={styles.stageTask}>
                  <Ionicons
                    name="ellipse"
                    size={6}
                    color={subject.color}
                    style={styles.taskDot}
                  />
                  <Text style={[styles.stageTaskText, { color: palette.textSecondary }]}>
                    {t}
                  </Text>
                </View>
              ))}
            </Card>
          ))}
        </View>
      ) : null}

      {tab === 'quiz' ? (
        <View>
          <SectionTitle title="题库" subtitle={`${subject.questions.length} 道题目`} />
          <Card>
            <Row>
              <Text style={[styles.examLabel, { color: palette.textSecondary }]}>
                已练习
              </Text>
              <Text style={[styles.examValue, { color: palette.text }]}>
                {rec ? `${rec.attempts} 次` : '尚未开始'}
              </Text>
            </Row>
            <Row>
              <Text style={[styles.examLabel, { color: palette.textSecondary }]}>
                累计正确
              </Text>
              <Text style={[styles.examValue, { color: palette.text }]}>
                {rec ? `${rec.correct}/${rec.total}` : '—'}
              </Text>
            </Row>
            <Row>
              <Text style={[styles.examLabel, { color: palette.textSecondary }]}>
                错题待复习
              </Text>
              <Text style={[styles.examValue, { color: palette.text }]}>
                {rec ? rec.wrongIds.length : 0} 题
              </Text>
            </Row>
            <Button
              label="开始练习"
              color={subject.color}
              style={styles.quizBtn}
              onPress={() =>
                router.push({
                  pathname: '/quiz/[subjectId]',
                  params: { subjectId: subject.id },
                })
              }
            />
          </Card>
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: 22,
    padding: 20,
    marginTop: 8,
    gap: 14,
  },
  backBtn: { alignSelf: 'flex-start' },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  heroTitleWrap: { flex: 1 },
  heroTitle: { fontSize: 24, fontWeight: '800', color: '#fff' },
  heroTagline: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 3,
  },
  heroDesc: {
    fontSize: 13,
    lineHeight: 21,
    color: 'rgba(255,255,255,0.9)',
  },
  heroBadge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  heroBadgeText: { fontSize: 12, color: 'rgba(255,255,255,0.9)' },
  statsCard: {
    flexDirection: 'row',
    marginTop: 14,
    gap: 8,
  },
  examCard: { marginTop: 14 },
  examLabel: { fontSize: 13, width: 64 },
  examValue: { fontSize: 13, flex: 1, fontWeight: '600' },
  examNote: { fontSize: 12, lineHeight: 19, marginTop: 10 },
  segment: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 4,
    marginTop: 16,
    borderWidth: 0.5,
  },
  segmentItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 9,
    borderRadius: 9,
  },
  segmentText: { fontSize: 13, fontWeight: '600' },
  chapterCard: { marginBottom: 12 },
  chapterHead: { flex: 1 },
  chapterTitle: { fontSize: 16, fontWeight: '700' },
  chapterGoal: { fontSize: 12, lineHeight: 18, marginTop: 3 },
  chapterRight: { alignItems: 'center', gap: 4 },
  chapterCount: { fontSize: 12 },
  chapterProgress: { marginTop: 10 },
  pointList: { marginTop: 6 },
  pointRow: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 12,
    borderTopWidth: 0.5,
  },
  check: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  pointMain: { flex: 1 },
  pointTitle: { fontSize: 14, fontWeight: '600' },
  pointDone: { opacity: 0.55 },
  pointSummary: { fontSize: 12, lineHeight: 18, marginTop: 3 },
  pointMeta: { flexDirection: 'row', gap: 6, marginTop: 7 },
  stageCard: { marginBottom: 12 },
  stageHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stageIndex: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageIndexText: { fontSize: 15, fontWeight: '800' },
  stageHeadText: { flex: 1 },
  stageTitle: { fontSize: 16, fontWeight: '700' },
  stageDur: { fontSize: 12, marginTop: 2 },
  stageMilestone: { fontSize: 13, lineHeight: 20, marginTop: 12 },
  focusRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  taskTitle: { fontSize: 13, fontWeight: '700', marginTop: 14, marginBottom: 6 },
  stageTask: { flexDirection: 'row', gap: 8, marginTop: 5 },
  taskDot: { marginTop: 6 },
  stageTaskText: { fontSize: 12.5, lineHeight: 19, flex: 1 },
  quizBtn: { marginTop: 16 },
});
