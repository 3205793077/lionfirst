import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const STORAGE_KEY = 'study-hub:notes:v1';

/**
 * 笔记 —— 与进度分开的独立存储。
 * 升级不丢老数据：进度在 study-hub:progress:v1，笔记在 study-hub:notes:v1。
 */
export interface Note {
  id: string;
  /** 锚点：unit:<subjectId>:<unitId> | book:<id> | free */
  anchor: string;
  subjectId?: string;
  unitId?: string;
  /** 标题，缺省取单元标题 */
  title: string;
  body: string;
  tags: string[];
  color?: string;
  createdAt: number;
  updatedAt: number;
}

export interface NotesApi {
  notes: Note[];
  hydrated: boolean;
  addNote: (input: {
    anchor: string;
    subjectId?: string;
    unitId?: string;
    title: string;
    body: string;
    tags?: string[];
  }) => string;
  updateNote: (id: string, patch: Partial<Pick<Note, 'title' | 'body' | 'tags' | 'color'>>) => void;
  removeNote: (id: string) => void;
  /** 某个锚点下的笔记 */
  notesFor: (anchor: string) => Note[];
  /** 导出成 Markdown */
  exportMarkdown: () => string;
  clearAll: () => void;
}

const NotesContext = createContext<NotesApi | null>(null);

const newId = () =>
  'note-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);

export function NotesProvider({ children }: { children: React.ReactNode }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!cancelled && raw) {
          const parsed = JSON.parse(raw) as Note[];
          if (Array.isArray(parsed)) setNotes(parsed);
        }
      } catch {
        // 读失败就用空列表，不阻断启动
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
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes)).catch(() => {
      // 写失败静默处理
    });
  }, [notes, hydrated]);

  const addNote = useCallback<NotesApi['addNote']>((input) => {
    const id = newId();
    const now = Date.now();
    setNotes((prev) => [
      {
        id,
        anchor: input.anchor,
        subjectId: input.subjectId,
        unitId: input.unitId,
        title: input.title,
        body: input.body,
        tags: input.tags ?? [],
        createdAt: now,
        updatedAt: now,
      },
      ...prev,
    ]);
    return id;
  }, []);

  const updateNote = useCallback<NotesApi['updateNote']>((id, patch) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n))
    );
  }, []);

  const removeNote = useCallback<NotesApi['removeNote']>((id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const notesFor = useCallback(
    (anchor: string) => notes.filter((n) => n.anchor === anchor),
    [notes]
  );

  const exportMarkdown = useCallback(() => {
    if (notes.length === 0) return '# 我的笔记\n\n（还没有笔记）';
    const bySubject = new Map<string, Note[]>();
    for (const n of notes) {
      const key = n.subjectId ?? '未分类';
      const arr = bySubject.get(key) ?? [];
      arr.push(n);
      bySubject.set(key, arr);
    }
    const lines: string[] = ['# 我的笔记', '', '导出时间：' + new Date().toLocaleString('zh-CN'), ''];
    for (const [subjectId, list] of bySubject) {
      lines.push('## ' + subjectId, '');
      for (const n of list) {
        lines.push('### ' + n.title);
        if (n.tags.length) lines.push('标签：' + n.tags.map((t) => '#' + t).join(' '));
        lines.push('');
        lines.push(n.body || '（空）');
        lines.push('');
      }
    }
    return lines.join('\n');
  }, [notes]);

  const clearAll = useCallback(() => setNotes([]), []);

  const api = useMemo<NotesApi>(
    () => ({ notes, hydrated, addNote, updateNote, removeNote, notesFor, exportMarkdown, clearAll }),
    [notes, hydrated, addNote, updateNote, removeNote, notesFor, exportMarkdown, clearAll]
  );

  return <NotesContext.Provider value={api}>{children}</NotesContext.Provider>;
}

export function useNotes(): NotesApi {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error('useNotes 必须在 NotesProvider 内部使用');
  return ctx;
}
