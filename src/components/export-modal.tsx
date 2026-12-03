import * as Clipboard from 'expo-clipboard';
import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button, Card } from '@/components/ui';
import { usePalette } from '@/hooks/use-palette';
import { fontSize, radius, spacing } from '@/theme';

interface ExportModalProps {
  visible: boolean;
  title: string;
  content: string;
  onClose: () => void;
}

/**
 * 导出弹窗 —— 把 Markdown 摊开给用户看，并支持一键复制。
 *
 * 不写文件、不上传、不联网，复制出去的东西完全由用户自己决定放哪。
 */
export function ExportModal({ visible, title, content, onClose }: ExportModalProps) {
  const palette = usePalette();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await Clipboard.setStringAsync(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleClose = () => {
    setCopied(false);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <View style={styles.root}>
        <Pressable
          style={[styles.backdrop, { backgroundColor: palette.shadow }]}
          onPress={handleClose}
        />
        <View style={styles.sheet}>
          <Card>
            <Text style={[styles.title, { color: palette.text }]}>{title}</Text>
            <Text style={[styles.hint, { color: palette.textMuted }]}>
              共 {content.length} 字符 · 可直接复制到任意笔记工具
            </Text>
            <ScrollView
              style={[
                styles.body,
                { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
              ]}
              contentContainerStyle={styles.bodyInner}>
              <Text style={[styles.code, { color: palette.textSecondary }]} selectable>
                {content}
              </Text>
            </ScrollView>
            <Button
              label={copied ? '已复制 ✓' : '复制全文'}
              onPress={handleCopy}
              style={styles.copyBtn}
            />
            <Button label="关闭" variant="ghost" onPress={handleClose} />
          </Card>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFill, opacity: 0.45 },
  sheet: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: { fontSize: fontSize.title, fontWeight: '700' },
  hint: { fontSize: fontSize.caption, marginTop: 4 },
  body: {
    marginTop: spacing.md,
    borderWidth: 1,
    borderRadius: radius.md,
    maxHeight: 320,
  },
  bodyInner: { padding: spacing.md },
  code: { fontSize: fontSize.small, lineHeight: 20 },
  copyBtn: { marginTop: spacing.md },
});
