import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  Card,
  Chip,
  EmptyState,
  IconCircle,
  ProgressBar,
  Screen,
  SectionTitle,
  StatTile,
} from '@/components/ui';
import {
  CATEGORY_META,
  CATEGORY_ORDER,
  countUnits,
  subjects,
  totalQuestions,
  totalUnits,
} from '@/content';
import type { Subject } from '@/content/types';
import { usePalette } from '@/hooks/use-palette';
import { useLibrary } from '@/store/library';
import { useNotes } from '@/store/notes';
import { useProgress } from '@/store/progress';
import { difficultyMeta, fontSize, radius, spacing } from '@/theme';

/** 学科整体的难度取所有单元里的最高一档 */
function subjectDifficulty(subject: Subject): 1 | 2 | 3 {
  let highest: 1 | 2 | 3 = 1;
  subject.modules.forEach((m) =>
    m.units.forEach((u) => {
      if (u.difficulty > highest) highest = u.difficulty;
    })
  );
  return highest;
}

export default function LibraryScreen() {
  const palette = usePalette();
  const { state } = useProgress();
  const { notes } = useNotes();
  const { queue, resources } = useLibrary();

  const mastered = useMemo(
    () =>
      subjects.reduce(
        (sum, s) =>
          sum +
          s.modules.reduce(
            (inner, m) => inner + m.units.filter((u) => state.units[u.id]).length,
            0
          ),
        0
      ),
    [state.units]
  );

  const pendingQueue = queue.filter((q) => !q.done).length;

  const overviewEntries = [
    {
      key: 'queue',
      icon: 'list-outline' as const,
      label: '学习队列',
      count: pendingQueue,
      hint: '自己排的学习顺序',
      to: '/queue' as const,
    },
    {
      key: 'notes',
      icon: 'create-outline' as const,
      label: '我的笔记',
      count: notes.length,
      hint: '学到的写成自己的',
      to: '/notes' as const,
    },
    {
      key: 'resources',
      icon: 'link-outline' as const,
      label: '资源库',
      count: resources.length,
      hint: '外部书、课与工具',
      to: '/resources' as const,
    },
    {
      key: 'search',
      icon: 'search-outline' as const,
      label: '全局搜索',
      count: totalUnits,
      hint: '搜单元、书名、术语、笔记',
      to: '/search' as const,
    },
  ];

  const renderSubjectCard = (subject: Subject) => {
    const total = countUnits(subject);
    const done = subject.modules.reduce(
      (sum, m) => sum + m.units.filter((u) => state.units[u.id]).length,
      0
    );
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    const meta = difficultyMeta[subjectDifficulty(subject)];
    const packCount = subject.questionPacks
      ? subject.questionPacks.reduce((n, p) => n + p.questions.length, 0)
      : 0;

    return (
      <Card
        key={subject.id}
        onPress={() => router.push({ pathname: '/subject/[id]', params: { id: subject.id } })}
        style={styles.subjectCard}>
        <View style={styles.subjectHead}>
          <IconCircle emoji={subject.emoji} color={subject.color} size={44} />
          <View style={styles.subjectInfo}>
            <Text style={[styles.subjectName, { color: palette.text }]}>{subject.name}</Text>
            <Text style={[styles.subjectTagline, { color: palette.textSecondary }]} numberOfLines={2}>
              {subject.tagline}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={palette.textMuted} />
        </View>

        <View style={styles.chipRow}>
          <Chip label={`难度 ${meta.label}`} tone={meta.tone} />
          <Chip label={`${subject.modules.length} 个模块`} />
          <Chip label={`${total} 个单元`} />
          {packCount > 0 ? <Chip label={`${packCount} 道题`} /> : null}
        </View>

        <View style={styles.progressHead}>
          <Text style={[styles.progressLabel, { color: palette.textSecondary }]}>掌握进度</Text>
          <Text style={[styles.progressValue, { color: subject.color }]}>
            {done}/{total} · {pct}%
          </Text>
        </View>
        <ProgressBar value={total === 0 ? 0 : done / total} color={subject.color} height={7} />
      </Card>
    );
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={[styles.title, { color: palette.text }]}>库</Text>
        <Text style={[styles.subtitle, { color: palette.textSecondary }]}>
          通识打基础、工具能上手、思想慢慢长、考证按官方口径。想到哪学哪。
        </Text>
      </View>

      {/* 库总览 */}
      <View style={styles.overviewGrid}>
        {overviewEntries.map((e) => (
          <Pressable
            key={e.key}
            onPress={() => router.push(e.to)}
            style={({ pressed }) => [
              styles.overviewCard,
              { backgroundColor: palette.surface, borderColor: palette.border },
              pressed && { backgroundColor: palette.surfaceAlt },
            ]}>
            <Ionicons name={e.icon} size={20} color={palette.primary} />
            <Text style={[styles.overviewLabel, { color: palette.text }]}>{e.label}</Text>
            <Text style={[styles.overviewCount, { color: palette.primary }]}>{e.count}</Text>
            <Text style={[styles.overviewHint, { color: palette.textMuted }]} numberOfLines={1}>
              {e.hint}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* 全站概览 */}
      <SectionTitle title="全站概览" subtitle="所有内容都存在本机，不联网、不上传" />
      <Card>
        <View style={styles.statsRow}>
          <StatTile value={totalUnits} label="内容单元" tone="primary" />
          <StatTile value={mastered} label="已掌握" tone="success" />
          <StatTile value={totalQuestions} label="练习题" tone="warn" />
        </View>
        <View style={styles.overviewProgress}>
          <ProgressBar value={totalUnits === 0 ? 0 : mastered / totalUnits} height={8} />
          <Text style={[styles.overviewHint, { color: palette.textMuted }]}>
            已掌握 {mastered} / {totalUnits} 个单元
          </Text>
        </View>
      </Card>

      {/* 四类分组 */}
      {CATEGORY_ORDER.map((cat) => {
        const list = subjects.filter((s) => s.category === cat);
        if (list.length === 0) return null;
        const meta = CATEGORY_META[cat];
        return (
          <View key={cat}>
            <SectionTitle title={`${meta.icon} ${meta.label}`} subtitle={meta.desc} />
            {list.map(renderSubjectCard)}
          </View>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: spacing.sm, gap: spacing.sm },
  title: { fontSize: fontSize.display, fontWeight: '800' },
  subtitle: { fontSize: fontSize.small, lineHeight: 20 },
  overviewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  overviewCard: {
    flexGrow: 1,
    flexBasis: '46%',
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: 2,
  },
  overviewLabel: { fontSize: fontSize.small, fontWeight: '700' },
  overviewCount: { fontSize: fontSize.heading, fontWeight: '800' },
  overviewHint: { fontSize: fontSize.caption },
  statsRow: { flexDirection: 'row', gap: spacing.sm },
  overviewProgress: { marginTop: spacing.lg, gap: spacing.sm },
  subjectCard: { marginBottom: spacing.md, gap: spacing.md },
  subjectHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  subjectInfo: { flex: 1, gap: spacing.xs },
  subjectName: { fontSize: fontSize.title, fontWeight: '700' },
  subjectTagline: { fontSize: fontSize.caption, lineHeight: 17 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  progressHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressLabel: { fontSize: fontSize.caption },
  progressValue: { fontSize: fontSize.caption, fontWeight: '700' },
});
