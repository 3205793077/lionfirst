import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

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
import { CATEGORY_META, CATEGORY_ORDER, subjects, totalQuestions, questionsOf } from '@/content';
import type { Question, Subject, SubjectCategory } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { useProgress } from '@/store/progress';
import { fontSize, spacing } from '@/theme';

type FilterKey = 'all' | SubjectCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: '全部' },
  ...CATEGORY_ORDER.map((c) => ({ key: c as FilterKey, label: CATEGORY_META[c].label })),
];

interface WrongItem {
  question: Question;
  subject: Subject;
}

/** 题干摘要：最多 40 个字 */
function summarize(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > 40 ? `${clean.slice(0, 40)}…` : clean;
}

export default function PracticeScreen() {
  const palette = usePalette();
  const { state, clearWrongAnswers } = useProgress();
  const [filter, setFilter] = useState<FilterKey>('all');

  // 题库从学科必填项降级为可选练习包：没有练习包的学科不出现
  const packSubjects = useMemo(
    () => subjects.filter((s) => (s.questionPacks?.length ?? 0) > 0),
    []
  );

  const visibleSubjects = useMemo(
    () => packSubjects.filter((s) => filter === 'all' || s.category === filter),
    [packSubjects, filter]
  );

  const stats = useMemo(() => {
    let practiced = 0;
    let correct = 0;
    let wrong = 0;
    for (const subject of subjects) {
      const record = state.quiz[subject.id];
      if (!record) continue;
      practiced += record.total;
      correct += record.correct;
      wrong += record.wrongIds.length;
    }
    const accuracy = practiced > 0 ? Math.round((correct / practiced) * 100) : 0;
    return { practiced, correct, wrong, accuracy };
  }, [state.quiz]);

  /** 汇总所有学科的错题，并找回题目本身 */
  const wrongItems = useMemo<WrongItem[]>(() => {
    const items: WrongItem[] = [];
    for (const subject of subjects) {
      const record = state.quiz[subject.id];
      if (!record) continue;
      for (const questionId of record.wrongIds) {
        const question = questionsOf(subject).find((q) => q.id === questionId);
        if (question) items.push({ question, subject });
      }
    }
    return items;
  }, [state.quiz]);

  const visibleWrongItems = wrongItems.filter(
    (item) => filter === 'all' || item.subject.category === filter
  );

  const openQuiz = (subjectId: string) => {
    router.push({ pathname: '/quiz/[subjectId]', params: { subjectId } });
  };

  const handleResetWrong = () => {
    const subjectsWithWrong = subjects.filter(
      (s) => (state.quiz[s.id]?.wrongIds.length ?? 0) > 0
    );
    if (subjectsWithWrong.length === 0) {
      Alert.alert('错题本是空的', '当前没有任何错题记录，不需要重新开始。');
      return;
    }
    Alert.alert(
      '重新开始',
      `确定要清空 ${subjectsWithWrong.length} 个学科的错题记录吗？清空后无法恢复。`,
      [
        { text: '取消', style: 'cancel' },
        {
          text: '清空错题',
          style: 'destructive',
          onPress: () => {
            subjectsWithWrong.forEach((s) => clearWrongAnswers(s.id));
          },
        },
      ]
    );
  };

  return (
    <Screen bottomInset={16}>
      {/* 总览 */}
      <Card style={[styles.overview, { backgroundColor: palette.primarySoft }]}>
        <Text style={[styles.overviewEyebrow, { color: palette.textSecondary }]}>题库总览</Text>
        <Text style={[styles.overviewTitle, { color: palette.text }]}>
          全站 {totalQuestions} 道题，已练 {stats.practiced} 道
        </Text>
        <View style={styles.statRow}>
          <StatTile value={totalQuestions} label="题目总数" tone="primary" />
          <StatTile value={stats.practiced} label="已练题量" tone="success" />
          <StatTile value={`${stats.accuracy}%`} label="正确率" tone="warn" />
        </View>
        <View style={styles.progressWrap}>
          <ProgressBar
            value={totalQuestions > 0 ? stats.practiced / totalQuestions : 0}
            color={palette.primary}
            trackColor={palette.surface}
          />
        </View>
        <Text style={[styles.overviewHint, { color: palette.textSecondary }]}>
          已练题量占总题库的 {totalQuestions > 0 ? Math.round((stats.practiced / totalQuestions) * 100) : 0}%
        </Text>
      </Card>

      {/* 筛选 */}
      <SectionTitle title="按学科练习" subtitle="先选方向，再集中突破" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipScroll}
        keyboardShouldPersistTaps="handled">
        {FILTERS.map((item) => (
          <Pressable key={item.key} onPress={() => setFilter(item.key)}>
            <Chip
              label={item.label}
              color={filter === item.key ? palette.primary : undefined}
              tone={filter === item.key ? 'primary' : 'neutral'}
            />
          </Pressable>
        ))}
      </ScrollView>

      {visibleSubjects.length === 0 ? (
        <Card style={styles.subjectCard}>
          <EmptyState icon="🔍" title="该分类下暂无学科" hint="换一个筛选条件试试。" />
        </Card>
      ) : (
        visibleSubjects.map((subject) => {
          const record = state.quiz[subject.id];
          const done = record?.total ?? 0;
          const correct = record?.correct ?? 0;
          const wrong = record?.wrongIds.length ?? 0;
          const accuracy = done > 0 ? Math.round((correct / done) * 100) : 0;
          return (
            <Card key={subject.id} style={styles.subjectCard}>
              <Row>
                <IconCircle emoji={subject.emoji} color={subject.color} size={44} />
                <View style={styles.flex}>
                  <Text style={[styles.subjectName, { color: palette.text }]}>{subject.name}</Text>
                  <Text style={[styles.subjectTagline, { color: palette.textSecondary }]} numberOfLines={2}>
                    {subject.tagline}
                  </Text>
                </View>
                <View style={styles.subjectBadges}>
                  <Chip
                    label={CATEGORY_META[subject.category].label}
                    tone={subject.category === 'exam' ? 'warn' : 'primary'}
                  />
                  {wrong > 0 ? <Chip label={`错题 ${wrong}`} tone="danger" /> : null}
                </View>
              </Row>

              <View style={styles.statRow}>
                <StatTile value={questionsOf(subject).length} label="题目数" tone="neutral" />
                <StatTile value={done} label="已练" tone="primary" />
                <StatTile value={`${accuracy}%`} label="正确率" tone="success" />
              </View>

              {done > 0 ? (
                <View style={styles.progressWrap}>
                  <ProgressBar
                    value={questionsOf(subject).length > 0 ? done / questionsOf(subject).length : 0}
                    color={subject.color}
                  />
                </View>
              ) : null}

              <Button
                label={done > 0 ? '继续练习' : '开始练习'}
                color={subject.color}
                onPress={() => openQuiz(subject.id)}
                disabled={questionsOf(subject).length === 0}
                style={styles.subjectButton}
              />
            </Card>
          );
        })
      )}

      {/* 错题本 */}
      <SectionTitle
        title="错题本"
        subtitle={
          visibleWrongItems.length > 0
            ? `共 ${visibleWrongItems.length} 道错题 · 点一条直接去重做`
            : '做错的题会自动收进这里'
        }
        action={{ label: '重新开始', onPress: handleResetWrong }}
      />

      {visibleWrongItems.length === 0 ? (
        <Card>
          <EmptyState
            icon="🎯"
            title="还没有错题"
            hint="练习中做错的题目会自动汇总到这里，方便集中复盘。"
          />
        </Card>
      ) : (
        visibleWrongItems.map((item) => (
          <Card
            key={`${item.subject.id}-${item.question.id}`}
            onPress={() => openQuiz(item.subject.id)}
            style={styles.wrongCard}>
            <Row>
              <View style={styles.flex}>
                <Text style={[styles.wrongText, { color: palette.text }]} numberOfLines={2}>
                  {summarize(item.question.question)}
                </Text>
                <View style={styles.wrongMetaRow}>
                  <Chip label={item.subject.name} color={item.subject.color} />
                  <Text style={[styles.wrongMeta, { color: palette.textMuted }]}>
                    {item.question.source ?? '练习题'}
                  </Text>
                </View>
              </View>
              <Text style={[styles.chevron, { color: palette.textMuted }]}>›</Text>
            </Row>
          </Card>
        ))
      )}

      {visibleWrongItems.length > 0 ? (
        <Button
          label="清空全部错题"
          variant="secondary"
          color={palette.danger}
          onPress={handleResetWrong}
          style={styles.resetButton}
        />
      ) : null}
    </Screen>
  );
}

