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

type InlineSpan = { text: string; bold?: boolean; code?: boolean };

/**
 * 解析行内 Markdown：**加粗** 与 `代码`。
 *
 * 内容源里这两个标记用得很密（长文、话术卡、速查表都是），
 * 不解析的话用户会看到满屏星号和反引号。
 *
 * 只认 `**加粗**` 与 `行内代码`，不认单星号斜体 ——
 * 因为公式里出现单个乘号很常见，误判成斜体反而更糟。
 */
function parseInline(text: string): InlineSpan[] {
  const spans: InlineSpan[] = [];
  const re = /(\*\*[^*\n]+\*\*|`[^`\n]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) spans.push({ text: text.slice(last, m.index) });
    const token = m[0];
    if (token.startsWith('**')) {
      spans.push({ text: token.slice(2, -2), bold: true });
    } else {
      spans.push({ text: token.slice(1, -1), code: true });
    }
    last = m.index + token.length;
  }
  if (last < text.length) spans.push({ text: text.slice(last) });
  return spans;
}

/** 整行只有一组加粗 —— 当成小标题渲染 */
function isSubheading(line: string): boolean {
  return /^\*\*[^*\n]+\*\*$/.test(line.trim());
}

/** 整块是不是 Markdown 表格 */
function isTableBlock(text: string): boolean {
  const lines = text.trim().split('\n');
  return lines.length >= 2 && lines.every((l) => l.trim().startsWith('|'));
}

function parseTable(text: string): { header: string[]; rows: string[][] } {
  const lines = text
    .trim()
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  const cells = (line: string) =>
    line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((s) => s.trim());
  const header = cells(lines[0]);
  const rows = lines
    .slice(1)
    .filter((l) => !/^[\s|:-]+$/.test(l))
    .map(cells);
  return { header, rows };
}
function InlineText({ text }: { text: string }) {
  const palette = usePalette();
  const spans = parseInline(text);
  if (spans.length === 0) return null;
  return (
    <>
      {spans.map((span, i) => (
        <Text
          key={i}
          style={[
            span.bold && styles.bold,
            span.code && styles.inlineCode,
            span.code ? { color: palette.textSecondary } : null,
          ]}>
          {span.text}
        </Text>
      ))}
    </>
  );
}

function TableBlock({ text, color }: { text: string; color: string }) {
  const palette = usePalette();
  const { header, rows } = parseTable(text);
  const cols = Math.max(1, header.length);
  return (
    <View style={[styles.table, { borderColor: palette.border }]}>
      <View style={[styles.tableRow, { backgroundColor: palette.surfaceAlt }]}>
        {header.map((cell, i) => (
          <Text key={i} style={[styles.tableCell, styles.tableHeader, { color }]}>
            {cell}
          </Text>
        ))}
      </View>
      {rows.map((row, ri) => (
        <View
          key={ri}
          style={[styles.tableRow, styles.tableRowBorder, { borderTopColor: palette.border }]}>
          {Array.from({ length: cols }).map((_, ci) => (
            <Text key={ci} style={[styles.tableCell, { color: palette.textSecondary }]}>
              {row[ci] ?? ''}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

/** 渲染一段正文：普通段落、代码块或表格 */
export function UnitBody({ body, color }: { body?: string[]; color?: string }) {
  const palette = usePalette();
  if (!body || body.length === 0) return null;
  const textColor = color ?? palette.text;
  return (
    <View style={styles.body}>
      {body.map((para, i) => {
        if (isCodeBlock(para)) {
          return (
            <ScrollView
              key={`code-${i}`}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={[
                styles.codeBox,
                { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
              ]}>
              <Text style={[styles.codeText, { color: palette.text }]} selectable>
                {stripFence(para)}
              </Text>
            </ScrollView>
          );
        }
        if (isTableBlock(para)) {
          return <TableBlock key={`table-${i}`} text={para} color={textColor} />;
        }
        const lines = para.split('\n').filter((l) => l.trim().length > 0);
        return (
          <View key={`p-${i}`} style={styles.block}>
            {lines.map((line, li) =>
              isSubheading(line) ? (
                <Text
                  key={li}
                  style={[styles.subheading, { color: textColor }]}
                  selectable>
                  {line.trim().replace(/^\*\*|\*\*$/g, '')}
                </Text>
              ) : (
                <Text
                  key={li}
                  style={[styles.paragraph, { color: textColor }]}
                  selectable>
                  <InlineText text={line} />
                </Text>
              )
            )}
          </View>
        );
      })}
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
  subheading: {
    fontSize: fontSize.body,
    fontWeight: '800',
    lineHeight: 24,
    marginTop: spacing.sm,
  },
  bold: { fontWeight: '800' },
  inlineCode: { fontFamily: 'monospace', fontSize: fontSize.small },
  table: {
    borderWidth: 1,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginTop: spacing.xs,
  },
  tableRow: { flexDirection: 'row' },
  tableRowBorder: { borderTopWidth: StyleSheet.hairlineWidth },
  tableCell: {
    flex: 1,
    fontSize: fontSize.caption,
    lineHeight: 17,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  tableHeader: { fontWeight: '700' },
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
