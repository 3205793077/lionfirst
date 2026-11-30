import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { usePalette } from '@/hooks/use-palette';
import { ProgressProvider } from '@/store/progress';

export default function RootLayout() {
  const scheme = useColorScheme();
  const palette = usePalette();

  return (
    <SafeAreaProvider>
      <ProgressProvider>
        <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: palette.bg },
            headerTitleStyle: { fontWeight: '700' },
            headerTintColor: palette.text,
            headerShadowVisible: false,
            contentStyle: { backgroundColor: palette.bg },
          }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="subject/[id]"
            options={{ title: '学科详情', headerShown: false }}
          />
          <Stack.Screen
            name="subject/[id]/outline"
            options={{ title: '知识大纲' }}
          />
          <Stack.Screen
            name="subject/[id]/path"
            options={{ title: '学习路径' }}
          />
          <Stack.Screen
            name="point/[subjectId]/[pointId]"
            options={{ title: '知识点', headerShown: false }}
          />
          <Stack.Screen
            name="quiz/[subjectId]"
            options={{ title: '练习', headerShown: false }}
          />
        </Stack>
      </ProgressProvider>
    </SafeAreaProvider>
  );
}