/* ------------------------------------------------------------------ */
/* 样式                                                                */
/* ------------------------------------------------------------------ */

const styles = StyleSheet.create({
  flex: { flex: 1 },
  overview: { marginTop: spacing.sm },
  overviewEyebrow: { fontSize: fontSize.caption, fontWeight: '600', letterSpacing: 1 },
  overviewTitle: { fontSize: fontSize.title, fontWeight: '700', marginTop: 4, marginBottom: spacing.md },
  statRow: { flexDirection: 'row', gap: spacing.md },
  progressWrap: { marginTop: spacing.lg },
  overviewHint: { fontSize: fontSize.caption, marginTop: spacing.sm },
  chipScroll: { gap: spacing.sm, paddingVertical: spacing.xs, paddingRight: spacing.lg },
  subjectCard: { marginBottom: spacing.md },
  subjectName: { fontSize: fontSize.body, fontWeight: '700' },
  subjectTagline: { fontSize: fontSize.caption, marginTop: 2, lineHeight: 18 },
  subjectBadges: { gap: spacing.xs, alignItems: 'flex-end' },
  subjectButton: { marginTop: spacing.lg },
  wrongCard: { marginBottom: spacing.md },
  wrongText: { fontSize: fontSize.small, lineHeight: 20 },
  wrongMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
    flexWrap: 'wrap',
  },
  wrongMeta: { fontSize: fontSize.caption },
  chevron: { fontSize: fontSize.title, fontWeight: '700' },
  resetButton: { marginTop: spacing.sm },
});
