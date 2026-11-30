import { useRouter } from 'expo-router';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { usePalette } from '@/hooks/use-palette';
import { fontSize, radius, spacing, type Palette } from '@/theme';

/* ------------------------------------------------------------------ */
/* 页面容器                                                            */
/* ------------------------------------------------------------------ */

interface ScreenProps {
  children: React.ReactNode;
  /** 是否可滚动，默认 true */
  scroll?: boolean;
  /** 内容区额外的内边距 */
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
  /** 底部额外留白（用于 tab bar） */
  bottomInset?: number;
}

export function Screen({
  children,
  scroll = true,
  padded = true,
  style,
  bottomInset = 8,
}: ScreenProps) {
  const palette = usePalette();
  const insets = useSafeAreaInsets();

  const content = (
    <View
      style={[
        padded && { paddingHorizontal: spacing.lg },
        { paddingBottom: insets.bottom + bottomInset },
        style,
      ]}>
      {children}
    </View>
  );

  if (!scroll) {
    return <View style={[styles.flex, { backgroundColor: palette.bg }]}>{content}</View>;
  }

  return (
    <ScrollView
      style={[styles.flex, { backgroundColor: palette.bg }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled">
      {content}
    </ScrollView>
  );
}

/* ------------------------------------------------------------------ */
/* 卡片                                                                */
/* ------------------------------------------------------------------ */

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  /** 去掉内边距，便于自定义 */
  bare?: boolean;
}

export function Card({ children, onPress, style, bare }: CardProps) {
  const palette = usePalette();

  const base: ViewStyle = {
    backgroundColor: palette.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.border,
    padding: bare ? 0 : spacing.lg,
    shadowColor: palette.shadow,
    shadowOpacity: palette.bg === '#F5F6FA' ? 0.05 : 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  };

  if (!onPress) {
    return <View style={[base, style]}>{children}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [base, pressed && styles.pressed, style]}>
      {children}
    </Pressable>
  );
}

/* ------------------------------------------------------------------ */
/* 区块标题                                                            */
/* ------------------------------------------------------------------ */

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  action?: { label: string; onPress: () => void };
}

