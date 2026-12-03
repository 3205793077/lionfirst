import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { toDateKey } from '@/lib/date';

const STORAGE_KEY = 'study-hub:progress:v1';

export interface QuizRecord {
  attempts: number;
  correct: number;
  total: number;
  /** 做错的题目 id */
  wrongIds: string[];
  lastAt: string | null;
}

export interface Settings {
  /** 每日目标学习时长（分钟） */
  dailyGoalMinutes: number;
  /** 考试倒计时目标日期 YYYY-MM-DD */
  examDate: string | null;
  examSubjectId: string | null;
  /** 是否自动按计划推进每日任务 */
  autoPlan: boolean;
  /** 今日聚焦的学科 id —— 决定首页「今日任务」展示哪一门 */
  focusSubjectId: string | null;
}

export interface ProgressState {
  /** 存储结构版本，用于向前迁移 */
  storageVersion: number;
  /** 学习计划开始日期 YYYY-MM-DD */
  startDate: string;
  /**
   * 已掌握的单元 id -> true。
   * v1 存的是知识点 id，两者同为字符串 id，进度天然互通，升级不丢。
   */
  units: Record<string, boolean>;
  /** @deprecated v1 遗留字段，只在迁移读取时用到 */
  points?: Record<string, boolean>;
  /** 已完成的每日任务 key -> true */
  tasks: Record<string, boolean>;
  /** 各学科答题记录 */
  quiz: Record<string, QuizRecord>;
  /** 打卡日期列表 */
  checkins: string[];
  /** 每日学习分钟数 dateKey -> minutes */
  minutes: Record<string, number>;
  settings: Settings;
}

export const defaultState = (): ProgressState => ({
  storageVersion: 2,
  startDate: toDateKey(new Date()),
  units: {},
  tasks: {},
  quiz: {},
  checkins: [],
  minutes: {},
  settings: {
    dailyGoalMinutes: 120,
    examDate: null,
    examSubjectId: null,
    autoPlan: true,
    focusSubjectId: 'economics',
  },
});

export interface ProgressApi {
  state: ProgressState;
  hydrated: boolean;
  /** 标记单元已掌握 / 未掌握 */
  toggleUnit: (unitId: string) => void;
  /** @deprecated 兼容旧调用，实际等同 toggleUnit */
  togglePoint: (pointId: string) => void;
  toggleTask: (taskKey: string) => void;
  /** 记录单题作答结果（立即入账，中途退出也不丢） */
  recordAnswer: (subjectId: string, result: { correct: boolean; questionId: string }) => void;
  /** 一轮练习结束，轮数 +1 */
  finishAttempt: (subjectId: string) => void;
  checkIn: (dateKey?: string) => void;
  logMinutes: (minutes: number, dateKey?: string) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  resetProgress: () => void;
  clearWrongAnswers: (subjectId: string) => void;
}

const ProgressContext = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!cancelled && raw) {
          const parsed = JSON.parse(raw) as Partial<ProgressState>;
          // v1 的 points 与 v2 的 units 同为字符串 id 映射，直接继承
          const units = parsed.units ?? parsed.points ?? {};
          setState((prev) => ({
            ...prev,
            ...parsed,
            units,
            settings: { ...prev.settings, ...(parsed.settings ?? {}) },
          }));
        }
      } catch {
        // 读取失败就用默认值，不阻断启动
      } finally {
        if (!cancelled) setHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {
      // 写入失败静默处理，下次操作会再覆盖
    });
  }, [state, hydrated]);

  const toggleUnit = useCallback((unitId: string) => {
    setState((prev) => {
      const next = { ...prev.units };
      if (next[unitId]) delete next[unitId];
      else next[unitId] = true;
      return { ...prev, units: next };
    });
  }, []);

  const togglePoint = toggleUnit;

  const toggleTask = useCallback((taskKey: string) => {
    setState((prev) => {
      const next = { ...prev.tasks };
      if (next[taskKey]) delete next[taskKey];
      else next[taskKey] = true;
      return { ...prev, tasks: next };
    });
  }, []);

  const recordAnswer = useCallback<ProgressApi['recordAnswer']>(
    (subjectId, result) => {
      setState((prev) => {
        const prevRec = prev.quiz[subjectId] ?? {
          attempts: 0,
          correct: 0,
          total: 0,
          wrongIds: [],
          lastAt: null,
        };
        // 答错的进错题本，答对的自动移出错题本
        const wrongIds = result.correct
          ? prevRec.wrongIds.filter((id) => id !== result.questionId)
          : [...new Set([...prevRec.wrongIds, result.questionId])];
        return {
          ...prev,
          quiz: {
            ...prev.quiz,
            [subjectId]: {
              attempts: prevRec.attempts,
              correct: prevRec.correct + (result.correct ? 1 : 0),
              total: prevRec.total + 1,
              wrongIds,
              lastAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    []
  );

  const finishAttempt = useCallback<ProgressApi['finishAttempt']>((subjectId) => {
    setState((prev) => {
      const prevRec = prev.quiz[subjectId];
      if (!prevRec) return prev;
      return {
        ...prev,
        quiz: {
          ...prev.quiz,
          [subjectId]: {
            ...prevRec,
            attempts: prevRec.attempts + 1,
            lastAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const checkIn = useCallback((dateKey?: string) => {
    const key = dateKey ?? toDateKey(new Date());
    setState((prev) =>
      prev.checkins.includes(key)
        ? prev
        : { ...prev, checkins: [...prev.checkins, key].sort() }
    );
  }, []);

  const logMinutes = useCallback((minutes: number, dateKey?: string) => {
    const key = dateKey ?? toDateKey(new Date());
    setState((prev) => ({
      ...prev,
      minutes: { ...prev.minutes, [key]: (prev.minutes[key] ?? 0) + minutes },
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(defaultState());
  }, []);

  const clearWrongAnswers = useCallback((subjectId: string) => {
    setState((prev) => {
      const next = { ...prev.quiz };
      if (next[subjectId]) {
        next[subjectId] = { ...next[subjectId], wrongIds: [] };
      }
      return { ...prev, quiz: next };
    });
  }, []);

  const api = useMemo<ProgressApi>(
    () => ({
      state,
      hydrated,
      toggleUnit,
      togglePoint,
      toggleTask,
      recordAnswer,
      finishAttempt,
      checkIn,
      logMinutes,
      updateSettings,
      resetProgress,
      clearWrongAnswers,
    }),
    [
      state,
      hydrated,
      toggleUnit,
      togglePoint,
      toggleTask,
      recordAnswer,
      finishAttempt,
      checkIn,
      logMinutes,
      updateSettings,
      resetProgress,
      clearWrongAnswers,
    ]
  );

  return (
    <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>
  );
}

export function useProgress(): ProgressApi {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress 必须在 ProgressProvider 内部使用');
  }
  return ctx;
}
