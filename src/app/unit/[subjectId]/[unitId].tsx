import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Button, Card, Chip, EmptyState, IconCircle, Screen } from '@/components/ui';
import { UnitRenderer } from '@/components/unit-renderer';
import { UNIT_KIND_META, findUnit, getSubject } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { useLibrary } from '@/store/library';
import { useNotes } from '@/store/notes';
import { useProgress } from '@/store/progress';
import { difficultyMeta, fontSize, radius, spacing } from '@/theme';

export default function UnitDetail() {
  const { subjectId, unitId } = useLocalSearchParams<{ subjectId: string; unitId: string }>();
  const palette = usePalette();
  const { state, toggleUnit } = useProgress();
  const { addNote, notesFor } = useNotes();
  const { addToQueue } = useLibrary();
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteBody, setNoteBody] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);

  const found = useMemo(
    () => findUnit(String(subjectId), String(unitId)),
    [subjectId, unitId]
  );
  const subject = getSubject(String(subjectId));

  if (!found || !subject) {
    return (
      <Screen>
        <EmptyState icon="🤔" title="找不到这个内容" hint="返回上一页重新选择" />
      </Screen>
    );
  }

  const { unit, module } = found;
  const mastered = !!state.units[unit.id];
  const kind = UNIT_KIND_META[unit.kind];
  const meta = difficultyMeta[unit.difficulty];
  const anchor = `unit:${subject.id}:${unit.id}`;
  const myNotes = notesFor(anchor);

  // 相邻单元
  const flat = subject.modules.flatMap((m) => m.units.map((u) => ({ m, u })));
  const idx = flat.findIndex((x) => x.u.id === unit.id);
  const prev = idx > 0 ? flat[idx - 1] : null;
  const next = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;

  const saveNote = () => {
    if (!noteBody.trim()) return;
    addNote({
      anchor,
      subjectId: subject.id,
      unitId: unit.id,
      title: unit.title,
      body: noteBody.trim(),
    });
    setNoteBody('');
    setNoteOpen(false);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 1800);
  };

  return (
    <Screen>
      {/* Hero */}
      <View style={[styles.hero, { backgroundColor: subject.color }]}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={22} color="#fff" />
        </Pressable>
        <View style={styles.heroTop}>
          <IconCircle emoji={subject.emoji} color="#FFFFFF" size={40} />
          <View style={styles.heroTitleWrap}>
            <Text style={styles.heroSubject}>{subject.name}</Text>
            <Text style={styles.heroModule}>{module.title}</Text>
          </View>
        </View>
        <Text style={styles.heroTitle}>{unit.title}</Text>
        <View style={styles.heroChips}>
          <Text style={styles.heroChip}>
            {kind.icon} {kind.label}
          </Text>
          <Text style={styles.heroChip}>难度 {meta.label}</Text>
          <Text style={styles.heroChip}>{unit.minutes} 分钟</Text>
        </View>
      </View>

      {/* 操作条 */}
      <View style={styles.actionRow}>
        <Pressable
          onPress={() => toggleUnit(unit.id)}
          style={[
            styles.actionBtn,
            {
              backgroundColor: mastered ? subject.color : palette.surface,
              borderColor: mastered ? subject.color : palette.border,
            },
          ]}>
          <Ionicons
            name={mastered ? 'checkmark-circle' : 'ellipse-outline'}
            size={16}
            color={mastered ? '#fff' : palette.textSecondary}
          />
          <Text style={[styles.actionText, { color: mastered ? '#fff' : palette.textSecondary }]}>
            {mastered ? '已掌握' : '标记掌握'}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setNoteOpen(true)}
          style={[styles.actionBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Ionicons name="create-outline" size={16} color={palette.textSecondary} />
          <Text style={[styles.actionText, { color: palette.textSecondary }]}>写笔记</Text>
          {myNotes.length > 0 ? (
            <Text style={[styles.actionBadge, { color: subject.color }]}>{myNotes.length}</Text>
          ) : null}
        </Pressable>

        <Pressable
          onPress={() =>
            addToQueue({
              subjectId: subject.id,
              unitId: unit.id,
              title: unit.title,
              minutes: unit.minutes,
              kind: 'read',
            })
          }
          style={[styles.actionBtn, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Ionicons name="add-circle-outline" size={16} color={palette.textSecondary} />
          <Text style={[styles.actionText, { color: palette.textSecondary }]}>加入队列</Text>
        </Pressable>
      </View>

      {noteSaved ? (
        <Text style={[styles.savedTip, { color: palette.success }]}>笔记已保存</Text>
      ) : null}

      {/* 正文 */}
      <Card style={styles.bodyCard}>
        <UnitRenderer unit={unit} color={subject.color} />
      </Card>

      {/* 我的笔记 */}
      {myNotes.length > 0 ? (
        <View>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>我在这条上写的</Text>
          {myNotes.map((n) => (
            <Card key={n.id} style={styles.noteCard}>
              <Text style={[styles.noteBody, { color: palette.text }]}>{n.body}</Text>
              <Text style={[styles.noteTime, { color: palette.textMuted }]}>
                {new Date(n.createdAt).toLocaleString('zh-CN')}
              </Text>
            </Card>
          ))}
        </View>
      ) : null}

      {/* 跨学科引用 */}
      {subject.crossLinks && subject.crossLinks.length > 0 ? (
        <View>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>跨学科引用</Text>
          {subject.crossLinks.map((link) => (
            <Card
              key={link.subjectId + ':' + link.unitId}
              onPress={() =>
                router.push({
                  pathname: '/unit/[subjectId]/[unitId]',
                  params: { subjectId: link.subjectId, unitId: link.unitId },
                })
              }
              style={styles.linkCard}>
              <Text style={[styles.linkTitle, { color: palette.primary }]}>{link.note}</Text>
              <Text style={[styles.linkSub, { color: palette.textMuted }]}>
                {link.subjectId} / {link.unitId}
              </Text>
            </Card>
          ))}
        </View>
      ) : null}

      {/* 上下篇 */}
      <View style={styles.navRow}>
        <Pressable
          disabled={!prev}
          onPress={() =>
            prev &&
            router.push({
              pathname: '/unit/[subjectId]/[unitId]',
              params: { subjectId: subject.id, unitId: prev.u.id },
            })
          }
          style={[styles.navBtn, { borderColor: palette.border, opacity: prev ? 1 : 0.4 }]}>
          <Text style={[styles.navLabel, { color: palette.textMuted }]}>上一篇</Text>
          <Text style={[styles.navTitle, { color: palette.text }]} numberOfLines={1}>
            {prev ? prev.u.title : '没有了'}
          </Text>
        </Pressable>
        <Pressable
          disabled={!next}
          onPress={() =>
            next &&
            router.push({
              pathname: '/unit/[subjectId]/[unitId]',
              params: { subjectId: subject.id, unitId: next.u.id },
            })
          }
          style={[styles.navBtn, { borderColor: palette.border, opacity: next ? 1 : 0.4 }]}>
          <Text style={[styles.navLabel, { color: palette.textMuted, textAlign: 'right' }]}>下一篇</Text>
          <Text
            style={[styles.navTitle, { color: palette.text, textAlign: 'right' }]}
            numberOfLines={1}>
            {next ? next.u.title : '没有了'}
          </Text>
        </Pressable>
      </View>

      {/* 笔记编辑弹窗 */}
      <Modal visible={noteOpen} animationType="slide" transparent onRequestClose={() => setNoteOpen(false)}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={[styles.modalWrap, { backgroundColor: 'rgba(0,0,0,0.45)' }]}>
          <View style={[styles.modalCard, { backgroundColor: palette.surface }]}>
            <Text style={[styles.modalTitle, { color: palette.text }]}>写笔记</Text>
            <Text style={[styles.modalSub, { color: palette.textMuted }]}>{unit.title}</Text>
            <TextInput
              value={noteBody}
              onChangeText={setNoteBody}
              placeholder="想到什么就写什么，之后能搜到、能导出"
              placeholderTextColor={palette.textMuted}
              style={[
                styles.noteInput,
                { color: palette.text, backgroundColor: palette.surfaceAlt, borderColor: palette.border },
              ]}
              multiline
              autoFocus
            />
            <View style={styles.modalActions}>
              <Button
                label="取消"
                variant="ghost"
                onPress={() => setNoteOpen(false)}
                style={styles.modalBtn}
              />
              <Button label="保存" onPress={saveNote} style={styles.modalBtn} color={subject.color} />
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: radius.xl, padding: spacing.lg, gap: spacing.sm },
  backBtn: { alignSelf: 'flex-start', padding: spacing.xs },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  heroTitleWrap: { flex: 1, gap: 2 },
  heroSubject: { color: '#fff', fontSize: fontSize.small, opacity: 0.9 },
  heroModule: { color: '#fff', fontSize: fontSize.caption, opacity: 0.75 },
  heroTitle: { color: '#fff', fontSize: fontSize.heading, fontWeight: '800', lineHeight: 28 },
  heroChips: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs },
  heroChip: { color: '#fff', fontSize: fontSize.caption, opacity: 0.9 },
  actionRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
  },
  actionText: { fontSize: fontSize.caption, fontWeight: '600' },
  actionBadge: { fontSize: fontSize.caption, fontWeight: '800' },
  savedTip: { fontSize: fontSize.caption, marginTop: spacing.sm, textAlign: 'center' },
  bodyCard: { marginTop: spacing.md },
  sectionTitle: { fontSize: fontSize.title, fontWeight: '700', marginBottom: spacing.sm },
  noteCard: { marginBottom: spacing.sm, gap: spacing.xs },
  noteBody: { fontSize: fontSize.small, lineHeight: 23 },
  noteTime: { fontSize: fontSize.caption },
  linkCard: { marginBottom: spacing.sm, gap: 2 },
  linkTitle: { fontSize: fontSize.small, fontWeight: '600' },
  linkSub: { fontSize: fontSize.caption },
  navRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg },
  navBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: 2,
  },
  navLabel: { fontSize: fontSize.caption },
  navTitle: { fontSize: fontSize.small, fontWeight: '700' },
  modalWrap: { flex: 1, justifyContent: 'flex-end' },
  modalCard: { borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: spacing.lg, gap: spacing.sm },
  modalTitle: { fontSize: fontSize.title, fontWeight: '700' },
  modalSub: { fontSize: fontSize.caption },
  noteInput: {
    minHeight: 140,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: fontSize.small,
    lineHeight: 22,
    textAlignVertical: 'top',
    marginTop: spacing.sm,
  },
  modalActions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  modalBtn: { flex: 1 },
});
