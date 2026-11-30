import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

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
import { countPoints, getSubject, subjects } from '@/content';
import type { PlanTask, Subject } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import {
  daysUntil,
  getPlanPosition,
  parseDateKey,
  streakOf,
  toDateKey,
  WEEKDAY_CN,
} from '@/lib/date';
import { useProgress } from '@/store/progress';
import { fontSize, radius, spacing } from '@/theme';

/** 计划总长（周） */
const PLAN_WEEKS = 4;

const KIND_LABEL: Record<PlanTask['kind'], string> = {
  read: '阅读',
  quiz: '刷题',
  review: '复习',
  exam: '模考',
  practice: '实操',
};

interface TodayTask {
  key: string;
  task: PlanTask;
  subject: Subject;
}

function greetingOf(hour: number): string {
  if (hour < 6) return '夜深了';
  if (hour < 12) return '早上好';
  if (hour < 18) return '下午好';
  return '晚上好';
}

export default function HomeScreen() {
  const palette = usePalette();
  const { state, toggleTask, checkIn, updateSettings } = useProgress();

  /**
   * 「现在」在挂载后才确定。
   * Web 静态导出时服务端与浏览器首次渲染必须是同一份 HTML，
   * 而问候语/日期/计划第几天都随当前时刻变化，直接渲染会触发 hydration 不匹配。
   * 因此首帧统一用计划起始日（中性值），挂载后再替换为真实时间。
   */
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => setNow(new Date()), 0);
    return () => clearTimeout(timer);
  }, []);

  // 注意：不能用 new Date('2026-11-26')，那会被解析成 UTC 午夜，
  // 与浏览器本地午夜差一个时区offset，导致首帧 SSR 与客户端不一致。
  const effectiveNow = now ?? parseDateKey(state.startDate);
  const todayKey = toDateKey(effectiveNow);
  const weekday = WEEKDAY_CN[(effectiveNow.getDay() + 6) % 7];
  const position = getPlanPosition(state.startDate, PLAN_WEEKS, effectiveNow);
  const streak = streakOf(state.checkins, effectiveNow);
  const checkedInToday = state.checkins.includes(todayKey);

  const todayMinutes = state.minutes[todayKey] ?? 0;
  const goalMinutes = state.settings.dailyGoalMinutes;
  const goalRatio = todayMinutes / Math.max(1, goalMinutes);

  const examDays = state.settings.examDate
    ? daysUntil(state.settings.examDate)
    : null;
  const examSubject = state.settings.examSubjectId
    ? getSubject(state.settings.examSubjectId)
    : undefined;

  /** 当前聚焦的学科 —— 决定「今日任务」展示哪一门 */
  const focusId = state.settings.focusSubjectId ?? subjects[0]?.id ?? '';
  const focusSubject = getSubject(focusId) ?? subjects[0];

  /** 当天的周计划（取聚焦学科当周的 plan） */
  const planWeek = useMemo(() => {
    if (!focusSubject) return null;
    return focusSubject.plan.find((w) => w.week === position.week) ?? null;
  }, [focusSubject, position.week]);

  /** 当天任务 —— 只来自聚焦学科，避免 7 门课的任务堆在一起 */
  const todayTasks = useMemo<TodayTask[]>(() => {
    const owner = focusSubject;
    if (!owner) return [];
    const week = owner.plan.find((w) => w.week === position.week);
    if (!week) return [];
    const dayTasks = week.days[position.dayIndex] ?? [];
    return dayTasks.map((task, index) => ({
      key: `${task.subjectId}:${week.week}:${position.dayIndex}:${index}`,
      task,
      subject: getSubject(task.subjectId) ?? owner,
    }));
  }, [focusSubject, position.week, position.dayIndex]);

  const doneTasks = todayTasks.filter((t) => state.tasks[t.key]).length;

  /** 最近一个还没掌握的知识点 */
  const nextPoint = useMemo(() => {
    for (const subject of subjects) {
      for (const chapter of subject.chapters) {
        for (const point of chapter.points) {
          if (!state.points[point.id]) return { subject, chapter, point };
        }
      }
    }
    return null;
  }, [state.points]);

  return (
    <Screen>
      {/* 问候区 */}
      <Card style={styles.hero}>
        <View style={styles.heroTop}>
          <View style={styles.heroText}>
            <Text style={[styles.greeting, { color: palette.text }]}>
              {greetingOf(effectiveNow.getHours())}
            </Text>
            <Text style={[styles.heroDate, { color: palette.textSecondary }]}>
              {effectiveNow.getMonth() + 1} 月 {effectiveNow.getDate()} 日 · {weekday}
            </Text>
          </View>
          <View style={[styles.dayBadge, { backgroundColor: palette.primarySoft }]}>
            <Text style={[styles.dayBadgeValue, { color: palette.primary }]}>
              第 {position.dayNumber} 天
            </Text>
            <Text style={[styles.dayBadgeLabel, { color: palette.textSecondary }]}>
              第 {position.week} / {PLAN_WEEKS} 周
            </Text>
          </View>
        </View>

        <View style={styles.heroStats}>
          <StatTile value={`${streak} 天`} label="连续打卡" tone="success" />
          <StatTile
            value={examDays === null ? '未设置' : `${examDays} 天`}
            label="距离考试"
            tone="warn"
          />
          <StatTile value={`${goalMinutes} 分钟`} label="每日目标" tone="primary" />
        </View>
      </Card>

      {/* 今日任务 */}
      <SectionTitle
        title="今日任务"
        subtitle={
          planWeek
            ? `${focusSubject?.name ?? ''} · 第 ${position.week} 周 · ${planWeek.theme} · 已完成 ${doneTasks}/${todayTasks.length}`
            : `已完成 ${doneTasks}/${todayTasks.length}`
        }
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.focusScroll}>
        {subjects.map((s) => {
          const active = s.id === focusId;
          return (
            <Pressable
              key={s.id}
              onPress={() => updateSettings({ focusSubjectId: s.id })}
              style={[
                styles.focusTab,
                {
                  backgroundColor: active ? `${s.color}1F` : palette.surfaceAlt,
                  borderColor: active ? s.color : palette.border,
                },
              ]}>
              <Text
                style={[
                  styles.focusTabText,
                  { color: active ? s.color : palette.textSecondary },
                ]}>
                {s.emoji} {s.shortName}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <Card>
        {checkedInToday ? (
          <View style={styles.checkinRow}>
            <View style={[styles.checkinIcon, { backgroundColor: palette.successSoft }]}>
              <Ionicons name="checkmark-circle" size={18} color={palette.success} />
            </View>
            <Text style={[styles.checkinText, { color: palette.text }]}>
              今天已经打过卡了，继续保持
            </Text>
          </View>
        ) : (
          <View style={styles.checkinRow}>
            <View style={[styles.checkinIcon, { backgroundColor: palette.warnSoft }]}>
              <Ionicons name="flame-outline" size={18} color={palette.warn} />
            </View>
            <Text style={[styles.checkinText, { color: palette.text }]}>
              今天还没有打卡
            </Text>
            <Button
              label="今日打卡"
              variant="secondary"
              color={palette.warn}
              style={styles.checkinBtn}
              onPress={() => checkIn()}
            />
          </View>
        )}

        {todayTasks.length === 0 ? (
          <EmptyState
            icon="🎉"
            title="今天没有安排任务"
            hint="可以自己挑一个知识点继续学，或者到计划页重新安排"
          />
        ) : (
          <View style={styles.taskList}>
            {todayTasks.map(({ key, task, subject }) => {
              const done = !!state.tasks[key];
              return (
                <Pressable
                  key={key}
                  onPress={() => toggleTask(key)}
                  style={styles.taskRow}>
                  <View
                    style={[
                      styles.taskCheck,
                      {
                        borderColor: done ? subject.color : palette.border,
                        backgroundColor: done ? subject.color : 'transparent',
                      },
                    ]}>
                    {done ? (
                      <Ionicons name="checkmark" size={13} color={palette.surface} />
                    ) : null}
                  </View>
                  <View style={styles.taskMain}>
                    <Text
                      style={[
                        styles.taskTitle,
                        { color: palette.text },
                        done && styles.taskTitleDone,
                      ]}>
                      {task.title}
                    </Text>
                    <View style={styles.taskMeta}>
                      <Chip label={subject.name} color={subject.color} />
                      <Chip label={`${task.minutes} 分钟`} />
                      <Chip label={KIND_LABEL[task.kind]} />
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </Card>

      {/* 每日目标 */}
      <Card style={styles.goalCard}>
        <View style={styles.goalHead}>
          <Text style={[styles.goalTitle, { color: palette.text }]}>今日学习时长</Text>
          <Text style={[styles.goalValue, { color: palette.textSecondary }]}>
            {todayMinutes} / {goalMinutes} 分钟
          </Text>
        </View>
        <ProgressBar value={goalRatio} height={10} />
        <Text style={[styles.goalHint, { color: palette.textMuted }]}>
          {todayMinutes >= goalMinutes
            ? '今天的目标已经完成，超额的部分也是赚到的'
            : `再学 ${goalMinutes - todayMinutes} 分钟就达标了`}
        </Text>
      </Card>

      {/* 继续学习 */}
      <SectionTitle title="继续学习" subtitle="接着上次的进度往下推进" />
      {nextPoint ? (
        <Card
          onPress={() =>
            router.push({
              pathname: '/point/[subjectId]/[pointId]',
              params: { subjectId: nextPoint.subject.id, pointId: nextPoint.point.id },
            })
          }>
          <View style={styles.continueRow}>
            <IconCircle emoji={nextPoint.subject.emoji} color={nextPoint.subject.color} size={46} />
            <View style={styles.continueMain}>
              <Text style={[styles.continueTitle, { color: palette.text }]}>
                {nextPoint.point.title}
              </Text>
              <Text style={[styles.continueMeta, { color: palette.textSecondary }]}>
                {nextPoint.subject.name} · {nextPoint.chapter.title} · 约{' '}
                {nextPoint.point.minutes} 分钟
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={palette.textMuted} />
          </View>
        </Card>
      ) : (
        <Card>
          <EmptyState
            icon="🏆"
            title="所有知识点都掌握了"
            hint="去题库里检验一下掌握程度吧"
          />
        </Card>
      )}

      {/* 我的学科 */}
      <SectionTitle title="我的学科" subtitle="点击卡片进入学科详情" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.subjectScroll}>
        {subjects.map((subject) => {
          const total = countPoints(subject);
          const done = subject.chapters.reduce(
            (sum, c) => sum + c.points.filter((p) => state.points[p.id]).length,
            0
          );
          const pct = total === 0 ? 0 : Math.round((done / total) * 100);
          return (
            <Card
              key={subject.id}
              onPress={() =>
                router.push({ pathname: '/subject/[id]', params: { id: subject.id } })
              }
              style={styles.subjectCard}>
              <IconCircle emoji={subject.emoji} color={subject.color} size={40} />
              <Text style={[styles.subjectName, { color: palette.text }]} numberOfLines={1}>
                {subject.name}
              </Text>
              <Text style={[styles.subjectCount, { color: palette.textSecondary }]}>
                {done} / {total} 个知识点
              </Text>
              <ProgressBar value={total === 0 ? 0 : done / total} color={subject.color} height={6} />
              <Text style={[styles.subjectPct, { color: subject.color }]}>{pct}%</Text>
            </Card>
          );
        })}
      </ScrollView>

      {/* 考试倒计时 */}
      <SectionTitle title="考试倒计时" />
      <Card>
        {examDays === null ? (
          <View>
            <View style={styles.examRow}>
              <View style={[styles.examIcon, { backgroundColor: palette.primarySoft }]}>
                <Ionicons name="calendar-outline" size={20} color={palette.primary} />
              </View>
              <View style={styles.examMain}>
                <Text style={[styles.examTitle, { color: palette.text }]}>
                  还没有设置考试日期
                </Text>
                <Text style={[styles.examHint, { color: palette.textSecondary }]}>
                  填上目标日期，这里会显示剩余天数
                </Text>
              </View>
            </View>
            <Button
              label="去设置"
              variant="secondary"
              style={styles.examBtn}
              onPress={() => router.push('/settings')}
            />
          </View>
        ) : (
          <View style={styles.countdownRow}>
            <View style={styles.countdownMain}>
              <Text style={[styles.countdownDays, { color: palette.primary }]}>
                {examDays >= 0 ? examDays : 0}
              </Text>
              <Text style={[styles.countdownUnit, { color: palette.textSecondary }]}>
                天后开考
              </Text>
            </View>
            <View style={styles.countdownSide}>
              <Text style={[styles.examTitle, { color: palette.text }]}>
                {examSubject ? examSubject.name : '目标考试'}
              </Text>
              <Text style={[styles.examHint, { color: palette.textSecondary }]}>
                {state.settings.examDate}
                {examDays < 0 ? ' · 考试日期已过' : ''}
              </Text>
            </View>
          </View>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { marginTop: spacing.sm, gap: spacing.lg },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  heroText: { flex: 1 },
  greeting: { fontSize: fontSize.heading, fontWeight: '800' },
  heroDate: { fontSize: fontSize.small, marginTop: 4 },
  dayBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  dayBadgeValue: { fontSize: fontSize.body, fontWeight: '800' },
  dayBadgeLabel: { fontSize: fontSize.caption, marginTop: 2 },
  heroStats: { flexDirection: 'row', gap: spacing.sm },
  checkinRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  checkinIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkinText: { flex: 1, fontSize: fontSize.small, fontWeight: '600' },
  checkinBtn: { paddingVertical: spacing.sm, paddingHorizontal: spacing.lg },
  taskList: { marginTop: spacing.md, gap: spacing.xs },
  taskRow: { flexDirection: 'row', gap: spacing.md, paddingVertical: spacing.md },
  taskCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  taskMain: { flex: 1, gap: spacing.sm },
  taskTitle: { fontSize: fontSize.body, fontWeight: '600', lineHeight: 21 },
  taskTitleDone: { opacity: 0.5 },
  taskMeta: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  focusScroll: { gap: spacing.sm, paddingBottom: spacing.md, paddingRight: spacing.lg },
  focusTab: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  focusTabText: { fontSize: fontSize.small, fontWeight: '700' },
  goalCard: { marginTop: spacing.lg, gap: spacing.md },
  goalHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  goalTitle: { fontSize: fontSize.body, fontWeight: '700' },
  goalValue: { fontSize: fontSize.small, fontWeight: '600' },
  goalHint: { fontSize: fontSize.caption, lineHeight: 18 },
  continueRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  continueMain: { flex: 1, gap: spacing.xs },
  continueTitle: { fontSize: fontSize.body, fontWeight: '700' },
  continueMeta: { fontSize: fontSize.caption, lineHeight: 17 },
  subjectScroll: { gap: spacing.md, paddingRight: spacing.lg },
  subjectCard: { width: 164, gap: spacing.sm },
  subjectName: { fontSize: fontSize.body, fontWeight: '700' },
  subjectCount: { fontSize: fontSize.caption },
  subjectPct: { fontSize: fontSize.caption, fontWeight: '700' },
  examRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  examIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  examMain: { flex: 1, gap: spacing.xs },
  examTitle: { fontSize: fontSize.body, fontWeight: '700' },
  examHint: { fontSize: fontSize.caption, lineHeight: 17 },
  examBtn: { marginTop: spacing.lg },
  countdownRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  countdownMain: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.xs },
  countdownDays: { fontSize: fontSize.hero, fontWeight: '800' },
  countdownUnit: { fontSize: fontSize.small },
  countdownSide: { flex: 1, gap: spacing.xs },
});
