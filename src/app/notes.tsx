import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, Share, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button, Card, EmptyState, Screen, SectionTitle } from '@/components/ui';
import { getSubject } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { useNotes } from '@/store/notes';
import { fontSize, radius, spacing } from '@/theme';

export default function NotesScreen() {
  const palette = usePalette();
  const { notes, removeNote, updateNote, exportMarkdown } = useNotes();
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [notes, query]);

  const bySubject = useMemo(() => {
    const map = new Map<string, typeof notes>();
    for (const n of filtered) {
      const key = n.subjectId ?? 'free';
      map.set(key, [...(map.get(key) ?? []), n]);
    }
    return [...map.entries()];
  }, [filtered]);

  const save = () => {
    if (editing && draft.trim()) updateNote(editing, { body: draft.trim() });
    setEditing(null);
    setDraft('');
  };

  return (
    <Screen>
      <View style={styles.head}>
        <Text style={[styles.title, { color: palette.text }]}>我的笔记</Text>
        <Text style={[styles.sub, { color: palette.textSecondary }]}>
          {notes.length} 条 · 全部存在本机，可一键导出成 Markdown
        </Text>
      </View>

      {notes.length > 0 ? (
        <View style={[styles.searchBox, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Ionicons name="search" size={15} color={palette.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="搜索笔记内容与标签"
            placeholderTextColor={palette.textMuted}
            style={[styles.input, { color: palette.text }]}
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={15} color={palette.textMuted} />
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {notes.length === 0 ? (
        <EmptyState
          icon="✍️"
          title="还没有笔记"
          hint="打开任意一个内容单元，点「写笔记」就能记下来"
        />
      ) : filtered.length === 0 ? (
        <EmptyState icon="🤷" title="没有匹配的笔记" hint="换个关键词试试" />
      ) : (
        bySubject.map(([subjectId, list]) => {
          const subject = getSubject(subjectId);
          return (
            <View key={subjectId}>
              <SectionTitle
                title={subject ? subject.name : '自由笔记'}
                subtitle={`${list.length} 条`}
              />
              {list.map((n) => (
                <Card key={n.id} style={styles.noteCard}>
                  <View style={styles.noteHead}>
                    <Text style={[styles.noteTitle, { color: palette.text }]} numberOfLines={1}>
                      {n.title}
                    </Text>
                    {n.unitId ? (
                      <Pressable
                        onPress={() =>
                          router.push({
                            pathname: '/unit/[subjectId]/[unitId]',
                            params: { subjectId: n.subjectId, unitId: n.unitId },
                          })
                        }
                        hitSlop={6}>
                        <Ionicons name="link-outline" size={15} color={palette.primary} />
                      </Pressable>
                    ) : null}
                  </View>

                  {editing === n.id ? (
                    <View style={styles.editBox}>
                      <TextInput
                        value={draft}
                        onChangeText={setDraft}
                        multiline
                        style={[
                          styles.editInput,
                          {
                            color: palette.text,
                            backgroundColor: palette.surfaceAlt,
                            borderColor: palette.border,
                          },
                        ]}
                      />
                      <View style={styles.editActions}>
                        <Button label="取消" variant="ghost" onPress={() => setEditing(null)} />
                        <Button label="保存" onPress={save} />
                      </View>
                    </View>
                  ) : (
                    <>
                      <Text style={[styles.noteBody, { color: palette.text }]}>{n.body}</Text>
                      <View style={styles.noteFoot}>
                        <Text style={[styles.noteTime, { color: palette.textMuted }]}>
                          {new Date(n.updatedAt).toLocaleString('zh-CN')}
                        </Text>
                        <View style={styles.noteActions}>
                          <Pressable
                            onPress={() => {
                              setEditing(n.id);
                              setDraft(n.body);
                            }}
                            hitSlop={6}>
                            <Ionicons name="create-outline" size={15} color={palette.textMuted} />
                          </Pressable>
                          <Pressable onPress={() => removeNote(n.id)} hitSlop={6}>
                            <Ionicons name="trash-outline" size={15} color={palette.danger} />
                          </Pressable>
                        </View>
                      </View>
                    </>
                  )}
                </Card>
              ))}
            </View>
          );
        })
      )}

      {notes.length > 0 ? (
        <Button
          label="导出为 Markdown"
          variant="secondary"
          onPress={() => {
            const md = exportMarkdown();
            Share.share({ message: md }).catch(() => {});
          }}
        />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { gap: spacing.xs, marginBottom: spacing.md },
  title: { fontSize: fontSize.heading, fontWeight: '800' },
  sub: { fontSize: fontSize.caption },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 40,
    marginBottom: spacing.md,
  },
  input: { flex: 1, fontSize: fontSize.small },
  noteCard: { marginBottom: spacing.sm, gap: spacing.xs },
  noteHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  noteTitle: { flex: 1, fontSize: fontSize.small, fontWeight: '700' },
  noteBody: { fontSize: fontSize.small, lineHeight: 22 },
  noteFoot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  noteTime: { fontSize: fontSize.caption },
  noteActions: { flexDirection: 'row', gap: spacing.md },
  editBox: { gap: spacing.sm },
  editInput: {
    minHeight: 100,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: fontSize.small,
    lineHeight: 21,
    textAlignVertical: 'top',
  },
  editActions: { flexDirection: 'row', gap: spacing.sm, justifyContent: 'flex-end' },
});
