import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card, Chip, EmptyState, Screen } from '@/components/ui';
import { getSubject, subjects } from '@/content';
import { usePalette } from '@/hooks/use-palette';

/** 静态导出：预渲染每个学科的路径页 */
export function generateStaticParams(): Record<string, string>[] {
  return subjects.map((subject) => ({ id: subject.id }));
}

export default function PathScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const palette = usePalette();
  const subject = useMemo(() => getSubject(String(id)), [id]);

  if (!subject) {
    return (
      <Screen>
        <EmptyState icon="🤔" title="找不到这个学科" />
      </Screen>
    );
  }

  const totalWeeks = subject.path.reduce((s, p) => s + p.durationWeeks, 0);

  return (
    <Screen>
      <Card style={styles.head}>
        <Text style={[styles.headTitle, { color: palette.text }]}>
          {subject.name} · 学习路径
        </Text>
        <Text style={[styles.headDesc, { color: palette.textSecondary }]}>
          共 {subject.path.length} 个阶段、约 {totalWeeks} 周。每个阶段都有明确的里程碑和任务清单，按顺序推进即可。
        </Text>
        <View style={styles.headChips}>
          <Chip label={`${totalWeeks} 周`} color={subject.color} />
          <Chip label={`${subject.path.length} 阶段`} color={subject.color} />
          <Chip label={`${subject.chapters.length} 章大纲`} color={subject.color} />
        </View>
      </Card>

      {subject.path.map((stage, i) => {
        const isLast = i === subject.path.length - 1;
        return (
          <View key={stage.id} style={styles.timelineRow}>
            <View style={styles.rail}>
              <View
                style={[
                  styles.node,
                  { backgroundColor: subject.color, borderColor: palette.bg },
                ]}>
                <Text style={styles.nodeText}>{i + 1}</Text>
              </View>
              {!isLast ? (
                <View style={[styles.line, { backgroundColor: palette.border }]} />
              ) : null}
            </View>

            <Card style={styles.card}>
              <Text style={[styles.stageTitle, { color: palette.text }]}>
                {stage.title}
              </Text>
              <Text style={[styles.stageDur, { color: palette.textMuted }]}>
                建议 {stage.durationWeeks} 周
              </Text>

              <View style={[styles.milestone, { backgroundColor: `${subject.color}12` }]}>
                <Ionicons name="flag-outline" size={15} color={subject.color} />
                <Text style={[styles.milestoneText, { color: palette.text }]}>
                  {stage.milestone}
                </Text>
              </View>

              <Text style={[styles.blockLabel, { color: palette.textSecondary }]}>
                重点
              </Text>
              <View style={styles.chips}>
                {stage.focus.map((f) => (
                  <Chip key={f} label={f} color={subject.color} />
                ))}
              </View>

              <Text style={[styles.blockLabel, { color: palette.textSecondary }]}>
                任务清单
              </Text>
              {stage.tasks.map((t, ti) => (
                <View key={ti} style={styles.task}>
                  <Text style={[styles.taskIndex, { color: subject.color }]}>
                    {ti + 1}
                  </Text>
                  <Text style={[styles.taskText, { color: palette.textSecondary }]}>
                    {t}
                  </Text>
                </View>
              ))}

              <View style={styles.chapterRow}>
                {stage.chapterIds.map((cid) => {
                  const ch = subject.chapters.find((c) => c.id === cid);
                  if (!ch) return null;
                  return (
                    <Text
                      key={cid}
                      style={[styles.chapterLink, { color: subject.color }]}
                      onPress={() =>
                        router.push({
                          pathname: '/subject/[id]/outline',
                          params: { id: subject.id },
                        })
                      }>
                      {ch.title}
                    </Text>
                  );
                })}
              </View>
            </Card>
          </View>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { marginTop: 8 },
  headTitle: { fontSize: 17, fontWeight: '800' },
  headDesc: { fontSize: 13, lineHeight: 21, marginTop: 8 },
  headChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 12 },
  timelineRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  rail: { alignItems: 'center', width: 28 },
  node: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  line: { flex: 1, width: 2, marginTop: 4, borderRadius: 1 },
  card: { flex: 1 },
  stageTitle: { fontSize: 15, fontWeight: '700' },
  stageDur: { fontSize: 12, marginTop: 3 },
  milestone: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
  },
  milestoneText: { flex: 1, fontSize: 13, lineHeight: 20 },
  blockLabel: { fontSize: 12, fontWeight: '700', marginTop: 14, marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  task: { flexDirection: 'row', gap: 10, marginTop: 7 },
  taskIndex: { fontSize: 12, fontWeight: '800', width: 16 },
  taskText: { flex: 1, fontSize: 13, lineHeight: 20 },
  chapterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14 },
  chapterLink: { fontSize: 12.5, fontWeight: '600' },
});
