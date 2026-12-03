import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { getSubject } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { useProgress } from '@/store/progress';
import { fontSize, radius, spacing } from '@/theme';

export default function PathScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const palette = usePalette();
  const { state } = useProgress();
  const subject = useMemo(() => getSubject(String(id)), [id]);

  if (!subject) return null;

  const unitById = new Map(
    subject.modules.flatMap((m) => m.units.map((u) => [u.id, u] as const))
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.bg }}
      contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxxl }}>
      <View style={styles.head}>
        <Text style={[styles.title, { color: palette.text }]}>{subject.name} · 学习路径</Text>
        <Text style={[styles.sub, { color: palette.textSecondary }]}>
          {subject.path.length} 个阶段，从这里到能独立讲清
        </Text>
      </View>

      {subject.path.map((stage, i) => (
        <View key={stage.id} style={styles.stage}>
          <View style={styles.stageHead}>
            <View style={[styles.no, { backgroundColor: subject.color }]}>
              <Text style={styles.noText}>{i + 1}</Text>
            </View>
            <View style={styles.stageTitleWrap}>
              <Text style={[styles.stageTitle, { color: palette.text }]}>{stage.title}</Text>
              <Text style={[styles.stageWeeks, { color: palette.textMuted }]}>
                {stage.durationWeeks} 周 · {stage.moduleIds.length} 个模块
              </Text>
            </View>
          </View>

          <View style={[styles.milestone, { backgroundColor: palette.surfaceAlt }]}>
            <Text style={[styles.milestoneLabel, { color: palette.textMuted }]}>里程碑</Text>
            <Text style={[styles.milestoneText, { color: palette.text }]}>{stage.milestone}</Text>
          </View>

          <Text style={[styles.sub2, { color: palette.textSecondary }]}>本阶段重点</Text>
          {stage.focus.map((f) => (
            <View key={f} style={styles.focusRow}>
              <View style={[styles.bullet, { backgroundColor: subject.color }]} />
              <Text style={[styles.focusText, { color: palette.text }]}>{f}</Text>
            </View>
          ))}

          <Text style={[styles.sub2, { color: palette.textSecondary }]}>学完能做什么</Text>
          {stage.tasks.map((t) => (
            <View key={t} style={styles.taskRow}>
              <View style={[styles.bullet, { backgroundColor: palette.textMuted }]} />
              <Text style={[styles.taskText, { color: palette.textSecondary }]}>{t}</Text>
            </View>
          ))}

          <Text style={[styles.sub2, { color: palette.textSecondary }]}>覆盖模块</Text>
          <View style={styles.modChips}>
            {stage.moduleIds.map((mid) => {
              const mod = subject.modules.find((m) => m.id === mid);
              const units = mod ? mod.units : [];
              const done = units.filter((u) => state.units[u.id]).length;
              return (
                <Pressable
                  key={mid}
                  onPress={() =>
                    router.push({
                      pathname: '/subject/[id]/outline',
                      params: { id: subject.id },
                    })
                  }
                  style={[styles.modChip, { borderColor: palette.border }]}>
                  <Text style={[styles.modChipText, { color: palette.text }]}>
                    {mod ? mod.title : mid}
                  </Text>
                  <Text style={[styles.modChipMeta, { color: palette.textMuted }]}>
                    {done}/{units.length}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  head: { gap: spacing.xs, marginBottom: spacing.lg },
  title: { fontSize: fontSize.heading, fontWeight: '800' },
  sub: { fontSize: fontSize.caption },
  stage: { marginBottom: spacing.xl, gap: spacing.xs },
  stageHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  no: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  noText: { color: '#fff', fontSize: fontSize.small, fontWeight: '800' },
  stageTitleWrap: { flex: 1 },
  stageTitle: { fontSize: fontSize.title, fontWeight: '700' },
  stageWeeks: { fontSize: fontSize.caption },
  milestone: { borderRadius: radius.md, padding: spacing.md, gap: 2, marginTop: spacing.sm },
  milestoneLabel: { fontSize: fontSize.caption, fontWeight: '700' },
  milestoneText: { fontSize: fontSize.small, lineHeight: 21 },
  sub2: { fontSize: fontSize.caption, fontWeight: '700', marginTop: spacing.sm },
  focusRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  bullet: { width: 6, height: 6, borderRadius: 3, marginTop: 7 },
  focusText: { flex: 1, fontSize: fontSize.small, lineHeight: 21 },
  taskRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  taskText: { flex: 1, fontSize: fontSize.small, lineHeight: 21 },
  modChips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  modChip: {
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    flexDirection: 'row',
    gap: spacing.xs,
    alignItems: 'center',
  },
  modChipText: { fontSize: fontSize.caption, fontWeight: '600' },
  modChipMeta: { fontSize: fontSize.caption },
});
