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
import { countUnits, getSubject, subjects } from '@/content';
import type { PlanTask, Subject } from '@/content/types';
import { usePalette } from '@/hooks/use-palette';
import {
  daysUntil,
  getPlanPosition,
  parseDateKey,
  streakOf,
  toDateKey,
  WEEKDAY_CN,
} from '@/lib/date';
import { useLibrary } from '@/store/library';
import { useProgress } from '@/store/progress';
import { fontSize, radius, spacing } from '@/theme';

/** 推荐路径总长（周） */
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
  title: string;
  minutes: number;
  kind: PlanTask['kind'];
  subject: Subject;
  unitId?: string;
  source: 'queue' | 'plan';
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
  const { queue } = useLibrary();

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
  // 与浏览器本地午夜差一个时区 offset，导致首帧 SSR 与客户端不一致。
  const effectiveNow = now ?? parseDateKey(state.startDate);
  const todayKey = toDateKey(effectiveNow);
  const weekday = WEEKDAY_CN[(effectiveNow.getDay() + 6) % 7];
  const position = getPlanPosition(state.startDate, PLAN_WEEKS, effectiveNow);
  const streak = streakOf(state.checkins, effectiveNow);
  const checkedInToday = state.checkins.includes(todayKey);
  const isWeekend = effectiveNow.getDay() === 0 || effectiveNow.getDay() === 6;

  const todayMinutes = state.minutes[todayKey] ?? 0;
  const goalMinutes = state.settings.dailyGoalMinutes;
  const goalRatio = todayMinutes / Math.max(1, goalMinutes);

  const examDays = state.settings.examDate ? daysUntil(state.settings.examDate) : null;
  const examSubject = state.settings.examSubjectId
    ? getSubject(state.settings.examSubjectId)
    : undefined;

  /** 当前聚焦的学科 —— 决定「今日任务」展示哪一门 */
  const focusId = state.settings.focusSubjectId ?? subjects[0]?.id ?? '';
  const focusSubject = getSubject(focusId) ?? subjects[0];

  const planWeek = useMemo(() => {
    if (!focusSubject) return null;
    return focusSubject.plan.find((w) => w.week === position.week) ?? null;
  }, [focusSubject, position.week]);

  /**
   * 今日任务 —— 优先取「我的队列」（想学什么学什么），
   * 队列为空时才回落到推荐路径里聚焦学科当天的安排。
   */
  const todayTasks = useMemo<TodayTask[]>(() => {
    const queued = queue
      .filter((q) => !q.done && (!q.scheduledDate || q.scheduledDate <= todayKey))
      .map((q) => ({
        key: 'queue:' + q.id,
        title: q.title,
        minutes: q.minutes,
        kind: q.kind,
        subject: getSubject(q.subjectId ?? '') ?? focusSubject ?? subjects[0],
        unitId: q.unitId,
        source: 'queue' as const,
      }));

    if (queued.length > 0) return queued;

    if (!focusSubject) return [];
    const week = focusSubject.plan.find((w) => w.week === position.week);
    if (!week) return [];
    const dayTasks = week.days[position.dayIndex] ?? [];
    return dayTasks.map((task, index) => ({
      key: `${task.subjectId}:${week.week}:${position.dayIndex}:${index}`,
      title: task.title,
      minutes: task.minutes,
      kind: task.kind,
      subject: getSubject(task.subjectId) ?? focusSubject,
      unitId: undefined,
      source: 'plan' as const,
    }));
  }, [queue, focusSubject, position.week, position.dayIndex, todayKey]);

  const doneTasks = todayTasks.filter((t) => state.tasks[t.key]).length;

  /** 最近一个还没掌握的单元 —— 「继续上次学习」 */
  const nextUnit = useMemo(() => {
    for (const subject of subjects) {
      for (const m of subject.modules) {
        for (const u of m.units) {
          if (!state.units[u.id]) return { subject, module: m, unit: u };
        }
      }
    }
    return null;
  }, [state.units]);

  const progressOf = (subject: Subject) => {
    const total = countUnits(subject);
    const done = subject.modules.reduce(
      (sum, m) => sum + m.units.filter((u) => state.units[u.id]).length,
      0
    );
    return { total, done, pct: total === 0 ? 0 : done / total };
  };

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
              {isWeekend ? ' · 周末专题日' : ''}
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

        <View style={styles.goalWrap}>
          <ProgressBar value={Math.min(1, goalRatio)} height={6} />
          <Text style={[styles.goalText, { color: palette.textMuted }]}>
            今日已学 {todayMinutes} / {goalMinutes} 分钟
          </Text>
        </View>
      </Card>

      {/* 今日任务 */}
      <SectionTitle
        title="今日任务"
        subtitle={
          todayTasks.length === 0
            ? '还没有安排，去队列里挑一个'
            : `${todayTasks[0]?.source === 'queue' ? '来自我的队列' : '来自推荐路径'} · 已完成 ${doneTasks}/${todayTasks.length}`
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
            <Text style={[styles.checkinText, { color: palette.text }]}>今天还没有打卡</Text>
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
            hint="想学什么学什么 —— 去「库」里挑个单元，或排进学习队列"
          />
        ) : (
          <View style={styles.taskList}>
            {todayTasks.map((t) => {
              const done = !!state.tasks[t.key];
              return (
                <Pressable
                  key={t.key}
                  testID="home-task"
                  onPress={() => toggleTask(t.key)}
                  style={styles.taskRow}>
                  <View
                    style={[
                      styles.taskCheck,
                      {
                        borderColor: done ? t.subject.color : palette.border,
                        backgroundColor: done ? t.subject.color : 'transparent',
                      },
                    ]}>
                    {done ? (
                      <Ionicons name="checkmark" size={13} color="#fff" />
                    ) : null}
                  </View>
                  <View style={styles.taskMain}>
                    <Text
                      style={[
                        styles.taskTitle,
                        { color: palette.text },
                        done && styles.taskTitleDone,
                      ]}>
                      {t.title}
                    </Text>
                    <View style={styles.taskMeta}>
                      <Chip label={t.subject.name} color={t.subject.color} />
                      <Chip label={`${t.minutes} 分钟`} />
                      <Chip label={KIND_LABEL[t.kind]} />
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </Card>

      {/* 继续上次学习 */}
      {nextUnit ? (
        <View>
          <SectionTitle title="继续上次学习" subtitle="接着上次的进度往下走" />
          <Card
            onPress={() =>
              router.push({
                pathname: '/unit/[subjectId]/[unitId]',
                params: { subjectId: nextUnit.subject.id, unitId: nextUnit.unit.id },
              })
            }
            style={styles.continueCard}>
            <IconCircle
              emoji={nextUnit.subject.emoji}
              color={nextUnit.subject.color}
              size={44}
            />
            <View style={styles.continueBody}>
              <Text style={[styles.continueTitle, { color: palette.text }]} numberOfLines={2}>
                {nextUnit.unit.title}
              </Text>
              <Text style={[styles.continueSub, { color: palette.textSecondary }]} numberOfLines={1}>
                {nextUnit.subject.name} · {nextUnit.module.title}
              </Text>
            </View>
            <Ionicons name="play-circle" size={28} color={nextUnit.subject.color} />
          </Card>
        </View>
      ) : null}

      {/* 自由探索 */}
      <View>
        <SectionTitle title="自由探索" subtitle="想到哪学哪，不用等计划" />
        <View style={styles.exploreRow}>
          <Pressable
            onPress={() => router.push('/search')}
            style={[styles.exploreBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Ionicons name="search-outline" size={20} color={palette.primary} />
            <Text style={[styles.exploreText, { color: palette.text }]}>全局搜索</Text>
          </Pressable>
          <Pressable
            onPress={() => router.push('/queue')}
            style={[styles.exploreBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Ionicons name="list-outline" size={20} color={palette.primary} />
            <Text style={[styles.exploreText, { color: palette.text }]}>学习队列</Text>
          </Pressable>
          <Pressable
            onPress={() => router.push('/notes')}
            style={[styles.exploreBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Ionicons name="create-outline" size={20} color={palette.primary} />
            <Text style={[styles.exploreText, { color: palette.text }]}>我的笔记</Text>
          </Pressable>
        </View>
      </View>

      {/* 学科进度 */}
      <SectionTitle title="学科进度" />
      {subjects.map((s) => {
        const p = progressOf(s);
        return (
          <Pressable
            key={s.id}
            onPress={() => router.push({ pathname: '/subject/[id]', params: { id: s.id } })}
            style={styles.progressRow}>
            <Text style={styles.progressEmoji}>{s.emoji}</Text>
            <View style={styles.progressBody}>
              <Text style={[styles.progressName, { color: palette.text }]}>{s.name}</Text>
              <ProgressBar value={p.pct} color={s.color} height={5} />
            </View>
            <Text style={[styles.progressNum, { color: palette.textMuted }]}>
              {p.done}/{p.total}
            </Text>
          </Pressable>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { gap: spacing.md },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroText: { flex: 1, gap: 2 },
  greeting: { fontSize: fontSize.heading, fontWeight: '800' },
  heroDate: { fontSize: fontSize.caption },
  dayBadge: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.md },
  dayBadgeValue: { fontSize: fontSize.small, fontWeight: '800' },
  dayBadgeLabel: { fontSize: fontSize.caption },
  heroStats: { flexDirection: 'row', gap: spacing.sm },
  goalWrap: { gap: spacing.xs },
  goalText: { fontSize: fontSize.caption },
  focusScroll: { gap: spacing.xs, paddingBottom: spacing.sm },
  focusTab: {
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  focusTabText: { fontSize: fontSize.caption, fontWeight: '700' },
  checkinRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  checkinIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkinText: { flex: 1, fontSize: fontSize.small },
  checkinBtn: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  taskList: { marginTop: spacing.md, gap: spacing.md },
  taskRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  taskCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  taskMain: { flex: 1, gap: spacing.xs },
  taskTitle: { fontSize: fontSize.small, lineHeight: 21, fontWeight: '600' },
  taskTitleDone: { textDecorationLine: 'line-through', opacity: 0.5 },
  taskMeta: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  continueCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  continueBody: { flex: 1, gap: 2 },
  continueTitle: { fontSize: fontSize.title, fontWeight: '700' },
  continueSub: { fontSize: fontSize.caption },
  exploreRow: { flexDirection: 'row', gap: spacing.sm },
  exploreBtn: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
  },
  exploreText: { fontSize: fontSize.caption, fontWeight: '600' },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm },
  progressEmoji: { fontSize: 20 },
  progressBody: { flex: 1, gap: spacing.xs },
  progressName: { fontSize: fontSize.small, fontWeight: '600' },
  progressNum: { fontSize: fontSize.caption, width: 52, textAlign: 'right' },
});
