import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, Card, Chip, EmptyState, IconCircle, Screen } from '@/components/ui';
import { findPoint, subjects } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { useProgress } from '@/store/progress';
import { difficultyMeta } from '@/theme';

/** 静态导出：预渲染每个知识点详情页 */
export function generateStaticParams(): Record<string, string>[] {
  return subjects.flatMap((subject) =>
    subject.chapters.flatMap((chapter) =>
      chapter.points.map((point) => ({
        subjectId: subject.id,
        pointId: point.id,
      }))
    )
  );
}

export default function PointDetail() {
  const { subjectId, pointId } = useLocalSearchParams<{
    subjectId: string;
    pointId: string;
  }>();
  const palette = usePalette();
  const { state, togglePoint } = useProgress();

  const found = useMemo(
    () => findPoint(String(subjectId), String(pointId)),
    [subjectId, pointId]
  );

  if (!found) {
    return (
      <Screen>
        <EmptyState icon="🔍" title="找不到这个知识点" hint="返回上一页重新选择" />
      </Screen>
    );
  }

  const { subject, chapter, point } = found;
  const meta = difficultyMeta[point.difficulty];
  const mastered = !!state.points[point.id];
  const paragraphs = point.detail.split('\n').filter(Boolean);

  const siblings = chapter.points;
  const idx = siblings.findIndex((p) => p.id === point.id);
  const prev = idx > 0 ? siblings[idx - 1] : undefined;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : undefined;

  const goPoint = (id: string) =>
    router.push({
      pathname: '/point/[subjectId]/[pointId]',
      params: { subjectId: subject.id, pointId: id },
    });

  return (
    <Screen>
      <View style={styles.nav}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="chevron-back" size={24} color={palette.text} />
        </Pressable>
        <Text style={[styles.navTitle, { color: palette.textSecondary }]} numberOfLines={1}>
          {chapter.title}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <Card style={styles.headCard}>
        <View style={styles.headTop}>
          <IconCircle emoji={subject.emoji} color={subject.color} size={44} />
          <View style={styles.headMeta}>
            <Text style={[styles.headSubject, { color: subject.color }]}>
              {subject.name}
            </Text>
            <Text style={[styles.headTime, { color: palette.textMuted }]}>
              建议 {point.minutes} 分钟
            </Text>
          </View>
        </View>

        <Text style={[styles.title, { color: palette.text }]}>{point.title}</Text>

        <View style={styles.chips}>
          <Chip label={meta.label} tone={meta.tone} />
          <Chip label={`${subject.shortName} · ${chapter.title}`} />
        </View>
      </Card>

      <View style={[styles.summaryBox, { backgroundColor: `${subject.color}12` }]}>
        <Text style={[styles.summaryLabel, { color: subject.color }]}>一句话核心</Text>
        <Text style={[styles.summaryText, { color: palette.text }]}>
          {point.summary}
        </Text>
      </View>

      <Card style={styles.detailCard}>
        <Text style={[styles.detailLabel, { color: palette.textSecondary }]}>讲解</Text>
        {paragraphs.map((p, i) => (
          <Text key={i} style={[styles.paragraph, { color: palette.text }]}>
            {p}
          </Text>
        ))}
      </Card>

      {point.keywords && point.keywords.length > 0 ? (
        <View style={styles.keywords}>
          <Text style={[styles.keywordsLabel, { color: palette.textSecondary }]}>
            关键术语
          </Text>
          <View style={styles.chips}>
            {point.keywords.map((k) => (
              <Chip key={k} label={k} color={subject.color} />
            ))}
          </View>
        </View>
      ) : null}

      <Button
        label={mastered ? '已掌握 · 点击取消' : '标记为已掌握'}
        variant={mastered ? 'secondary' : 'primary'}
        color={subject.color}
        style={styles.masterBtn}
        onPress={() => togglePoint(point.id)}
      />

      <View style={styles.pager}>
        <Button
          label="← 上一知识点"
          variant="ghost"
          disabled={!prev}
          style={styles.pagerBtn}
          onPress={() => prev && goPoint(prev.id)}
        />
        <Button
          label="下一知识点 →"
          variant="ghost"
          disabled={!next}
          style={styles.pagerBtn}
          onPress={() => next && goPoint(next.id)}
        />
      </View>

      <Pressable
        onPress={() => router.push({ pathname: '/subject/[id]', params: { id: subject.id } })}
        style={styles.backSubject}>
        <Text style={[styles.backSubjectText, { color: palette.textSecondary }]}>
          返回《{subject.name}》学科页
        </Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    marginTop: 4,
  },
  navTitle: { fontSize: 13, flex: 1, textAlign: 'center' },
  headCard: { marginTop: 12 },
  headTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headMeta: { flex: 1 },
  headSubject: { fontSize: 13, fontWeight: '700' },
  headTime: { fontSize: 12, marginTop: 2 },
  title: { fontSize: 22, fontWeight: '800', marginTop: 14, lineHeight: 30 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 12 },
  summaryBox: { marginTop: 14, padding: 16, borderRadius: 16 },
  summaryLabel: { fontSize: 12, fontWeight: '700', marginBottom: 6 },
  summaryText: { fontSize: 15, lineHeight: 25, fontWeight: '600' },
  detailCard: { marginTop: 14 },
  detailLabel: { fontSize: 12, fontWeight: '700', marginBottom: 8 },
  paragraph: { fontSize: 14.5, lineHeight: 26, marginBottom: 10 },
  keywords: { marginTop: 16 },
  keywordsLabel: { fontSize: 12, fontWeight: '700', marginBottom: 8 },
  masterBtn: { marginTop: 20 },
  pager: { flexDirection: 'row', gap: 8, marginTop: 4 },
  pagerBtn: { flex: 1 },
  backSubject: { alignItems: 'center', paddingVertical: 18 },
  backSubjectText: { fontSize: 13 },
});
