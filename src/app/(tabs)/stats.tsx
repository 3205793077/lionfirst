import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  Button,
  Card,
  Chip,
  EmptyState,
  IconCircle,
  ProgressBar,
  Screen,
  SectionTitle,
  StatTile,
} from '@/components/ui';
import { CATEGORY_META, CATEGORY_ORDER, countUnits, subjects } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { addDays, pad2, streakOf, toDateKey, WEEKDAY_CN } from '@/lib/date';
import { useProgress } from '@/store/progress';
import { fontSize, radius, spacing } from '@/theme';

const CHART_HEIGHT = 120;

interface DayPoint {
  key: string;
  weekday: string;
  dateLabel: string;
  minutes: number;
}

export default function StatsScreen() {
  const palette = usePalette();
  const { state } = useProgress();

  const totalPointsAll = subjects.reduce((sum, s) => sum + countUnits(s), 0);
  const mastered = subjects.reduce(
    (sum, subject) =>
      sum +
      subject.modules.reduce(
        (inner, m) => inner + m.units.filter((u) => state.units[u.id]).length,
        0
      ),
    0
  );

  const totalMinutes = useMemo(
    () => Object.values(state.minutes).reduce((sum, value) => sum + value, 0),
    [state.minutes]
  );

  const quizStats = useMemo(() => {
    let correct = 0;
    let total = 0;
    Object.values(state.quiz).forEach((record) => {
      correct += record.correct;
      total += record.total;
    });
    return { correct, total };
  }, [state.quiz]);

  const accuracy = quizStats.total > 0 ? Math.round((quizStats.correct / quizStats.total) * 100) : null;
  const streak = streakOf(state.checkins);

  /** 近 7 天学习时长 */
  const weekData = useMemo<DayPoint[]>(() => {
    const today = new Date();
    const days: DayPoint[] = [];
    for (let offset = 6; offset >= 0; offset -= 1) {
      const date = addDays(today, -offset);
      const key = toDateKey(date);
      days.push({
        key,
        weekday: WEEKDAY_CN[(date.getDay() + 6) % 7],
        dateLabel: `${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`,
        minutes: state.minutes[key] ?? 0,
      });
    }
    return days;
  }, [state.minutes]);

  const maxMinutes = Math.max(1, ...weekData.map((day) => day.minutes));
  const weekTotal = weekData.reduce((sum, day) => sum + day.minutes, 0);

  /** 四类分组聚合 —— 通识 / 工具与工程 / 思想与生活 / 考证 */
  const categoryStats = useMemo(
    () =>
      CATEGORY_ORDER.map((key) => {
        const list = subjects.filter((subject) => subject.category === key);
        const total = list.reduce((sum, subject) => sum + countUnits(subject), 0);
        const done = list.reduce(
          (sum, subject) =>
            sum +
            subject.modules.reduce(
              (inner, m) => inner + m.units.filter((u) => state.units[u.id]).length,
              0
            ),
          0
        );
        return {
          key,
          meta: CATEGORY_META[key],
          subjects: list,
          total,
          done,
          pct: total === 0 ? 0 : Math.round((done / total) * 100),
        };
      }),
    [state.units]
  );

  /** 错题最多的学科 */
  const wrongSubjects = useMemo(
    () =>
      subjects
        .map((subject) => ({ subject, wrong: state.quiz[subject.id]?.wrongIds.length ?? 0 }))
        .filter((item) => item.wrong > 0)
        .sort((a, b) => b.wrong - a.wrong)
        .slice(0, 3),
    [state.quiz]
  );

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={[styles.title, { color: palette.text }]}>学习统计</Text>
        <Text style={[styles.subtitle, { color: palette.textSecondary }]}>
          看看这段时间的积累，以及还有哪些地方需要补。
        </Text>
      </View>

      {/* 核心指标 */}
      <Card style={styles.statCard}>
        <View style={styles.statRow}>
          <StatTile
            value={`${mastered}/${totalPointsAll}`}
            label="单元掌握"
            tone="primary"
          />
          <StatTile value={totalMinutes} label="累计学习分钟" tone="success" />
        </View>
        <View style={styles.statRow}>
          <StatTile
            value={accuracy === null ? '—' : `${accuracy}%`}
            label="答题正确率"
            tone="warn"
            hint={
              quizStats.total > 0
                ? `答对 ${quizStats.correct}/${quizStats.total} 题`
                : '还没有练过题'
            }
          />
          <StatTile value={`${streak} 天`} label="连续打卡" tone="danger" />
        </View>
      </Card>

      {/* 四类分组聚合 */}
      <SectionTitle title="按四类分组看进度" subtitle="通识 / 工具与工程 / 思想与生活 / 考证" />
      {categoryStats.map((cat) => (
        <Card key={cat.key} style={styles.categoryCard}>
          <View style={styles.categoryHead}>
            <IconCircle emoji={cat.meta.icon} color={palette.primary} size={36} />
            <View style={styles.categoryMain}>
              <Text style={[styles.categoryName, { color: palette.text }]}>
                {cat.meta.label}
              </Text>
              <Text
                style={[styles.categoryDesc, { color: palette.textSecondary }]}
                numberOfLines={2}>
                {cat.meta.desc}
              </Text>
            </View>
            <Text style={[styles.categoryPct, { color: palette.primary }]}>{cat.pct}%</Text>
          </View>
          <View style={styles.categoryBar}>
            <ProgressBar
              value={cat.total === 0 ? 0 : cat.done / cat.total}
              color={palette.primary}
              height={6}
            />
          </View>
          <Text style={[styles.categoryMeta, { color: palette.textMuted }]}>
            {cat.subjects.length} 个学科 · {cat.done}/{cat.total} 个单元已掌握
          </Text>
          <View style={styles.categoryChips}>
            {cat.subjects.map((subject) => (
              <Chip
                key={subject.id}
                label={subject.emoji + ' ' + subject.shortName}
                color={subject.color}
              />
            ))}
          </View>
        </Card>
      ))}

      {/* 分学科进度 */}
      <SectionTitle title="各学科进度" subtitle="按学科拆开看掌握情况" />
      {subjects.map((subject) => {
        const total = countUnits(subject);
        const done = subject.modules.reduce(
          (sum, m) => sum + m.units.filter((u) => state.units[u.id]).length,
          0
        );
        const pct = total === 0 ? 0 : Math.round((done / total) * 100);
        return (
          <Card key={subject.id} style={styles.subjectCard}>
            <View style={styles.subjectRow}>
              <IconCircle emoji={subject.emoji} color={subject.color} size={36} />
              <View style={styles.subjectMain}>
                <View style={styles.subjectHead}>
                  <Text style={[styles.subjectName, { color: palette.text }]}>
                    {subject.name}
                  </Text>
                  <Text style={[styles.subjectCount, { color: palette.textSecondary }]}>
                    {done}/{total}
                  </Text>
                </View>
                <ProgressBar value={total === 0 ? 0 : done / total} color={subject.color} height={6} />
              </View>
              <Text style={[styles.subjectPct, { color: subject.color }]}>{pct}%</Text>
            </View>
          </Card>
        );
      })}

      {/* 近 7 天 */}
      <SectionTitle
        title="近 7 天学习时长"
        subtitle={`共 ${weekTotal} 分钟 · 单位分钟`}
      />
      <Card>
        <View style={styles.chart}>
          {weekData.map((day) => {
            const ratio = day.minutes / maxMinutes;
            const height = day.minutes > 0 ? Math.max(8, Math.round(ratio * CHART_HEIGHT)) : 3;
            return (
              <View key={day.key} style={styles.chartColumn}>
                <Text
                  style={[
                    styles.chartValue,
                    { color: day.minutes > 0 ? palette.text : palette.textMuted },
                  ]}>
                  {day.minutes}
                </Text>
                <View style={styles.chartArea}>
                  <View
                    style={[
                      styles.chartBar,
                      {
                        height,
                        backgroundColor:
                          day.minutes > 0 ? palette.primary : palette.surfaceAlt,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.chartWeekday, { color: palette.textSecondary }]}>
                  {day.weekday}
                </Text>
                <Text style={[styles.chartDate, { color: palette.textMuted }]}>
                  {day.dateLabel}
                </Text>
              </View>
            );
          })}
        </View>
        {weekTotal === 0 ? (
          <Text style={[styles.chartEmpty, { color: palette.textMuted }]}>
            最近 7 天还没有学习记录，先从一个小知识点开始吧
          </Text>
        ) : null}
      </Card>

      {/* 错题 */}
      <SectionTitle title="错题最多的学科" subtitle="优先复习这些学科的错题" />
      <Card>
        {wrongSubjects.length === 0 ? (
          <EmptyState
            icon="✨"
            title="暂时没有错题"
            hint="去做几道题吧，答错的题目会自动收进这里"
          />
        ) : (
          <View>
            {wrongSubjects.map(({ subject, wrong }, index) => (
              <View key={subject.id} style={styles.wrongRow}>
                <View style={[styles.wrongRank, { backgroundColor: `${subject.color}1F` }]}>
                  <Text style={[styles.wrongRankText, { color: subject.color }]}>
                    {index + 1}
                  </Text>
                </View>
                <Text style={[styles.wrongName, { color: palette.text }]}>{subject.name}</Text>
                <View style={styles.wrongBar}>
                  <ProgressBar
                    value={wrong / wrongSubjects[0].wrong}
                    color={subject.color}
                    height={6}
                  />
                </View>
                <Text style={[styles.wrongCount, { color: palette.textSecondary }]}>
                  {wrong} 题
                </Text>
              </View>
            ))}
            <Button
              label="去题库复习"
              style={styles.wrongBtn}
              onPress={() => router.push('/practice')}
            />
          </View>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: spacing.sm, gap: spacing.sm },
  title: { fontSize: fontSize.display, fontWeight: '800' },
  subtitle: { fontSize: fontSize.small, lineHeight: 20 },
  statCard: { marginTop: spacing.lg, gap: spacing.xl },
  statRow: { flexDirection: 'row', gap: spacing.md },
  categoryCard: { marginBottom: spacing.md, paddingVertical: spacing.md },
  categoryHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  categoryMain: { flex: 1, gap: 2 },
  categoryName: { fontSize: fontSize.body, fontWeight: '700' },
  categoryDesc: { fontSize: fontSize.caption, lineHeight: 17 },
  categoryPct: { fontSize: fontSize.body, fontWeight: '800' },
  categoryBar: { marginTop: spacing.md },
  categoryMeta: { fontSize: fontSize.caption, marginTop: spacing.sm },
  categoryChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  subjectCard: { marginBottom: spacing.md, paddingVertical: spacing.md },
  subjectRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  subjectMain: { flex: 1, gap: spacing.sm },
  subjectHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  subjectName: { fontSize: fontSize.body, fontWeight: '700' },
  subjectCount: { fontSize: fontSize.caption, fontWeight: '600' },
  subjectPct: { fontSize: fontSize.small, fontWeight: '800', width: 44, textAlign: 'right' },
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.xs },
  chartColumn: { flex: 1, alignItems: 'center' },
  chartValue: { fontSize: fontSize.caption, fontWeight: '700', marginBottom: spacing.xs },
  chartArea: { height: CHART_HEIGHT, justifyContent: 'flex-end', alignItems: 'center' },
  chartBar: { width: 18, borderRadius: radius.sm },
  chartWeekday: { fontSize: fontSize.caption, marginTop: spacing.sm },
  chartDate: { fontSize: fontSize.caption, marginTop: 2 },
  chartEmpty: { fontSize: fontSize.caption, marginTop: spacing.lg, textAlign: 'center' },
  wrongRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  wrongRank: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrongRankText: { fontSize: fontSize.caption, fontWeight: '800' },
  wrongName: { fontSize: fontSize.body, fontWeight: '600', width: 64 },
  wrongBar: { flex: 1 },
  wrongCount: { fontSize: fontSize.caption, fontWeight: '600', width: 40, textAlign: 'right' },
  wrongBtn: { marginTop: spacing.md },
});