export function SectionTitle({ title, subtitle, action }: SectionTitleProps) {
  const palette = usePalette();
  const router = useRouter();

  return (
    <View style={styles.sectionTitle}>
      <View style={styles.flex}>
        <Text style={[styles.sectionTitleText, { color: palette.text }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.sectionSubtitle, { color: palette.textSecondary }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {action ? (
        <Pressable
          onPress={() => {
            if (action.onPress) action.onPress();
            else router.back();
          }}
          hitSlop={8}>
          <Text style={[styles.sectionAction, { color: palette.primary }]}>
            {action.label}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* 进度条                                                              */
/* ------------------------------------------------------------------ */

interface ProgressBarProps {
  /** 0 ~ 1 */
  value: number;
  color?: string;
  height?: number;
  trackColor?: string;
}

export function ProgressBar({
  value,
  color,
  height = 8,
  trackColor,
}: ProgressBarProps) {
  const palette = usePalette();
  const pct = Math.max(0, Math.min(1, value));
  return (
    <View
      style={[
        styles.progressTrack,
        {
          height,
          borderRadius: height / 2,
          backgroundColor: trackColor ?? palette.surfaceAlt,
        },
      ]}>
      <View
        style={{
          width: `${pct * 100}%`,
          height: '100%',
          borderRadius: height / 2,
          backgroundColor: color ?? palette.primary,
        }}
      />
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* 标签                                                                */
/* ------------------------------------------------------------------ */

type Tone = 'primary' | 'success' | 'warn' | 'danger' | 'neutral';

interface ChipProps {
  label: string;
  tone?: Tone;
  /** 自定义主色（优先于 tone） */
  color?: string;
  style?: StyleProp<ViewStyle>;
}

export function Chip({ label, tone = 'neutral', color, style }: ChipProps) {
  const palette = usePalette();
  const toneColor = color ?? palette[tone === 'neutral' ? 'textSecondary' : tone];
  const softBg = color
    ? `${color}1A`
    : tone === 'neutral'
      ? palette.surfaceAlt
      : palette[`${tone}Soft` as 'primarySoft'];

  return (
    <View style={[styles.chip, { backgroundColor: softBg }, style]}>
      <Text style={[styles.chipText, { color: toneColor }]}>{label}</Text>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* 按钮                                                                */
/* ------------------------------------------------------------------ */

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  color?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled,
  color,
  style,
  textStyle,
}: ButtonProps) {
  const palette = usePalette();
  const accent = color ?? palette.primary;

  const bg =
    variant === 'primary'
      ? accent
      : variant === 'secondary'
        ? `${accent}1A`
        : 'transparent';
  const fg = variant === 'primary' ? '#FFFFFF' : accent;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: bg, opacity: disabled ? 0.45 : pressed ? 0.8 : 1 },
        style,
      ]}>
      <Text style={[styles.buttonText, { color: fg }, textStyle]}>{label}</Text>
    </Pressable>
  );
}

/* ------------------------------------------------------------------ */
/* 统计块                                                              */
/* ------------------------------------------------------------------ */

interface StatTileProps {
  value: string | number;
  label: string;
  tone?: Tone;
  hint?: string;
}

export function StatTile({ value, label, tone = 'primary', hint }: StatTileProps) {
  const palette = usePalette();
  const accent = palette[tone === 'neutral' ? 'text' : tone];
  return (
    <View style={styles.statTile}>
      <Text style={[styles.statValue, { color: accent }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: palette.textSecondary }]}>{label}</Text>
      {hint ? (
        <Text style={[styles.statHint, { color: palette.textMuted }]}>{hint}</Text>
      ) : null}
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* 空状态                                                              */
/* ------------------------------------------------------------------ */

export function EmptyState({
  icon = '🗂️',
  title,
  hint,
}: {
  icon?: string;
  title: string;
  hint?: string;
}) {
  const palette = usePalette();
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>{icon}</Text>
      <Text style={[styles.emptyTitle, { color: palette.text }]}>{title}</Text>
      {hint ? (
        <Text style={[styles.emptyHint, { color: palette.textSecondary }]}>{hint}</Text>
      ) : null}
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* 行                                                                  */
/* ------------------------------------------------------------------ */

interface RowProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function Row({ children, onPress, style }: RowProps) {
  const palette = usePalette();
  const base: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  };
  if (!onPress) return <View style={[base, style]}>{children}</View>;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [base, pressed && styles.pressed, style]}>
      {children}
    </Pressable>
  );
}

/* ------------------------------------------------------------------ */
/* 圆形图标                                                            */
/* ------------------------------------------------------------------ */

export function IconCircle({
  emoji,
  color,
  size = 44,
}: {
  emoji: string;
  color: string;
  size?: number;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: `${color}1F`,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{ fontSize: size * 0.48 }}>{emoji}</Text>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* 样式                                                                */
/* ------------------------------------------------------------------ */

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  pressed: { opacity: 0.72 },
  sectionTitle: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  sectionTitleText: { fontSize: fontSize.title, fontWeight: '700' },
  sectionSubtitle: { fontSize: fontSize.small, marginTop: 2 },
  sectionAction: { fontSize: fontSize.small, fontWeight: '600' },
  progressTrack: { width: '100%', overflow: 'hidden' },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  chipText: { fontSize: fontSize.caption, fontWeight: '600' },
  button: {
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { fontSize: fontSize.body, fontWeight: '700' },
  statTile: { flex: 1, minWidth: 88 },
  statValue: { fontSize: fontSize.heading, fontWeight: '800' },
  statLabel: { fontSize: fontSize.caption, marginTop: 2 },
  statHint: { fontSize: fontSize.caption, marginTop: 2 },
  empty: { alignItems: 'center', paddingVertical: spacing.xxxl, gap: spacing.sm },
  emptyIcon: { fontSize: 40 },
  emptyTitle: { fontSize: fontSize.body, fontWeight: '700' },
  emptyHint: { fontSize: fontSize.small, textAlign: 'center', maxWidth: 280 },
});

export type { Palette };
