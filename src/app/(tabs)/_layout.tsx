import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

import { usePalette } from '@/hooks/use-palette';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const ICONS: Record<string, IconName> = {
  index: 'sparkles-outline',
  library: 'library-outline',
  plan: 'calendar-outline',
  practice: 'checkmark-circle-outline',
  stats: 'stats-chart-outline',
  settings: 'person-outline',
};

export default function TabsLayout() {
  const palette = usePalette();

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: palette.primary,
        tabBarInactiveTintColor: palette.textMuted,
        tabBarStyle: {
          backgroundColor: palette.surface,
          borderTopColor: palette.border,
          borderTopWidth: 0.5,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginBottom: Platform.OS === 'ios' ? 0 : 2,
        },
        tabBarIcon: ({ color, focused }) => (
          <Ionicons
            name={
              ICONS[route.name]
                ? focused
                  ? (ICONS[route.name].replace('-outline', '') as IconName)
                  : ICONS[route.name]
                : 'ellipse-outline'
            }
            size={22}
            color={String(color)}
          />
        ),
      })}>
      <Tabs.Screen name="index" options={{ title: '今日' }} />
      <Tabs.Screen name="library" options={{ title: '库' }} />
      <Tabs.Screen name="plan" options={{ title: '计划' }} />
      <Tabs.Screen name="practice" options={{ title: '练习' }} />
      <Tabs.Screen name="stats" options={{ title: '统计' }} />
      <Tabs.Screen name="settings" options={{ title: '我的' }} />
    </Tabs>
  );
}
