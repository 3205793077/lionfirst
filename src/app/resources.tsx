import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button, Card, Chip, EmptyState, Screen, SectionTitle } from '@/components/ui';
import { usePalette } from '@/hooks/use-palette';
import { useLibrary, type ResourceSource } from '@/store/library';
import { fontSize, radius, spacing } from '@/theme';

const SOURCES: ResourceSource[] = ['官方大纲索引', '原文库', '课程', '工具'];

export default function ResourcesScreen() {
  const palette = usePalette();
  const { resources, addResource, removeResource } = useLibrary();
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [source, setSource] = useState<ResourceSource>('工具');
  const [adding, setAdding] = useState(false);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof resources>();
    for (const r of resources) {
      map.set(r.source, [...(map.get(r.source) ?? []), r]);
    }
    return [...map.entries()];
  }, [resources]);

  const submit = () => {
    if (!title.trim()) return;
    addResource({ title: title.trim(), url: url.trim() || undefined, source });
    setTitle('');
    setUrl('');
    setAdding(false);
  };

  return (
    <Screen>
      <View style={styles.head}>
        <Text style={[styles.title, { color: palette.text }]}>资源库</Text>
        <Text style={[styles.sub, { color: palette.textSecondary }]}>
          外部书、课、工具与官方大纲入口。只存链接与你的备注，不下载正文。
        </Text>
      </View>

      <Card style={styles.addCard}>
        <Text style={[styles.addTitle, { color: palette.text }]}>添加一条</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="标题，如「国家法律法规数据库」"
          placeholderTextColor={palette.textMuted}
          style={[
            styles.input,
            { color: palette.text, backgroundColor: palette.surfaceAlt, borderColor: palette.border },
          ]}
        />
        <TextInput
          value={url}
          onChangeText={setUrl}
          placeholder="链接（可选）"
          placeholderTextColor={palette.textMuted}
          autoCapitalize="none"
          style={[
            styles.input,
            { color: palette.text, backgroundColor: palette.surfaceAlt, borderColor: palette.border },
          ]}
        />
        <View style={styles.sourceRow}>
          {SOURCES.map((s) => (
            <Pressable
              key={s}
              onPress={() => setSource(s)}
              style={[
                styles.sourceChip,
                {
                  backgroundColor: source === s ? palette.primarySoft : palette.surfaceAlt,
                  borderColor: source === s ? palette.primary : palette.border,
                },
              ]}>
              <Text
                style={[
                  styles.sourceText,
                  { color: source === s ? palette.primary : palette.textSecondary },
                ]}>
                {s}
              </Text>
            </Pressable>
          ))}
        </View>
        <Button label="加入资源库" onPress={submit} />
      </Card>

      {resources.length === 0 ? (
        <EmptyState icon="🔗" title="资源库是空的" hint="把常用的大纲入口、教程站点存进来" />
      ) : (
        grouped.map(([src, list]) => (
          <View key={src}>
            <SectionTitle title={src} subtitle={`${list.length} 条`} />
            {list.map((r) => (
              <Card key={r.id} style={styles.resCard}>
                <View style={styles.resHead}>
                  <Pressable
                    style={styles.resMain}
                    onPress={() => {
                      if (r.url) WebBrowser.openBrowserAsync(r.url).catch(() => {});
                    }}>
                    <Text style={[styles.resTitle, { color: palette.text }]}>{r.title}</Text>
                    {r.note ? (
                      <Text style={[styles.resNote, { color: palette.textSecondary }]}>{r.note}</Text>
                    ) : null}
                    {r.url ? (
                      <Text style={[styles.resUrl, { color: palette.primary }]} numberOfLines={1}>
                        {r.url}
                      </Text>
                    ) : null}
                  </Pressable>
                  <Pressable onPress={() => removeResource(r.id)} hitSlop={8}>
                    <Ionicons name="trash-outline" size={16} color={palette.danger} />
                  </Pressable>
                </View>
                {r.tags.length > 0 ? (
                  <View style={styles.tagRow}>
                    {r.tags.map((t) => (
                      <Chip key={t} label={t} />
                    ))}
                  </View>
                ) : null}
              </Card>
            ))}
          </View>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { gap: spacing.xs, marginBottom: spacing.md },
  title: { fontSize: fontSize.heading, fontWeight: '800' },
  sub: { fontSize: fontSize.caption, lineHeight: 18 },
  addCard: { gap: spacing.sm, marginBottom: spacing.lg },
  addTitle: { fontSize: fontSize.title, fontWeight: '700' },
  input: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 40,
    fontSize: fontSize.small,
  },
  sourceRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  sourceChip: { borderWidth: 1, borderRadius: radius.pill, paddingHorizontal: spacing.md, paddingVertical: 4 },
  sourceText: { fontSize: fontSize.caption, fontWeight: '600' },
  resCard: { marginBottom: spacing.sm, gap: spacing.xs },
  resHead: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  resMain: { flex: 1, gap: 2 },
  resTitle: { fontSize: fontSize.small, fontWeight: '700' },
  resNote: { fontSize: fontSize.caption },
  resUrl: { fontSize: fontSize.caption },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
});
