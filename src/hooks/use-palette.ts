import { useColorScheme } from '@/hooks/use-color-scheme';

import { darkPalette, lightPalette, type Palette } from '@/theme';

/** 返回当前配色（浅色/深色自动切换） */
export function usePalette(): Palette {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkPalette : lightPalette;
}
