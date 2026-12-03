import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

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
import { QueuePanel } from '@/components/queue-panel';
import { getSubject, subjects } from '@/content';
import type { PlanTask, Subject } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import {
  addDays,
  diffDays,
  getPlanPosition,
  parseDateKey,
  startOfWeek,
  streakOf,
  toDateKey,
  WEEKDAY_CN,
} from '@/lib/date';
import { useLibrary } from '@/store/library';
import type { QueueItem, QueueKind } from '@/store/library';
import { useProgress } from '@/store/progress';
import { fontSize, radius, spacing } from '@/theme';

/** 计划总周数：4 周 = 28 天 */
const TOTAL_WEEKS = 4;
const TOTAL_DAYS = TOTAL_WEEKS * 7;

/** 完成任务后可选的记录时长 */
const MINUTE_OPTIONS = [15, 30, 45, 60];

type TaskKind = 'read' | 'quiz' | 'review' | 'exam' | 'practice';

const KIND_META: Record<TaskKind, { emoji: string; label: string }> = {
  read: { emoji: '📖', label: '阅读' },
  quiz: { emoji: '✏️', label: '练习' },
  review: { emoji: '🔁', label: '复盘' },
  exam: { emoji: '🎯', label: '周测' },
  practice: { emoji: '💡', label: '实操' },
};

/** 计划里可能出现扩展类型，这里做一次安全映射 */
function kindMeta(kind: string): { emoji: string; label: string } {
  return KIND_META[kind as TaskKind] ?? KIND_META.read;
}

/** 计划中的一项任务（已带上所属学科与完成用的 key） */
interface PlanItem {
  key: string;
  task: PlanTask;
  subject: Subject | undefined;
}

interface CalendarDay {
  key: string;
  dayNum: number;
  isToday: boolean;
  isPast: boolean;
  /** 这一天落在计划的第几周（不在计划范围内为 null） */
  week: number | null;
  /** 这一天是周内第几天（0 = 周一） */
  dayIndex: number | null;
}

/**
 * 生成当前自然周（周一 ~ 周日）的 7 天，
 * 并把每一天映射到计划里的「第几周 / 周内第几天」。
 */
function buildWeekDays(startDate: string, todayKey: string, now: Date): CalendarDay[] {
  const start = parseDateKey(startDate);
  const monday = startOfWeek(now);
  const days: CalendarDay[] = [];
  for (let i = 0; i < 7; i += 1) {
    const date = addDays(monday, i);
    const key = toDateKey(date);
    const elapsed = diffDays(start, date);
    const inRange = elapsed >= 0 && elapsed < TOTAL_DAYS;
    days.push({
      key,
      dayNum: date.getDate(),
      isToday: key === todayKey,
      isPast: key < todayKey,
      week: inRange ? Math.floor(elapsed / 7) + 1 : null,
      dayIndex: inRange ? elapsed % 7 : null,
    });
  }
  return days;
}

/** 取某个计划日（week + 周内第几天）下的全部任务 */
function collectItems(scopeId: string, week: number, dayIndex: number): PlanItem[] {
  const items: PlanItem[] = [];
  for (const subject of subjects) {
    if (scopeId !== 'all' && subject.id !== scopeId) continue;
    const planWeek = subject.plan?.find((w) => w.week === week);
    const dayTasks = planWeek?.days?.[dayIndex] ?? [];
    dayTasks.forEach((task, taskIndex) => {
      items.push({
        key: `${task.subjectId}:${week}:${dayIndex}:${taskIndex}`,
        task,
        subject: getSubject(task.subjectId),
      });
    });
  }
  return items;
}

/** 取某一周的主题（全部学科模式下可能不止一个） */
function collectThemes(scopeId: string, week: number): string[] {
  const themes: string[] = [];
  for (const subject of subjects) {
    if (scopeId !== 'all' && subject.id !== scopeId) continue;
    const planWeek = subject.plan?.find((w) => w.week === week);
    if (planWeek?.theme && !themes.includes(planWeek.theme)) {
      themes.push(planWeek.theme);
    }
  }
  return themes;
}

