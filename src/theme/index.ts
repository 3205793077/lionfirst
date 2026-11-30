/**
 * 设计系统 —— 全 App 统一的颜色、间距、圆角、字号
 * 浅色 / 深色两套，组件一律通过 useTheme() 取色，不写死颜色。
 */

export interface Palette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  primary: string;
  primarySoft: string;
  success: string;
  successSoft: string;
  warn: string;
  warnSoft: string;
  danger: string;
  dangerSoft: string;
  shadow: string;
}

export const lightPalette: Palette = {
  bg: '#F5F6FA',
  surface: '#FFFFFF',
  surfaceAlt: '#EEF1F7',
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  border: '#E4E8F0',
  primary: '#4F46E5',
  primarySoft: '#EEF2FF',
  success: '#059669',
  successSoft: '#ECFDF5',
  warn: '#D97706',
  warnSoft: '#FFFBEB',
  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  shadow: '#0F172A',
};

export const darkPalette: Palette = {
  bg: '#0B1120',
  surface: '#151C2E',
  surfaceAlt: '#1E2637',
  text: '#F1F5F9',
  textSecondary: '#A9B4C7',
  textMuted: '#6B7A90',
  border: '#2A3345',
  primary: '#818CF8',
  primarySoft: '#232A47',
  success: '#34D399',
  successSoft: '#16302A',
  warn: '#FBBF24',
  warnSoft: '#332913',
  danger: '#F87171',
  dangerSoft: '#351D1D',
  shadow: '#000000',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
} as const;

export const fontSize = {
  caption: 12,
  small: 13,
  body: 15,
  title: 17,
  heading: 20,
  display: 28,
  hero: 34,
} as const;

/** 难度对应的展示色 */
export const difficultyMeta = {
  1: { label: '基础', tone: 'success' as const },
  2: { label: '进阶', tone: 'warn' as const },
  3: { label: '难点', tone: 'danger' as const },
};

export const toneColor = (palette: Palette, tone: 'primary' | 'success' | 'warn' | 'danger') =>
  palette[tone];
