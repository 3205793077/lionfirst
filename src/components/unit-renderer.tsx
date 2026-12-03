import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { UNIT_KIND_META } from '@/content';
import type { Unit } from '@/content/types';
import { usePalette } from '@/hooks/use-palette';
import { fontSize, radius, spacing } from '@/theme';

const FENCE = String.fromCharCode(96).repeat(3);

/** 判断一段正文是不是代码块 */
export function isCodeBlock(text: string): boolean {
  const t = text.trim();
  return t.startsWith(FENCE) || t.startsWith('~~~');
}

/** 把正文里的代码围栏去掉，只留代码本体 */
function stripFence(text: string): string {
  const lines = text.trim().split('\n');
  if (lines.length >= 2) return lines.slice(1, lines.length - 1).join('\n');
  return text;
}

/** 渲染一段正文：普通段落或代码块 */
export function UnitBody({ body, color }: { body?: string[]; color?: string }) {
  const palette = usePalette();
  if (!body || body.length === 0) return null;
  return (
    <View style={styles.body}>
      {body.map((para, i) =>
        isCodeBlock(para) ? (
          <ScrollView
            key={`code-${i}`}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={[styles.codeBox, { backgroundColor: palette.surfaceAlt, borderColor: palette.border }]}>
            <Text style={[styles.codeText, { color: palette.text }]} selectable>
              {stripFence(para)}
            </Text>
          </ScrollView>
        ) : (
          <Text key={`p-${i}`} style={[styles.paragraph, { color: palette.text }]} selectable>
            {para}
          </Text>
        )
      )}
    </View>
  );
}

function SectionLabel({ icon, title }: { icon: string; title: string }) {
  const palette = usePalette();
  return (
    <View style={styles.sectionLabel}>
      <Ionicons name={icon as never} size={14} color={palette.textMuted} />
      <Text style={[styles.sectionLabelText, { color: palette.textSecondary }]}>{title}</Text>
    </View>
  );
}

export function ExamplesBlock({
  examples,
  color,
}: {
  examples?: { scene: string; note: string }[];
  color?: string;
}) {
  const palette = usePalette();
  if (!examples || examples.length === 0) return null;
  return (
    <View style={styles.block}>
      <SectionLabel icon="git-commit-outline" title="例子" />
      {examples.map((ex, i) => (
        <View
          key={`ex-${i}`}
          style={[styles.exCard, { backgroundColor: palette.surfaceAlt, borderLeftColor: color ?? palette.primary }]}>
          <Text style={[styles.exScene, { color: palette.text }]} selectable>
            {ex.scene}
          </Text>
          {ex.note ? (
            <Text style={[styles.exNote, { color: palette.textSecondary }]} selectable>
              {ex.note}
            </Text>
          ) : null}
        </View>
      ))}
    </View>
  );
}

export function QuotesBlock({ quotes }: { quotes?: { text: string; source?: string }[] }) {
  const palette = usePalette();
  if (!quotes || quotes.length === 0) return null;
  return (
    <View style={styles.block}>
      <SectionLabel icon="chatbox-ellipses-outline" title="名句" />
      {quotes.map((q, i) => (
        <View key={`q-${i}`} style={styles.quoteRow}>
          <Text style={[styles.quoteMark, { color: palette.textMuted }]}>「</Text>
          <View style={styles.quoteBody}>
            <Text style={[styles.quoteText, { color: palette.text }]} selectable>
              {q.text}
            </Text>
            {q.source ? (
              <Text style={[styles.quoteSource, { color: palette.textMuted }]}>—— {q.source}</Text>
            ) : null}
          </View>
        </View>
      ))}
    </View>
  );
}

