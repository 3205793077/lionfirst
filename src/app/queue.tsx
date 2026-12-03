import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, Card, EmptyState, Screen, SectionTitle } from '@/components/ui';
import { getSubject } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { useLibrary } from '@/store/library';
import { fontSize, radius, spacing } from '@/theme';

export default function QueueScreen() {
  const palette = usePalette();
  const { queue, toggleQueueDone, removeFromQueue, moveQueueItem, clearDone } = useLibrary();

  const pending = useMemo(() => queue.filter((q) => !q.done), [queue]);
  const done = useMemo(() => queue.filter((q) => q.done), [queue]);
  const totalMinutes = pending.reduce((n, q) => n + q.minutes, 0);

  const renderItem = (q: (typeof queue)[number], index: number) => {
    const subject = q.subjectId ? getSubject(q.subjectId) : undefined;
    return (
      <Card key={q.id} style={styles.item}>
        <Pressable
          onPress={() => toggleQueueDone(q.id)}
          style={[
            styles.check,
            {
              borderColor: q.done ? palette.success : palette.border,
              backgroundColor: q.done ? palette.success : 'transparent',
            },
          ]}>
          {q.done ? <Ionicons name="checkmark" size={13} color="#fff" /> : null}
        </Pressable>

        <Pressable
          style={styles.itemBody}
          onPress={() => {
            if (q.subjectId && q.unitId) {
              router.push({
                pathname: '/unit/[subjectId]/[unitId]',
                params: { subjectId: q.subjectId, unitId: q.unitId },
              });
            }
          }}>
          <Text
            style={[
              styles.itemTitle,
              { color: palette.text },
              q.done && styles.itemTitleDone,
            ]}>
            {q.title}
          </Text>
          <Text style={[styles.itemMeta, { color: palette.textMuted }]}>
            {subject ? subject.name : '自由条目'} · {q.minutes} 分钟
            {q.scheduledDate ? ' · 排期 ' + q.scheduledDate : ''}
          </Text>
        </Pressable>

        <View style={styles.itemActions}>
          <Pressable onPress={() => moveQueueItem(q.id, -1)} hitSlop={6}>
            <Ionicons name="arrow-up" size={16} color={palette.textMuted} />
          </Pressable>
          <Pressable onPress={() => moveQueueItem(q.id, 1)} hitSlop={6}>
            <Ionicons name="arrow-down" size={16} color={palette.textMuted} />
          </Pressable>
          <Pressable onPress={() => removeFromQueue(q.id)} hitSlop={6}>
            <Ionicons name="trash-outline" size={16} color={palette.danger} />
          </Pressable>
        </View>
      </Card>
    );
  };

  return (
    <Screen>
      <View style={styles.head}>
        <Text style={[styles.title, { color: palette.text }]}>学习队列</Text>
        <Text style={[styles.sub, { color: palette.textSecondary }]}>
          你自己排的学习顺序。今日页的任务就是从这里取的。
        </Text>
      </View>

      {pending.length === 0 ? (
        <EmptyState
          icon="🗒️"
          title="队列是空的"
          hint="在任意内容单元点「加入队列」，就能自己排学习顺序"
        />
      ) : (
        <>
          <Card style={styles.summary}>
            <Text style={[styles.summaryText, { color: palette.text }]}>
              待学 {pending.length} 项 · 预计 {totalMinutes} 分钟
            </Text>
            <Text style={[styles.summarySub, { color: palette.textMuted }]}>
              每日目标 {120} 分钟，队列太长就往后排
            </Text>
          </Card>
          <SectionTitle title="待学" />
          {pending.map(renderItem)}
        </>
      )}

      {done.length > 0 ? (
        <View>
          <SectionTitle title={`已完成（${done.length}）`} />
          {done.map(renderItem)}
          <Button label="清空已完成" variant="ghost" onPress={clearDone} />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { gap: spacing.xs, marginBottom: spacing.md },
  title: { fontSize: fontSize.heading, fontWeight: '800' },
  sub: { fontSize: fontSize.caption, lineHeight: 18 },
  summary: { gap: 2, marginBottom: spacing.md },
  summaryText: { fontSize: fontSize.body, fontWeight: '700' },
  summarySub: { fontSize: fontSize.caption },
  item: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemBody: { flex: 1, gap: 2 },
  itemTitle: { fontSize: fontSize.small, fontWeight: '600' },
  itemTitleDone: { textDecorationLine: 'line-through', opacity: 0.5 },
  itemMeta: { fontSize: fontSize.caption },
  itemActions: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
});
