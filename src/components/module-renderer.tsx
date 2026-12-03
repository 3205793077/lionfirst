import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { UNIT_KIND_META } from '@/content';
import type { Module, Unit } from '@/content/types';
import { usePalette } from '@/hooks/use-palette';
import { useProgress } from '@/store/progress';
import { difficultyMeta, fontSize, radius, spacing } from '@/theme';

const MODULE_KIND_META: Record<Module['kind'], { label: string; icon: string }> = {
  outline: { label: '知识大纲', icon: 'list-outline' },
  booklist: { label: '书单', icon: 'book-outline' },
  vocab: { label: '词汇', icon: 'alphabet-outline' },
  phonetics: { label: '音标', icon: 'mic-outline' },
  cases: { label: '场景库', icon: 'apps-outline' },
  scripts: { label: '话术', icon: 'chatbubbles-outline' },
  exam: { label: '备考', icon: 'ribbon-outline' },
};

/** 单元列表行 */
export function UnitRow({
  unit,
  subjectId,
  color,
}: {
  unit: Unit;
  subjectId: string;
  color: string;
}) {
  const palette = usePalette();
  const { state, toggleUnit } = useProgress();
  const mastered = !!state.units[unit.id];
  const meta = difficultyMeta[unit.difficulty];
  const kind = UNIT_KIND_META[unit.kind];

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: '/unit/[subjectId]/[unitId]',
          params: { subjectId, unitId: unit.id },
        })
      }
      style={({ pressed }) => [
        styles.unitRow,
        { borderTopColor: palette.border },
        pressed && { backgroundColor: palette.surfaceAlt },
      ]}>
      <Pressable
        hitSlop={8}
        onPress={() => toggleUnit(unit.id)}
        style={[
          styles.check,
          {
            borderColor: mastered ? color : palette.border,
            backgroundColor: mastered ? color : 'transparent',
          },
        ]}>
        {mastered ? <Ionicons name="checkmark" size={13} color="#fff" /> : null}
      </Pressable>

      <View style={styles.unitBody}>
        <Text style={[styles.unitTitle, { color: palette.text }]} numberOfLines={2}>
          {unit.title}
        </Text>
        <Text style={[styles.unitSummary, { color: palette.textSecondary }]} numberOfLines={2}>
          {unit.summary}
        </Text>
        <View style={styles.unitChips}>
          <Text style={[styles.unitChip, { color: color }]}>
            {kind.icon} {kind.label}
          </Text>
          <Text style={[styles.unitChip, { color: palette.textMuted }]}>
            难度 {meta.label}
          </Text>
          <Text style={[styles.unitChip, { color: palette.textMuted }]}>
            {unit.minutes} 分钟
          </Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={16} color={palette.textMuted} />
    </Pressable>
  );
}

/**
 * 模块卡片 —— 学科页的基本单位。
 * 模块是 v2 的一级组织（取代 v1 的章节），每个模块有自己的目标与单元列表。
 */
export function ModuleCard({
  module,
  subjectId,
  color,
  defaultOpen = false,
}: {
  module: Module;
  subjectId: string;
  color: string;
  defaultOpen?: boolean;
}) {
  const palette = usePalette();
  const { state } = useProgress();
  const [open, setOpen] = useState(defaultOpen);
  const kind = MODULE_KIND_META[module.kind];
  const done = module.units.filter((u) => state.units[u.id]).length;
  const pct = module.units.length === 0 ? 0 : done / module.units.length;

  return (
    <View style={[styles.modCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
      <Pressable onPress={() => setOpen((v) => !v)} style={styles.modHead}>
        <View style={[styles.modIcon, { backgroundColor: `${color}1A` }]}>
          <Text style={styles.modIconText}>{kind.icon}</Text>
        </View>
        <View style={styles.modInfo}>
          <View style={styles.modTitleRow}>
            <Text style={[styles.modTitle, { color: palette.text }]}>{module.title}</Text>
            <Text style={[styles.modCount, { color: palette.textMuted }]}>
              {done}/{module.units.length}
            </Text>
          </View>
          <Text style={[styles.modGoal, { color: palette.textSecondary }]} numberOfLines={2}>
            {module.goal}
          </Text>
          <View style={styles.modMetaRow}>
            <Text style={[styles.modMeta, { color }]}>{kind.label}</Text>
            <Text style={[styles.modMeta, { color: palette.textMuted }]}>
              {pct === 0 ? '未开始' : pct === 1 ? '已完成' : '进行中 ' + Math.round(pct * 100) + '%'}
            </Text>
          </View>
        </View>
        <Ionicons
          name={open ? 'chevron-up' : 'chevron-down'}
          size={18}
          color={palette.textMuted}
        />
      </Pressable>

      {open ? (
        <View style={styles.unitList}>
          {module.units.length === 0 ? (
            <Text style={[styles.emptyModule, { color: palette.textMuted }]}>
              该模块内容正在补充中
            </Text>
          ) : (
            module.units.map((unit) => (
              <UnitRow key={unit.id} unit={unit} subjectId={subjectId} color={color} />
            ))
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  modCard: {
    borderWidth: 1,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  modHead: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, padding: spacing.md },
  modIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modIconText: { fontSize: 18 },
  modInfo: { flex: 1, gap: spacing.xs },
  modTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  modTitle: { fontSize: fontSize.title, fontWeight: '700', flex: 1 },
  modCount: { fontSize: fontSize.caption },
  modGoal: { fontSize: fontSize.caption, lineHeight: 18 },
  modMetaRow: { flexDirection: 'row', gap: spacing.md, marginTop: 2 },
  modMeta: { fontSize: fontSize.caption, fontWeight: '600' },
  unitList: { paddingBottom: spacing.xs },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderTopWidth: 1,
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  unitBody: { flex: 1, gap: 3 },
  unitTitle: { fontSize: fontSize.small, fontWeight: '700', lineHeight: 20 },
  unitSummary: { fontSize: fontSize.caption, lineHeight: 17 },
  unitChips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: 3 },
  unitChip: { fontSize: fontSize.caption },
  emptyModule: { fontSize: fontSize.caption, padding: spacing.md },
});
