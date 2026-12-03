import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Card, EmptyState, Screen, SectionTitle } from '@/components/ui';
import { UNIT_KIND_META, getSubject } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { bucketUnits, matchText, searchUnits } from '@/lib/search';
import { useLibrary } from '@/store/library';
import { useNotes } from '@/store/notes';
import { fontSize, radius, spacing } from '@/theme';

export default function SearchScreen() {
  const palette = usePalette();
  const { notes } = useNotes();
  const { resources } = useLibrary();
  const [query, setQuery] = useState('');

  const hits = useMemo(() => searchUnits(query), [query]);
  const buckets = useMemo(() => bucketUnits(hits), [hits]);
  const noteHits = useMemo(
    () => notes.filter((n) => matchText(query, [n.title, n.body, ...n.tags])),
    [notes, query]
  );
  const resourceHits = useMemo(
    () => resources.filter((r) => matchText(query, [r.title, r.note ?? '', ...r.tags])),
    [resources, query]
  );

  const total = hits.length + noteHits.length + resourceHits.length;

  const openUnit = (subjectId: string, unitId: string) =>
    router.push({
      pathname: '/unit/[subjectId]/[unitId]',
      params: { subjectId, unitId },
    });

  return (
    <Screen>
      <View style={[styles.searchBox, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <Ionicons name="search" size={16} color={palette.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="搜单元、书名、术语、笔记、资源"
          placeholderTextColor={palette.textMuted}
          style={[styles.input, { color: palette.text }]}
          returnKeyType="search"
          autoCorrect={false}
          autoFocus
        />
        {query.length > 0 ? (
          <Pressable onPress={() => setQuery('')} hitSlop={8}>
            <Ionicons name="close-circle" size={16} color={palette.textMuted} />
          </Pressable>
        ) : null}
      </View>

      {query.trim() === '' ? (
        <EmptyState
          icon="🔎"
          title="搜点什么"
          hint="中文按 2-gram 匹配，英文按词匹配。书名与术语会分开列出来。"
        />
      ) : total === 0 ? (
        <EmptyState icon="🤷" title="没有找到" hint={'换个词试试，比如「恢复」「供求」「孤独」'} />
      ) : (
        <View style={styles.results}>
          {buckets.units.length > 0 ? (
            <View>
              <SectionTitle title={`知识单元（${buckets.units.length}）`} />
              {buckets.units.slice(0, 30).map((h) => {
                const subject = getSubject(h.entry.subjectId);
                return (
                  <Pressable
                    key={h.entry.id}
                    onPress={() => openUnit(h.entry.subjectId, h.entry.id)}
                    style={[styles.row, { borderTopColor: palette.border }]}>
                    <View
                      style={[
                        styles.kindIcon,
                        { backgroundColor: `${subject?.color ?? palette.primary}1A` },
                      ]}>
                      <Text style={styles.kindIconText}>
                        {UNIT_KIND_META[h.entry.kind].icon}
                      </Text>
                    </View>
                    <View style={styles.rowBody}>
                      <Text style={[styles.rowTitle, { color: palette.text }]} numberOfLines={1}>
                        {h.entry.title}
                      </Text>
                      <Text style={[styles.rowSub, { color: palette.textSecondary }]} numberOfLines={1}>
                        {h.entry.subjectName} · {h.entry.moduleTitle}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={15} color={palette.textMuted} />
                  </Pressable>
                );
              })}
            </View>
          ) : null}

          {buckets.books.length > 0 ? (
            <View>
              <SectionTitle title={`书名（${buckets.books.length}）`} />
              {buckets.books.map((h) => (
                <Pressable
                  key={h.entry.id}
                  onPress={() => openUnit(h.entry.subjectId, h.entry.id)}
                  style={[styles.row, { borderTopColor: palette.border }]}>
                  <View style={[styles.kindIcon, { backgroundColor: palette.warnSoft }]}>
                    <Text style={styles.kindIconText}>📕</Text>
                  </View>
                  <View style={styles.rowBody}>
                    <Text style={[styles.rowTitle, { color: palette.text }]} numberOfLines={1}>
                      {h.entry.title}
                    </Text>
                    <Text style={[styles.rowSub, { color: palette.textSecondary }]} numberOfLines={1}>
                      {h.entry.summary}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </View>
          ) : null}

          {buckets.terms.length > 0 ? (
            <View>
              <SectionTitle title={`术语（${buckets.terms.length}）`} />
              {buckets.terms.map((h) => (
                <Pressable
                  key={h.entry.id}
                  onPress={() => openUnit(h.entry.subjectId, h.entry.id)}
                  style={[styles.row, { borderTopColor: palette.border }]}>
                  <View style={[styles.kindIcon, { backgroundColor: palette.primarySoft }]}>
                    <Text style={styles.kindIconText}>🔤</Text>
                  </View>
                  <View style={styles.rowBody}>
                    <Text style={[styles.rowTitle, { color: palette.text }]} numberOfLines={1}>
                      {h.entry.title}
                    </Text>
                    <Text style={[styles.rowSub, { color: palette.textSecondary }]} numberOfLines={1}>
                      {h.entry.subjectName}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </View>
          ) : null}

          {noteHits.length > 0 ? (
            <View>
              <SectionTitle title={`我的笔记（${noteHits.length}）`} />
              {noteHits.map((n) => (
                <Pressable
                  key={n.id}
                  onPress={() => router.push('/notes')}
                  style={[styles.row, { borderTopColor: palette.border }]}>
                  <View style={[styles.kindIcon, { backgroundColor: palette.successSoft }]}>
                    <Text style={styles.kindIconText}>✍️</Text>
                  </View>
                  <View style={styles.rowBody}>
                    <Text style={[styles.rowTitle, { color: palette.text }]} numberOfLines={1}>
                      {n.title}
                    </Text>
                    <Text style={[styles.rowSub, { color: palette.textSecondary }]} numberOfLines={1}>
                      {n.body}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </View>
          ) : null}

          {resourceHits.length > 0 ? (
            <View>
              <SectionTitle title={`外部资源（${resourceHits.length}）`} />
              {resourceHits.map((r) => (
                <Pressable
                  key={r.id}
                  onPress={() => router.push('/resources')}
                  style={[styles.row, { borderTopColor: palette.border }]}>
                  <View style={[styles.kindIcon, { backgroundColor: palette.surfaceAlt }]}>
                    <Text style={styles.kindIconText}>🔗</Text>
                  </View>
                  <View style={styles.rowBody}>
                    <Text style={[styles.rowTitle, { color: palette.text }]} numberOfLines={1}>
                      {r.title}
                    </Text>
                    <Text style={[styles.rowSub, { color: palette.textSecondary }]} numberOfLines={1}>
                      {r.source}
                      {r.note ? ' · ' + r.note : ''}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </View>
          ) : null}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 42,
  },
  input: { flex: 1, fontSize: fontSize.body },
  results: { marginTop: spacing.md, gap: spacing.lg },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
  },
  kindIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kindIconText: { fontSize: 15 },
  rowBody: { flex: 1, gap: 2 },
  rowTitle: { fontSize: fontSize.small, fontWeight: '700' },
  rowSub: { fontSize: fontSize.caption },
});