function formatDateCN(d: Date): string {
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

export default function PlanScreen() {
  const palette = usePalette();
  const { state, toggleTask, logMinutes, checkIn } = useProgress();

  // 默认跟随首页选中的聚焦学科，用户仍可切到「全部」
  const [scopeId, setScopeId] = useState<string>(
    state.settings.focusSubjectId ?? 'all'
  );
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [expandedWeek, setExpandedWeek] = useState<number | null>(null);
  const [minuteTarget, setMinuteTarget] = useState<PlanItem | null>(null);
  /** 计划模式 / 我的队列模式 */
  const [mode, setMode] = useState<'plan' | 'queue'>('plan');

  /**
   * 首帧用计划起始日的本地午夜，挂载后再换成真实时间。
   * 这样 Web 静态导出的服务端 HTML 与浏览器首次渲染完全一致，不会触发 hydration 报错。
   */
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => setNow(new Date()), 0);
    return () => clearTimeout(timer);
  }, []);

  const effectiveNow = now ?? parseDateKey(state.startDate);
  const todayKey = toDateKey(effectiveNow);
  const pos = getPlanPosition(state.startDate, TOTAL_WEEKS, effectiveNow);
  const goal = Math.max(1, state.settings.dailyGoalMinutes);
  const minutesToday = state.minutes[todayKey] ?? 0;
  const checkedInToday = state.checkins.includes(todayKey);
  const streak = streakOf(state.checkins, effectiveNow);

  const weekDays = buildWeekDays(state.startDate, todayKey, effectiveNow);
  const activeDay = weekDays.find((d) => d.key === (selectedDateKey ?? todayKey)) ?? weekDays[0];
  const activeItems =
    activeDay.week !== null && activeDay.dayIndex !== null
      ? collectItems(scopeId, activeDay.week, activeDay.dayIndex)
      : [];
  const todayItems = collectItems(scopeId, pos.week, pos.dayIndex);
  const todayDone = todayItems.filter((item) => state.tasks[item.key]).length;

  const scopeSubject = scopeId === 'all' ? undefined : getSubject(scopeId);
  const scopeHasPlan = scopeSubject ? (scopeSubject.plan?.length ?? 0) > 0 : true;
  const weekThemes = collectThemes(scopeId, pos.week);

  const upcomingWeeks: number[] = [];
  for (let w = pos.week; w <= TOTAL_WEEKS && upcomingWeeks.length < 3; w += 1) {
    upcomingWeeks.push(w);
  }

  const dayIsDone = (day: CalendarDay): boolean => {
    if (day.week === null || day.dayIndex === null) return false;
    const items = collectItems(scopeId, day.week, day.dayIndex);
    if (items.length === 0) return false;
    return items.every((item) => !!state.tasks[item.key]);
  };

  const onToggleTask = (item: PlanItem) => {
    const wasDone = !!state.tasks[item.key];
    toggleTask(item.key);
    if (!wasDone) setMinuteTarget(item);
  };

  return (
    <Screen bottomInset={16}>
      {/* 模式切换：28 天计划 / 我的队列 */}
      <View style={styles.segment}>
        {(['plan', 'queue'] as const).map((key) => (
          <Pressable
            key={key}
            onPress={() => setMode(key)}
            style={[
              styles.segmentItem,
              { backgroundColor: mode === key ? palette.primary : 'transparent' },
            ]}>
            <Text
              style={[
                styles.segmentText,
                { color: mode === key ? palette.surface : palette.textSecondary },
              ]}>
              {key === 'plan' ? '28 天计划' : '我的队列'}
            </Text>
          </Pressable>
        ))}
      </View>

      {mode === 'plan' ? (
        <>
      {/* 顶部：计划进度 */}
      <Card style={[styles.hero, { backgroundColor: palette.primarySoft }]}>
        <View style={styles.heroTop}>
          <View style={styles.flex}>
            <Text style={[styles.heroEyebrow, { color: palette.textSecondary }]}>学习计划</Text>
            <Text style={[styles.heroTitle, { color: palette.text }]}>
              第 {pos.dayNumber} 天 / 共 {TOTAL_DAYS} 天
            </Text>
            <Text style={[styles.heroMeta, { color: palette.textSecondary }]}>
              {formatDateCN(effectiveNow)} · {WEEKDAY_CN[(effectiveNow.getDay() + 6) % 7]}
            </Text>
          </View>
          <View style={[styles.heroBadge, { backgroundColor: palette.surface }]}>
            <Text style={[styles.heroBadgeText, { color: palette.primary }]}>第 {pos.week} 周</Text>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: palette.border }]} />

        <Text style={[styles.miniLabel, { color: palette.textMuted }]}>本周主题</Text>
        <Text style={[styles.themeText, { color: palette.text }]}>
          {weekThemes.length > 0 ? weekThemes.join(' · ') : '本周暂未安排主题'}
        </Text>

        <ProgressBar
          value={pos.dayNumber / TOTAL_DAYS}
          color={palette.primary}
          trackColor={palette.surface}
        />
        {pos.finished ? (
          <Text style={[styles.finishedHint, { color: palette.warn }]}>
            28 天计划已走完，可以开始第二轮复习
          </Text>
        ) : null}
      </Card>

      {/* 学科范围 */}
      <SectionTitle title="计划范围" subtitle="按学科查看对应的每日安排" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipScroll}
        keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => setScopeId('all')}>
          <Chip
            label="全部学科"
            color={scopeId === 'all' ? palette.primary : undefined}
            tone={scopeId === 'all' ? 'primary' : 'neutral'}
          />
        </Pressable>
        {subjects.map((subject) => (
          <Pressable key={subject.id} onPress={() => setScopeId(subject.id)}>
            <Chip
              label={`${subject.emoji} ${subject.shortName}`}
              color={scopeId === subject.id ? subject.color : undefined}
              tone={scopeId === subject.id ? 'primary' : 'neutral'}
            />
          </Pressable>
        ))}
      </ScrollView>

      {/* 本周日历条 */}
      <SectionTitle title="本周日历" subtitle="点一下可以查看当天安排" />
      <Card>
        <View style={styles.strip}>
          {weekDays.map((day, index) => {
            const isActive = day.key === activeDay.key;
            const done = dayIsDone(day);
            const circleBg = day.isToday
              ? palette.primarySoft
              : isActive
                ? palette.surfaceAlt
                : palette.surface;
            const borderColor = day.isToday || isActive ? palette.primary : palette.border;
            const numColor = day.isToday
              ? palette.primary
              : isActive
                ? palette.text
                : day.isPast
                  ? palette.textMuted
                  : palette.textSecondary;
            return (
              <Pressable
                key={day.key}
                onPress={() => setSelectedDateKey(day.key)}
                style={styles.dayCell}>
                <Text
                  style={[
                    styles.dayName,
                    { color: day.isToday ? palette.primary : palette.textMuted },
                  ]}>
                  {WEEKDAY_CN[index]}
                </Text>
                <View
                  style={[
                    styles.dayCircle,
                    { backgroundColor: circleBg, borderColor },
                    day.isToday && styles.dayCircleToday,
                  ]}>
                  <Text style={[styles.dayNum, { color: numColor }]}>{day.dayNum}</Text>
                </View>
                <View style={styles.dayMark}>
                  {done ? (
                    <Text style={[styles.dayDone, { color: palette.success }]}>✓</Text>
                  ) : null}
                </View>
              </Pressable>
            );
          })}
        </View>
        <Text style={[styles.stripHint, { color: palette.textMuted }]}>
          {activeDay.isToday
            ? `今天是 ${formatDateCN(parseDateKey(activeDay.key))}`
            : `已选择 ${formatDateCN(parseDateKey(activeDay.key))}`}
          {selectedDateKey && !activeDay.isToday ? '（点今天可回到今天）' : ''}
        </Text>
      </Card>

      {/* 今日任务 */}
      <SectionTitle
        title={activeDay.isToday ? '今日任务' : `${WEEKDAY_CN[weekDays.indexOf(activeDay)]}的任务`}
        subtitle={
          scopeHasPlan
            ? `共 ${activeItems.length} 项 · 完成后可记录学习时长`
            : '该学科还没有每日计划'
        }
      />

      {!scopeHasPlan ? (
        <Card>
          <EmptyState
            icon="🗓️"
            title="该学科暂未配置每日计划"
            hint={`${scopeSubject?.name ?? '这个学科'}目前只有知识大纲和学习路径，可以先去大纲里自由安排学习。`}
          />
        </Card>
      ) : activeDay.week === null || activeDay.dayIndex === null ? (
        <Card>
          <EmptyState
            icon="🌙"
            title="这一天不在当前计划内"
            hint={`计划从 ${state.startDate} 起算共 ${TOTAL_DAYS} 天，这一天不在范围内。`}
          />
        </Card>
      ) : activeItems.length === 0 ? (
        <Card>
          <EmptyState
            icon="☕"
            title="今天没有安排任务"
            hint="休息也是计划的一部分，或者去「后续计划」看看接下来几周的安排。"
          />
        </Card>
      ) : (
        activeItems.map((item) => {
          const done = !!state.tasks[item.key];
          const meta = kindMeta(item.task.kind);
          const accent = item.subject?.color ?? palette.primary;
          return (
            <Card key={item.key} style={styles.taskCard}>
              <View style={styles.taskRow}>
                <Pressable
                  onPress={() => onToggleTask(item)}
                  hitSlop={10}
                  style={styles.checkHit}>
                  <View
                    style={[
                      styles.checkbox,
                      {
                        borderColor: done ? palette.success : palette.border,
                        backgroundColor: done ? palette.success : palette.surface,
                      },
                    ]}>
                    {done ? <Text style={[styles.checkMark, { color: palette.surface }]}>✓</Text> : null}
                  </View>
                </Pressable>

                <IconCircle emoji={meta.emoji} color={accent} size={40} />

                <View style={styles.flex}>
                  <Text
                    style={[
                      styles.taskTitle,
                      { color: done ? palette.textMuted : palette.text },
                      done && styles.taskTitleDone,
                    ]}
                    numberOfLines={2}>
                    {item.task.title}
                  </Text>
                  <View style={styles.taskMetaRow}>
                    <Chip label={item.subject?.name ?? '通用'} color={accent} />
                    <Text style={[styles.taskMeta, { color: palette.textMuted }]}>
                      {meta.label} · 约 {item.task.minutes} 分钟
                    </Text>
                  </View>
                </View>
              </View>
            </Card>
          );
        })
      )}

      {/* 今日进度 */}
      <SectionTitle title="今日进度" subtitle={`目标 ${goal} 分钟 / 天`} />
      <Card>
        <View style={styles.statRow}>
          <StatTile
            value={`${todayDone}/${todayItems.length}`}
            label="今日任务"
            tone="primary"
            hint="已完成 / 总数"
          />
          <StatTile
            value={minutesToday}
            label="今日学习"
            tone="success"
            hint={`目标 ${goal} 分钟`}
          />
          <StatTile value={streak} label="连续打卡" tone="warn" hint="天" />
        </View>
        <View style={styles.progressWrap}>
          <ProgressBar value={minutesToday / goal} color={palette.success} />
        </View>
        <Text style={[styles.progressHint, { color: palette.textSecondary }]}>
          今日已学习 {minutesToday} 分钟，目标 {goal} 分钟
          {minutesToday >= goal ? '，今天达标啦 🎉' : `，还差 ${goal - minutesToday} 分钟`}
        </Text>
        <Button
          label={checkedInToday ? '今日已打卡' : '今日打卡'}
          onPress={() => checkIn()}
          variant="secondary"
          disabled={checkedInToday}
          style={styles.checkinButton}
        />
      </Card>

      {/* 后续计划 */}
      <SectionTitle title="后续计划" subtitle="点开可以看这一周的每日安排" />
      {upcomingWeeks.length === 0 ? (
        <Card>
          <EmptyState icon="🏁" title="计划已经全部完成" hint="回顾一下学过的内容，再开启新一轮吧。" />
        </Card>
      ) : (
        upcomingWeeks.map((week) => {
          const themes = collectThemes(scopeId, week);
          const dayCounts = Array.from({ length: 7 }, (_, d) => collectItems(scopeId, week, d).length);
          const totalTasks = dayCounts.reduce((sum, n) => sum + n, 0);
          const avg = Math.round((totalTasks / 7) * 10) / 10;
          const expanded = expandedWeek === week;
          const isCurrent = week === pos.week;
          return (
            <Card
              key={week}
              onPress={() => setExpandedWeek(expanded ? null : week)}
              style={styles.weekCard}>
              <Row>
                <IconCircle
                  emoji={isCurrent ? '🔥' : '📆'}
                  color={isCurrent ? palette.primary : palette.textSecondary}
                  size={40}
                />
                <View style={styles.flex}>
                  <Text style={[styles.weekTitle, { color: palette.text }]}>
                    第 {week} 周{isCurrent ? ' · 进行中' : ''}
                  </Text>
                  <Text style={[styles.weekTheme, { color: palette.textSecondary }]} numberOfLines={2}>
                    {themes.length > 0 ? themes.join(' · ') : '暂未安排主题'}
                  </Text>
                  <Text style={[styles.weekMeta, { color: palette.textMuted }]}>
                    共 {totalTasks} 项任务 · 平均每天 {avg} 项
                  </Text>
                </View>
                <Text style={[styles.chevron, { color: palette.textMuted }]}>
                  {expanded ? '⌃' : '⌄'}
                </Text>
              </Row>

              {expanded ? (
                <View style={[styles.weekDetail, { borderTopColor: palette.border }]}>
                  {Array.from({ length: 7 }, (_, d) => {
                    const items = collectItems(scopeId, week, d);
                    return (
                      <View key={d} style={styles.weekDayRow}>
                        <Text style={[styles.weekDayLabel, { color: palette.textMuted }]}>
                          {WEEKDAY_CN[d]}
                        </Text>
                        <View style={styles.flex}>
                          {items.length === 0 ? (
                            <Text style={[styles.weekDayEmpty, { color: palette.textMuted }]}>
                              休息 / 机动
                            </Text>
                          ) : (
                            items.map((item) => {
                              const done = !!state.tasks[item.key];
                              return (
                                <View key={item.key} style={styles.weekTaskRow}>
                                  <Text
                                    style={[
                                      styles.weekTaskDot,
                                      { color: item.subject?.color ?? palette.textMuted },
                                    ]}>
                                    ●
                                  </Text>
                                  <Text
                                    style={[
                                      styles.weekTaskText,
                                      { color: done ? palette.textMuted : palette.text },
                                      done && styles.taskTitleDone,
                                    ]}
                                    numberOfLines={1}>
                                    {item.task.title}
                                  </Text>
                                  <Text style={[styles.weekTaskMin, { color: palette.textMuted }]}>
                                    {item.task.minutes}′
                                  </Text>
                                </View>
                              );
                            })
                          )}
                        </View>
                      </View>
                    );
                  })}
                </View>
              ) : null}
            </Card>
          );
        })
      )}

      {/* 学习时长快捷记录 */}
      <Modal
        visible={minuteTarget !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setMinuteTarget(null)}>
        <View style={styles.modalRoot}>
          <Pressable
            style={[styles.modalBackdrop, { backgroundColor: palette.shadow }]}
            onPress={() => setMinuteTarget(null)}
          />
          <View style={styles.modalSheet}>
            <Card>
              <Text style={[styles.modalTitle, { color: palette.text }]}>记录学习时长</Text>
              <Text style={[styles.modalSubtitle, { color: palette.textSecondary }]} numberOfLines={2}>
                「{minuteTarget?.task.title ?? ''}」完成得不错，花了多少时间？
              </Text>
              <View style={styles.minuteRow}>
                {MINUTE_OPTIONS.map((minutes) => (
                  <Pressable
                    key={minutes}
                    onPress={() => {
                      logMinutes(minutes);
                      setMinuteTarget(null);
                    }}
                    style={[
                      styles.minuteBtn,
                      { backgroundColor: palette.primarySoft, borderColor: palette.primary },
                    ]}>
                    <Text style={[styles.minuteNum, { color: palette.primary }]}>{minutes}</Text>
                    <Text style={[styles.minuteUnit, { color: palette.textSecondary }]}>分钟</Text>
                  </Pressable>
                ))}
              </View>
              <Button
                label="稍后再记"
                variant="ghost"
                onPress={() => setMinuteTarget(null)}
                style={styles.modalSkip}
              />
            </Card>
          </View>
        </View>
      </Modal>
        </>
      ) : (
        <QueuePanel />
      )}
    </Screen>
  );
}

