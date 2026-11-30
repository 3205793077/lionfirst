/** 日期与学习计划计算工具 */

export function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function addDays(d: Date, n: number): Date {
  const next = new Date(d);
  next.setDate(next.getDate() + n);
  return next;
}

export function diffDays(from: Date, to: Date): number {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

export function startOfWeek(d: Date): Date {
  const day = d.getDay(); // 0=周日
  const offset = day === 0 ? 6 : day - 1;
  return addDays(d, -offset);
}

export const WEEKDAY_CN = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

export interface PlanPosition {
  /** 今天是计划开始后的第几天（从 1 开始） */
  dayNumber: number;
  /** 对应第几周（从 1 开始） */
  week: number;
  /** 周内第几天，0 = 周一 */
  dayIndex: number;
  /** 计划总天数 */
  totalDays: number;
  /** 已经过去的天数 */
  elapsedDays: number;
  /** 是否已超出计划总长度 */
  finished: boolean;
}

/**
 * 根据开始日期与计划总周数，算出今天落在计划的哪一周、哪一天。
 */
export function getPlanPosition(
  startDate: string,
  totalWeeks: number,
  now: Date = new Date()
): PlanPosition {
  const start = parseDateKey(startDate);
  const elapsed = Math.max(0, diffDays(start, now));
  const totalDays = totalWeeks * 7;
  const week = Math.min(totalWeeks, Math.floor(elapsed / 7) + 1);
  const dayIndex = elapsed % 7;
  return {
    dayNumber: elapsed + 1,
    week,
    dayIndex,
    totalDays,
    elapsedDays: elapsed,
    finished: elapsed >= totalDays,
  };
}

/** 距离目标考试还有多少天（负数表示已过） */
export function daysUntil(target: string, now: Date = new Date()): number {
  return diffDays(now, parseDateKey(target));
}

/** 连续打卡天数（含今天或昨天为止） */
export function streakOf(checkins: string[], now: Date = new Date()): number {
  if (checkins.length === 0) return 0;
  const set = new Set(checkins);
  let cursor = new Date(now);
  // 今天没打卡则从昨天算起
  if (!set.has(toDateKey(cursor))) {
    cursor = addDays(cursor, -1);
    if (!set.has(toDateKey(cursor))) return 0;
  }
  let streak = 0;
  while (set.has(toDateKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/** 数字补零，用于 "01" 这类展示 */
export const pad2 = (n: number) => String(n).padStart(2, '0');