export function TermsBlock({
  terms,
}: {
  terms?: { head: string; payload: Record<string, string> }[];
}) {
  const palette = usePalette();
  if (!terms || terms.length === 0) return null;
  return (
    <View style={styles.block}>
      <SectionLabel icon="pricetag-outline" title="术语" />
      {terms.map((t, i) => (
        <View
          key={`t-${i}`}
          style={[styles.termCard, { borderColor: palette.border, backgroundColor: palette.surface }]}>
          <Text style={[styles.termHead, { color: palette.text }]}>{t.head}</Text>
          {Object.entries(t.payload).map(([k, v]) => (
            <View key={k} style={styles.kvRow}>
              <Text style={[styles.kvKey, { color: palette.textSecondary }]}>{k}</Text>
              <Text style={[styles.kvVal, { color: palette.text }]} selectable>
                {v}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

export function ResourcesBlock({
  resources,
}: {
  resources?: { title: string; url?: string; note?: string }[];
}) {
  const palette = usePalette();
  if (!resources || resources.length === 0) return null;
  return (
    <View style={styles.block}>
      <SectionLabel icon="link-outline" title="资源" />
      {resources.map((r, i) => (
        <Pressable
          key={`r-${i}`}
          disabled={!r.url}
          onPress={() => r.url && Linking.openURL(r.url).catch(() => {})}
          style={styles.resRow}>
          <Ionicons
            name={r.url ? 'open-outline' : 'document-text-outline'}
            size={15}
            color={r.url ? palette.primary : palette.textMuted}
          />
          <View style={styles.resBody}>
            <Text style={[styles.resTitle, { color: r.url ? palette.primary : palette.text }]}>
              {r.title}
            </Text>
            {r.note ? (
              <Text style={[styles.resNote, { color: palette.textMuted }]}>{r.note}</Text>
            ) : null}
          </View>
        </Pressable>
      ))}
    </View>
  );
}

export function ViewpointsBlock({
  viewpoints,
}: {
  viewpoints?: { school: string; claim: string }[];
}) {
  const palette = usePalette();
  if (!viewpoints || viewpoints.length === 0) return null;
  return (
    <View style={styles.block}>
      <SectionLabel icon="people-outline" title="不同观点" />
      {viewpoints.map((v, i) => (
        <View key={`v-${i}`} style={styles.vpRow}>
          <View style={[styles.vpBadge, { backgroundColor: palette.surfaceAlt }]}>
            <Text style={[styles.vpSchool, { color: palette.textSecondary }]}>{v.school}</Text>
          </View>
          <Text style={[styles.vpClaim, { color: palette.text }]} selectable>
            {v.claim}
          </Text>
        </View>
      ))}
    </View>
  );
}

/**
 * 单元正文渲染器 —— 按 kind 分发。
 * 每种 kind 的写作骨架不同（《重构方案》3.2），所以渲染形态也不同：
 * 概念卡重观点与资源，案例卡重情境，长文重小标题，书目卡重名句与版本。
 */
export function UnitRenderer({ unit, color }: { unit: Unit; color?: string }) {
  const palette = usePalette();
  const meta = UNIT_KIND_META[unit.kind];

  return (
    <View style={styles.root}>
      <View style={styles.kindRow}>
        <Text style={[styles.kindBadge, { backgroundColor: `${color ?? palette.primary}1A` }]}>
          {meta.icon} {meta.label}
        </Text>
        {unit.contentKind && unit.contentKind !== 'original' ? (
          <Text style={[styles.kindNote, { color: palette.textMuted }]}>
            {unit.contentKind === 'course-note'
              ? '课程笔记'
              : unit.contentKind === 'quote-source'
                ? '原文引用'
                : unit.contentKind === 'exam'
                  ? '真题'
                  : '整理归纳'}
          </Text>
        ) : null}
      </View>

      <Text style={[styles.summary, { color: palette.text }]} selectable>
        {unit.summary}
      </Text>

      <UnitBody body={unit.body} color={color} />

      {unit.kind === 'book' ? (
        <>
          <QuotesBlock quotes={unit.quotes} />
          <ResourcesBlock resources={unit.resources} />
        </>
      ) : null}

      {unit.kind === 'term' || unit.kind === 'sentence' ? (
        <TermsBlock terms={unit.terms} />
      ) : null}

      {unit.kind === 'book' || unit.kind === 'term' || unit.kind === 'sentence' ? null : (
        <ExamplesBlock examples={unit.examples} color={color} />
      )}

      {unit.kind === 'book' || unit.kind === 'term' || unit.kind === 'sentence' ? null : (
        <ViewpointsBlock viewpoints={unit.viewpoints} />
      )}

      {unit.kind === 'resource' ? (
        <ResourcesBlock resources={unit.resources} />
      ) : null}

      {unit.kind === 'concept' || unit.kind === 'essay' ? (
        <ResourcesBlock resources={unit.resources} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: spacing.md },
  kindRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  kindBadge: {
    fontSize: fontSize.caption,
    fontWeight: '700',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  kindNote: { fontSize: fontSize.caption },
  summary: { fontSize: fontSize.body, lineHeight: 25, fontWeight: '600' },
  body: { gap: spacing.md },
  paragraph: { fontSize: fontSize.body, lineHeight: 26 },
  codeBox: {
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.md,
    maxHeight: 420,
  },
  codeText: { fontSize: fontSize.small, lineHeight: 21, fontFamily: 'monospace' },
  block: { gap: spacing.sm },
  sectionLabel: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  sectionLabelText: { fontSize: fontSize.caption, fontWeight: '700' },
  exCard: {
    borderLeftWidth: 3,
    borderRadius: radius.sm,
    padding: spacing.md,
    gap: spacing.xs,
  },
  exScene: { fontSize: fontSize.small, lineHeight: 22, fontWeight: '700' },
  exNote: { fontSize: fontSize.small, lineHeight: 22 },
  quoteRow: { flexDirection: 'row', gap: spacing.xs },
  quoteMark: { fontSize: fontSize.title, lineHeight: 26 },
  quoteBody: { flex: 1, gap: 2 },
  quoteText: { fontSize: fontSize.small, lineHeight: 23 },
  quoteSource: { fontSize: fontSize.caption },
  termCard: { borderWidth: 1, borderRadius: radius.md, padding: spacing.md, gap: spacing.xs },
  termHead: { fontSize: fontSize.small, fontWeight: '700' },
  kvRow: { flexDirection: 'row', gap: spacing.sm },
  kvKey: { fontSize: fontSize.caption, width: 64 },
  kvVal: { flex: 1, fontSize: fontSize.small, lineHeight: 21 },
  resRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  resBody: { flex: 1, gap: 2 },
  resTitle: { fontSize: fontSize.small, fontWeight: '600' },
  resNote: { fontSize: fontSize.caption },
  vpRow: { gap: spacing.xs },
  vpBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  vpSchool: { fontSize: fontSize.caption, fontWeight: '700' },
  vpClaim: { fontSize: fontSize.small, lineHeight: 23 },
});