/* ------------------------------------------------------------------ */
/* 样式                                                                */
/* ------------------------------------------------------------------ */

const styles = StyleSheet.create({
  flex: { flex: 1 },
  segment: {
    flexDirection: 'row',
    gap: spacing.xs,
    padding: 4,
    borderRadius: radius.pill,
  },
  segmentItem: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  segmentText: { fontSize: fontSize.small, fontWeight: '700' },
  hero: { marginTop: spacing.sm },
  heroTop: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  heroEyebrow: { fontSize: fontSize.caption, fontWeight: '600', letterSpacing: 1 },
  heroTitle: { fontSize: fontSize.heading, fontWeight: '800', marginTop: 4 },
  heroMeta: { fontSize: fontSize.small, marginTop: 4 },
  heroBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  heroBadgeText: { fontSize: fontSize.caption, fontWeight: '700' },
  divider: { height: StyleSheet.hairlineWidth, marginVertical: spacing.md },
  miniLabel: { fontSize: fontSize.caption },
  themeText: {
    fontSize: fontSize.body,
    fontWeight: '600',
    marginTop: 4,
    marginBottom: spacing.md,
    lineHeight: 22,
  },
  finishedHint: { fontSize: fontSize.caption, marginTop: spacing.sm, fontWeight: '600' },
  chipScroll: { gap: spacing.sm, paddingVertical: spacing.xs, paddingRight: spacing.lg },
  strip: { flexDirection: 'row', gap: spacing.xs },
  dayCell: { flex: 1, alignItems: 'center', gap: 6 },
  dayName: { fontSize: fontSize.caption, fontWeight: '600' },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleToday: { borderWidth: 1.5 },
  dayNum: { fontSize: fontSize.small, fontWeight: '700' },
  dayMark: { height: 16, justifyContent: 'center' },
  dayDone: { fontSize: fontSize.body, fontWeight: '800' },
  stripHint: { fontSize: fontSize.caption, marginTop: spacing.md },
  taskCard: { marginBottom: spacing.md, paddingVertical: spacing.md },
  taskRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  checkHit: { paddingTop: 2 },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: { fontSize: 14, fontWeight: '900' },
  taskTitle: { fontSize: fontSize.body, fontWeight: '600', lineHeight: 21 },
  taskTitleDone: { textDecorationLine: 'line-through' },
  taskMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 6,
    flexWrap: 'wrap',
  },
  taskMeta: { fontSize: fontSize.caption },
  statRow: { flexDirection: 'row', gap: spacing.md },
  progressWrap: { marginTop: spacing.lg },
  progressHint: { fontSize: fontSize.small, marginTop: spacing.sm, lineHeight: 19 },
  checkinButton: { marginTop: spacing.md },
  weekCard: { marginBottom: spacing.md },
  weekTitle: { fontSize: fontSize.body, fontWeight: '700' },
  weekTheme: { fontSize: fontSize.small, marginTop: 2, lineHeight: 19 },
  weekMeta: { fontSize: fontSize.caption, marginTop: 4 },
  chevron: { fontSize: fontSize.title, fontWeight: '700' },
  weekDetail: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: spacing.sm,
  },
  weekDayRow: { flexDirection: 'row', gap: spacing.md },
  weekDayLabel: { fontSize: fontSize.caption, fontWeight: '600', width: 30 },
  weekDayEmpty: { fontSize: fontSize.caption },
  weekTaskRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  weekTaskDot: { fontSize: 8 },
  weekTaskText: { flex: 1, fontSize: fontSize.small },
  weekTaskMin: { fontSize: fontSize.caption },
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  modalBackdrop: { ...StyleSheet.absoluteFill, opacity: 0.45 },
  modalSheet: { padding: spacing.lg, paddingBottom: spacing.xxl },
  modalTitle: { fontSize: fontSize.title, fontWeight: '700' },
  modalSubtitle: { fontSize: fontSize.small, marginTop: 4, lineHeight: 19 },
  minuteRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg },
  minuteBtn: {
    flex: 1,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  minuteNum: { fontSize: fontSize.heading, fontWeight: '800' },
  minuteUnit: { fontSize: fontSize.caption, marginTop: 2 },
  modalSkip: { marginTop: spacing.sm },
});
