import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { usePalette } from '@/hooks/use-palette';
import { LibraryProvider } from '@/store/library';
import { NotesProvider } from '@/store/notes';
import { ProgressProvider } from '@/store/progress';

export default function RootLayout() {
  const scheme = useColorScheme();
  const palette = usePalette();

  return (
    <SafeAreaProvider>
      <ProgressProvider>
        <NotesProvider>
          <LibraryProvider>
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
                options={{ title: '全量大纲' }}
              />
              <Stack.Screen
                name="subject/[id]/path"
                options={{ title: '学习路径' }}
              />
              <Stack.Screen
                name="unit/[subjectId]/[unitId]"
                options={{ title: '内容', headerShown: false }}
              />
              <Stack.Screen
                name="quiz/[subjectId]"
                options={{ title: '练习', headerShown: false }}
              />
              <Stack.Screen name="search" options={{ title: '搜索' }} />
              <Stack.Screen name="notes" options={{ title: '我的笔记' }} />
              <Stack.Screen name="queue" options={{ title: '学习队列' }} />
              <Stack.Screen name="resources" options={{ title: '资源库' }} />
            </Stack>
          </LibraryProvider>
        </NotesProvider>
      </ProgressProvider>
    </SafeAreaProvider>
  );
}
