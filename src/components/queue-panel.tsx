import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, Card, Chip, EmptyState, IconCircle } from '@/components/ui';
import { getSubject } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { toDateKey } from '@/lib/date';
import { useLibrary } from '@/store/library';
import type { QueueItem, QueueKind } from '@/store/library';
import { fontSize, radius, spacing } from '@/theme';

/** 队列项的类型标签 */
const QUEUE_KIND_META: Record<QueueKind, { emoji: string; label: string }> = {
  read: { emoji: '📖', label: '阅读' },
  quiz: { emoji: '✏️', label: '练习' },
  review: { emoji: '🔁', label: '复盘' },
  practice: { emoji: '💡', label: '实操' },
  exam: { emoji: '🎯', label: '周测' },
};

/** 队列条目跳回源单元 */
function openQueueTarget(item: QueueItem) {
  if (!item.subjectId || !item.unitId) return;
  router.push({
    pathname: '/unit/[subjectId]',
    params: { subjectId: item.subjectId, unitId: item.unitId },
  });
}

/**
 * 我的队列 —— 自己排的学习顺序。
 * 计划页给的是「按官方节奏走」，队列给的是「我现在想学什么」，两者并行不冲突。
 */
export function QueuePanel() {
  const palette = usePalette();
  const { queue, toggleQueueDone, removeFromQueue, moveQueueItem, clearDone } = useLibrary();
  const [tab, setTab] = useState<'todo' | 'all' | 'done'>('todo');

  const todayKey = toDateKey(new Date());
  const todoItems = queue.filter((q) => !q.done);
  const dueToday = todoItems.filter((q) => !q.scheduledDate || q.scheduledDate <= todayKey);
  const doneCount = queue.length - todoItems.length;
  const todoMinutes = todoItems.reduce((sum, q) => sum + q.minutes, 0);

  const visible = queue.filter((q) => {
    if (tab === 'todo') return !q.done;
    if (tab === 'done') return q.done;
    return true;
  });

  const tabs: Array<{ key: 'todo' | 'all' | 'done'; label: string }> = [
    { key: 'todo', label: '待办' },
    { key: 'all', label: '全部' },
    { key: 'done', label: '已完成' },
  ];

  return (
    <>
      <Card style={[styles.hero, { backgroundColor: palette.primarySoft }]}>
        <Text style={[styles.eyebrow, { color: palette.textSecondary }]}>我的队列</Text>
        <Text style={[styles.title, { color: palette.text }]}>
          {todoItems.length} 项待办 · 今天该做 {dueToday.length} 项
        </Text>
        <Text style={[styles.meta, { color: palette.textSecondary }]}>
          待办预计 {todoMinutes} 分钟 · 已完成 {doneCount} 项
        </Text>
      </Card>

      <View style={styles.tabs}>
        {tabs.map((item) => (
          <Pressable
            key={item.key}
            onPress={() => setTab(item.key)}
            style={[
              styles.tab,
              {
                borderColor: tab === item.key ? palette.primary : palette.border,
                backgroundColor: tab === item.key ? palette.primarySoft : palette.surface,
              },
            ]}>
            <Text
              style={[
                styles.tabText,
                { color: tab === item.key ? palette.primary : palette.textSecondary },
              ]}>
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {visible.length === 0 ? (
        <Card>
          <EmptyState
            icon="📥"
            title="队列是空的"
            hint="在单元页点「加入队列」，或者去今日页挑几件现在想学的事。"
          />
        </Card>
      ) : (
        visible.map((item) => {
          const meta = QUEUE_KIND_META[item.kind] ?? QUEUE_KIND_META.read;
          const subject = item.subjectId ? getSubject(item.subjectId) : undefined;
          const accent = subject ? subject.color : palette.primary;
          return (
            <Card key={item.id} style={styles.card}>
              <View style={styles.row}>
                <Pressable
                  onPress={() => toggleQueueDone(item.id)}
                  hitSlop={10}
                  style={styles.checkHit}>
                  <View
                    style={[
                      styles.checkbox,
                      {
                        borderColor: item.done ? palette.success : palette.border,
                        backgroundColor: item.done ? palette.success : palette.surface,
                      },
                    ]}>
                    {item.done ? (
                      <Text style={[styles.checkMark, { color: palette.surface }]}>✓</Text>
                    ) : null}
                  </View>
                </Pressable>

                <IconCircle emoji={meta.emoji} color={accent} size={40} />

                <View style={styles.flex}>
                  <Pressable onPress={() => openQueueTarget(item)}>
                    <Text
                      style={[
                        styles.itemTitle,
                        { color: item.done ? palette.textMuted : palette.text },
                        item.done && styles.itemTitleDone,
                      ]}
                      numberOfLines={2}>
                      {item.title}
                    </Text>
                  </Pressable>
                  <View style={styles.metaRow}>
                    <Chip
                      label={subject ? subject.name : '自由条目'}
                      color={subject ? accent : undefined}
                    />
                    <Text style={[styles.itemMeta, { color: palette.textMuted }]}>
                      {meta.label} · {item.minutes} 分钟
                      {item.scheduledDate ? ' · ' + item.scheduledDate : ''}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[styles.actions, { borderTopColor: palette.border }]}>
                <Button
                  label="↑ 上移"
                  variant="ghost"
                  onPress={() => moveQueueItem(item.id, -1)}
                  style={styles.actionBtn}
                />
                <Button
                  label="↓ 下移"
                  variant="ghost"
                  onPress={() => moveQueueItem(item.id, 1)}
                  style={styles.actionBtn}
                />
                <Button
                  label="移除"
                  variant="ghost"
                  color={palette.danger}
                  onPress={() => removeFromQueue(item.id)}
                  style={styles.actionBtn}
                />
              </View>
            </Card>
          );
        })
      )}

      {doneCount > 0 ? (
        <Button
          label={'清空已完成（' + doneCount + '）'}
          variant="secondary"
          onPress={clearDone}
          style={styles.clearBtn}
        />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: { marginTop: spacing.sm },
  eyebrow: { fontSize: fontSize.caption, fontWeight: '600', letterSpacing: 1 },
  title: { fontSize: fontSize.heading, fontWeight: '800', marginTop: 4 },
  meta: { fontSize: fontSize.small, marginTop: 4 },
  tabs: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  tab: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  tabText: { fontSize: fontSize.caption, fontWeight: '700' },
  card: { marginBottom: spacing.md, paddingVertical: spacing.md },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  checkHit: { paddingTop: 2 },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: { fontSize: 14, fontWeight: '900' },
  itemTitle: { fontSize: fontSize.body, fontWeight: '600', lineHeight: 21 },
  itemTitleDone: { textDecorationLine: 'line-through' },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 6,
    flexWrap: 'wrap',
  },
  itemMeta: { fontSize: fontSize.caption },
  actions: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  actionBtn: { flex: 1, paddingHorizontal: 0 },
  clearBtn: { marginTop: spacing.sm },
});
