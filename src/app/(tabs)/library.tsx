import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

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
import { countPoints, subjects, totalPoints, totalQuestions } from '@/content';
import type { Difficulty, Subject } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { useProgress } from '@/store/progress';
import { difficultyMeta, fontSize, spacing } from '@/theme';

/** 学科整体的难度取所有知识点里的最高一档 */
function subjectDifficulty(subject: Subject): Difficulty {
  let highest: Difficulty = 1;
  subject.chapters.forEach((chapter) => {
    chapter.points.forEach((point) => {
      if (point.difficulty > highest) highest = point.difficulty;
    });
  });
  return highest;
}

export default function LibraryScreen() {
  const palette = usePalette();
  const { state } = useProgress();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return subjects;
    return subjects.filter(
      (subject) =>
        subject.name.toLowerCase().includes(keyword) ||
        subject.shortName.toLowerCase().includes(keyword) ||
        subject.tagline.toLowerCase().includes(keyword)
    );
  }, [query]);

  const generalSubjects = filtered.filter((subject) => subject.category === 'general');
  const examSubjects = filtered.filter((subject) => subject.category === 'exam');

  const mastered = subjects.reduce(
    (sum, subject) =>
      sum +
      subject.chapters.reduce(
        (inner, chapter) => inner + chapter.points.filter((p) => state.points[p.id]).length,
        0
      ),
    0
  );

  const renderSubjectCard = (subject: Subject) => {
    const total = countPoints(subject);
    const done = subject.chapters.reduce(
      (sum, chapter) => sum + chapter.points.filter((p) => state.points[p.id]).length,
      0
    );
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    const meta = difficultyMeta[subjectDifficulty(subject)];

    return (
      <Card
        key={subject.id}
        onPress={() => router.push({ pathname: '/subject/[id]', params: { id: subject.id } })}
        style={styles.subjectCard}>
        <View style={styles.subjectHead}>
          <IconCircle emoji={subject.emoji} color={subject.color} size={46} />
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
          <Chip label={`${total} 个知识点`} />
          <Chip label={`${subject.questions.length} 道题`} />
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
      {/* 标题 */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: palette.text }]}>学科库</Text>
        <Text style={[styles.subtitle, { color: palette.textSecondary }]}>
          通识领域打基础，考试认证冲目标。每个学科都配了大纲、学习路径和题库。
        </Text>
      </View>

      {/* 搜索 */}
      <Card style={styles.searchCard}>
        <View style={styles.searchRow}>
          <Ionicons name="search" size={16} color={palette.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="搜索学科名称或关键词"
            placeholderTextColor={palette.textMuted}
            style={[styles.searchInput, { color: palette.text }]}
            returnKeyType="search"
            autoCorrect={false}
            clearButtonMode="never"
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={16} color={palette.textMuted} />
            </Pressable>
          ) : null}
        </View>
      </Card>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState
            icon="🔍"
            title="没有找到相关学科"
            hint="换个关键词试试，比如「经济」「计算机」"
          />
        </Card>
      ) : null}

      {/* 通识领域 */}
      {generalSubjects.length > 0 ? (
        <View>
          <SectionTitle
            title="通识领域"
            subtitle={`${generalSubjects.length} 个学科 · 打好共同基础`}
          />
          {generalSubjects.map(renderSubjectCard)}
        </View>
      ) : null}

      {/* 考试认证 */}
      {examSubjects.length > 0 ? (
        <View>
          <SectionTitle
            title="考试认证"
            subtitle={`${examSubjects.length} 个学科 · 目标考试备考`}
          />
          {examSubjects.map(renderSubjectCard)}
        </View>
      ) : null}

      {/* 全站概览 */}
      <SectionTitle title="全站学习概览" />
      <Card>
        <View style={styles.overviewRow}>
          <StatTile value={totalPoints} label="知识点总数" tone="primary" />
          <StatTile value={mastered} label="已掌握" tone="success" />
          <StatTile value={totalQuestions} label="题目总数" tone="warn" />
        </View>
        <View style={styles.overviewProgress}>
          <ProgressBar
            value={totalPoints === 0 ? 0 : mastered / totalPoints}
            height={8}
          />
          <Text style={[styles.overviewHint, { color: palette.textMuted }]}>
            已掌握 {mastered} / {totalPoints} 个知识点
          </Text>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: spacing.sm, gap: spacing.sm },
  title: { fontSize: fontSize.display, fontWeight: '800' },
  subtitle: { fontSize: fontSize.small, lineHeight: 20 },
  searchCard: { marginTop: spacing.lg, paddingVertical: spacing.md },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  searchInput: {
    flex: 1,
    fontSize: fontSize.body,
    paddingVertical: spacing.xs,
    height: 32,
  },
  subjectCard: { marginBottom: spacing.md, gap: spacing.md },
  subjectHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  subjectInfo: { flex: 1, gap: spacing.xs },
  subjectName: { fontSize: fontSize.title, fontWeight: '700' },
  subjectTagline: { fontSize: fontSize.caption, lineHeight: 17 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  progressHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  progressLabel: { fontSize: fontSize.caption },
  progressValue: { fontSize: fontSize.caption, fontWeight: '700' },
  overviewRow: { flexDirection: 'row', gap: spacing.sm },
  overviewProgress: { marginTop: spacing.lg, gap: spacing.sm },
  overviewHint: { fontSize: fontSize.caption },
});
