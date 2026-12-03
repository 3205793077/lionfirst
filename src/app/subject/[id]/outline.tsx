import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { UNIT_KIND_META, getSubject } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { useProgress } from '@/store/progress';
import { fontSize, spacing } from '@/theme';

/** 全量大纲：把一个学科的所有模块与单元平铺出来，便于一眼看全 */
export default function OutlineScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const palette = usePalette();
  const { state } = useProgress();
  const [flat, setFlat] = useState(false);
  const subject = useMemo(() => getSubject(String(id)), [id]);

  if (!subject) return null;

  const rows = subject.modules.flatMap((m) => [
    { type: 'module' as const, m },
    ...m.units.map((u) => ({ type: 'unit' as const, m, u })),
  ]);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.bg }}
      contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxxl }}>
      <View style={styles.head}>
        <Text style={[styles.title, { color: palette.text }]}>{subject.name} · 全量大纲</Text>
        <Text style={[styles.sub, { color: palette.textSecondary }]}>
          {subject.modules.length} 个模块 ·{' '}
          {subject.modules.reduce((n, m) => n + m.units.length, 0)} 个单元
        </Text>
        <Pressable onPress={() => setFlat((v) => !v)} style={styles.toggle}>
          <Text style={[styles.toggleText, { color: palette.primary }]}>
            {flat ? '按模块折叠' : '全部平铺'}
          </Text>
        </Pressable>
      </View>

      {rows.map((row, i) => {
        if (row.type === 'module') {
          return (
            <View
              key={`m-${row.m.id}`}
              style={[styles.modHeader, { borderLeftColor: subject.color }]}>
              <Text style={[styles.modTitle, { color: palette.text }]}>{row.m.title}</Text>
              <Text style={[styles.modGoal, { color: palette.textMuted }]}>{row.m.goal}</Text>
            </View>
          );
        }
        if (flat) {
          const mastered = !!state.units[row.u.id];
          return (
            <Pressable
              key={`u-${row.u.id}`}
              onPress={() =>
                router.push({
                  pathname: '/unit/[subjectId]/[unitId]',
                  params: { subjectId: subject.id, unitId: row.u.id },
                })
              }
              style={[styles.row, { borderTopColor: palette.border }]}>
              <View
                style={[
                  styles.dot,
                  { backgroundColor: mastered ? subject.color : palette.border },
                ]}
              />
              <Text style={[styles.rowTitle, { color: palette.text }]} numberOfLines={1}>
                {row.u.title}
              </Text>
              <Text style={[styles.rowKind, { color: palette.textMuted }]}>
                {UNIT_KIND_META[row.u.kind].label}
              </Text>
              <Text style={[styles.rowMin, { color: palette.textMuted }]}>{row.u.minutes}′</Text>
            </Pressable>
          );
        }
        return null;
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  head: { gap: spacing.xs, marginBottom: spacing.md },
  title: { fontSize: fontSize.heading, fontWeight: '800' },
  sub: { fontSize: fontSize.caption },
  toggle: { alignSelf: 'flex-start', paddingVertical: spacing.xs },
  toggleText: { fontSize: fontSize.caption, fontWeight: '700' },
  modHeader: {
    borderLeftWidth: 3,
    paddingLeft: spacing.md,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
    gap: 2,
  },
  modTitle: { fontSize: fontSize.title, fontWeight: '700' },
  modGoal: { fontSize: fontSize.caption, lineHeight: 17 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
  },
  dot: { width: 7, height: 7, borderRadius: 4 },
  rowTitle: { flex: 1, fontSize: fontSize.small },
  rowKind: { fontSize: fontSize.caption },
  rowMin: { fontSize: fontSize.caption, width: 34, textAlign: 'right' },
});
