import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const STORAGE_KEY = 'study-hub:library:v1';

/**
 * 学习队列 + 资源库 —— 「想学什么学什么」的落点。
 *
 * 队列是自己排的学习顺序，今日页的任务从这里取，替代写死的四周计划。
 * 资源库存外部链接、标签与个人备注。
 */

export type QueueKind = 'read' | 'quiz' | 'review' | 'practice' | 'exam';

export interface QueueItem {
  id: string;
  /** 关联学科；自由条目可为空 */
  subjectId?: string;
  /** 关联单元 */
  unitId?: string;
  title: string;
  /** 预计时长（分钟） */
  minutes: number;
  kind: QueueKind;
  /** 排期日 YYYY-MM-DD，��填表示不限日期 */
  scheduledDate?: string;
  addedAt: number;
  done: boolean;
}

export type ResourceSource = '官方大纲索引' | '原文库' | '课程' | '工具';

export interface ResourceItem {
  id: string;
  title: string;
  url?: string;
  note?: string;
  tags: string[];
  source: ResourceSource;
  createdAt: number;
}

export interface LibraryApi {
  queue: QueueItem[];
  resources: ResourceItem[];
  hydrated: boolean;
  addToQueue: (input: {
    subjectId?: string;
    unitId?: string;
    title: string;
    minutes: number;
    kind: QueueKind;
    scheduledDate?: string;
  }) => void;
  removeFromQueue: (id: string) => void;
  toggleQueueDone: (id: string) => void;
  updateQueueItem: (id: string, patch: Partial<QueueItem>) => void;
  moveQueueItem: (id: string, dir: -1 | 1) => void;
  clearDone: () => void;
  addResource: (input: {
    title: string;
    url?: string;
    note?: string;
    tags?: string[];
    source: ResourceSource;
  }) => void;
  removeResource: (id: string) => void;
  updateResource: (id: string, patch: Partial<ResourceItem>) => void;
  /** 按日期分组的待办队列 */
  queueFor: (dateKey: string) => QueueItem[];
}

const LibraryContext = createContext<LibraryApi | null>(null);

const newId = (prefix: string) =>
  prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!cancelled && raw) {
          const parsed = JSON.parse(raw) as {
            queue?: QueueItem[];
            resources?: ResourceItem[];
          };
          setQueue(Array.isArray(parsed.queue) ? parsed.queue : []);
          setResources(Array.isArray(parsed.resources) ? parsed.resources : []);
        }
      } catch {
        // 读失败用空值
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
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ queue, resources })).catch(() => {
      // 静默
    });
  }, [queue, resources, hydrated]);

  const addToQueue = useCallback<LibraryApi['addToQueue']>((input) => {
    setQueue((prev) => [
      ...prev,
      {
        id: newId('q'),
        subjectId: input.subjectId,
        unitId: input.unitId,
        title: input.title,
        minutes: input.minutes,
        kind: input.kind,
        scheduledDate: input.scheduledDate,
        addedAt: Date.now(),
        done: false,
      },
    ]);
  }, []);

  const removeFromQueue = useCallback<LibraryApi['removeFromQueue']>((id) => {
    setQueue((prev) => prev.filter((q) => q.id !== id));
  }, []);

  const toggleQueueDone = useCallback<LibraryApi['toggleQueueDone']>((id) => {
    setQueue((prev) =>
      prev.map((q) => (q.id === id ? { ...q, done: !q.done } : q))
    );
  }, []);

  const updateQueueItem = useCallback<LibraryApi['updateQueueItem']>((id, patch) => {
    setQueue((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  }, []);

  const moveQueueItem = useCallback<LibraryApi['moveQueueItem']>((id, dir) => {
    setQueue((prev) => {
      const i = prev.findIndex((q) => q.id === id);
      const j = i + dir;
      if (i === -1 || j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      const tmp = next[i];
      next[i] = next[j];
      next[j] = tmp;
      return next;
    });
  }, []);

  const clearDone = useCallback(() => {
    setQueue((prev) => prev.filter((q) => !q.done));
  }, []);

  const addResource = useCallback<LibraryApi['addResource']>((input) => {
    setResources((prev) => [
      {
        id: newId('r'),
        title: input.title,
        url: input.url,
        note: input.note,
        tags: input.tags ?? [],
        source: input.source,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
  }, []);

  const removeResource = useCallback<LibraryApi['removeResource']>((id) => {
    setResources((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const updateResource = useCallback<LibraryApi['updateResource']>((id, patch) => {
    setResources((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }, []);

  const queueFor = useCallback(
    (dateKey: string) =>
      queue.filter((q) => !q.done && (!q.scheduledDate || q.scheduledDate <= dateKey)),
    [queue]
  );

  const api = useMemo<LibraryApi>(
    () => ({
      queue,
      resources,
      hydrated,
      addToQueue,
      removeFromQueue,
      toggleQueueDone,
      updateQueueItem,
      moveQueueItem,
      clearDone,
      addResource,
      removeResource,
      updateResource,
      queueFor,
    }),
    [
      queue,
      resources,
      hydrated,
      addToQueue,
      removeFromQueue,
      toggleQueueDone,
      updateQueueItem,
      moveQueueItem,
      clearDone,
      addResource,
      removeResource,
      updateResource,
      queueFor,
    ]
  );

  return <LibraryContext.Provider value={api}>{children}</LibraryContext.Provider>;
}

export function useLibrary(): LibraryApi {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary 必须在 LibraryProvider 内部使用');
  return ctx;
}
