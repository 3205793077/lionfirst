import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Chip, EmptyState, ProgressBar, Row, Screen } from '@/components/ui';
import { countPoints, getSubject, subjects } from '@/content';
import { usePalette } from '@/hooks/use-palette';
import { useProgress } from '@/store/progress';
import { difficultyMeta } from '@/theme';

/** 静态导出：预渲染每个学科的大纲页 */
export function generateStaticParams(): Record<string, string>[] {
  return subjects.map((subject) => ({ id: subject.id }));
}

export default function OutlineScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const palette = usePalette();
  const { state, togglePoint } = useProgress();
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const subject = useMemo(() => getSubject(String(id)), [id]);

  if (!subject) {
    return (
      <Screen>
        <EmptyState icon="🤔" title="找不到这个学科" />
      </Screen>
    );
  }

  const total = countPoints(subject);
  const done = subject.chapters.reduce(
    (sum, c) => sum + c.points.filter((p) => state.points[p.id]).length,
    0
  );

  return (
    <Screen>
      <Card style={styles.summary}>
        <View style={styles.summaryHead}>
          <Text style={[styles.summaryTitle, { color: palette.text }]}>
            {subject.name} · 知识大纲
          </Text>
          <Text style={[styles.summaryCount, { color: subject.color }]}>
            {done}/{total}
          </Text>
        </View>
        <ProgressBar value={total > 0 ? done / total : 0} color={subject.color} />
        <Text style={[styles.summaryHint, { color: palette.textSecondary }]}>
          {subject.tagline} · 点击知识点查看详解
        </Text>
      </Card>

      {subject.chapters.map((chapter, ci) => {
        const isOpen = open[chapter.id];
        const chapterDone = chapter.points.filter((p) => state.points[p.id]).length;
        return (
          <Card key={chapter.id} style={styles.chapter}>
            <Pressable
              onPress={() => setOpen((prev) => ({ ...prev, [chapter.id]: !prev[chapter.id] }))}>
              <Row>
                <View style={[styles.chapterNum, { backgroundColor: `${subject.color}1F` }]}>
                  <Text style={[styles.chapterNumText, { color: subject.color }]}>
                    {ci + 1}
                  </Text>
                </View>
                <View style={styles.chapterHead}>
                  <Text style={[styles.chapterTitle, { color: palette.text }]}>
                    {chapter.title}
                  </Text>
                  <Text style={[styles.chapterGoal, { color: palette.textSecondary }]}>
                    {chapter.goal}
                  </Text>
                </View>
                <View style={styles.chapterRight}>
                  <Text style={[styles.chapterCount, { color: palette.textMuted }]}>
                    {chapterDone}/{chapter.points.length}
                  </Text>
                  <Ionicons
                    name={isOpen ? 'chevron-up' : 'chevron-down'}
                    size={17}
                    color={palette.textMuted}
                  />
                </View>
              </Row>
            </Pressable>

            <View style={styles.progressWrap}>
              <ProgressBar
                value={chapterDone / chapter.points.length}
                color={subject.color}
                height={4}
              />
            </View>

            {isOpen
              ? chapter.points.map((point) => {
                  const mastered = !!state.points[point.id];
                  const meta = difficultyMeta[point.difficulty];
                  return (
                    <Pressable
                      key={point.id}
                      onPress={() =>
                        router.push({
                          pathname: '/point/[subjectId]/[pointId]',
                          params: { subjectId: subject.id, pointId: point.id },
                        })
                      }
                      style={[styles.point, { borderTopColor: palette.border }]}>
                      <Pressable
                        hitSlop={8}
                        onPress={() => togglePoint(point.id)}
                        style={[
                          styles.check,
                          {
                            borderColor: mastered ? subject.color : palette.border,
                            backgroundColor: mastered ? subject.color : 'transparent',
                          },
                        ]}>
                        {mastered ? (
                          <Ionicons name="checkmark" size={12} color="#fff" />
                        ) : null}
                      </Pressable>
                      <View style={styles.pointBody}>
                        <Text
                          style={[
                            styles.pointTitle,
                            { color: palette.text },
                            mastered && styles.done,
                          ]}>
                          {point.title}
                        </Text>
                        <Text
                          style={[styles.pointSummary, { color: palette.textSecondary }]}
                          numberOfLines={2}>
                          {point.summary}
                        </Text>
                        <View style={styles.pointChips}>
                          <Chip label={meta.label} tone={meta.tone} />
                          <Chip label={`${point.minutes} 分钟`} />
                        </View>
                      </View>
                      <Ionicons
                        name="chevron-forward"
                        size={16}
                        color={palette.textMuted}
                      />
                    </Pressable>
                  );
                })
              : null}
          </Card>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: { marginTop: 8 },
  summaryHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  summaryTitle: { fontSize: 16, fontWeight: '700' },
  summaryCount: { fontSize: 16, fontWeight: '800' },
  summaryHint: { fontSize: 12, marginTop: 10, lineHeight: 18 },
  chapter: { marginTop: 12 },
  chapterNum: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chapterNumText: { fontSize: 13, fontWeight: '800' },
  chapterHead: { flex: 1 },
  chapterTitle: { fontSize: 15, fontWeight: '700' },
  chapterGoal: { fontSize: 12, lineHeight: 17, marginTop: 2 },
  chapterRight: { alignItems: 'center', gap: 3 },
  chapterCount: { fontSize: 11.5 },
  progressWrap: { marginTop: 10 },
  point: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 12,
    borderTopWidth: 0.5,
  },
  check: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  pointBody: { flex: 1 },
  pointTitle: { fontSize: 14, fontWeight: '600' },
  done: { opacity: 0.55 },
  pointSummary: { fontSize: 12, lineHeight: 18, marginTop: 3 },
  pointChips: { flexDirection: 'row', gap: 6, marginTop: 7 },
});
