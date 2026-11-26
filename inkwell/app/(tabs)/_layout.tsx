import { Tabs, Redirect } from 'expo-router';
import { theme as t } from '../../src/theme';
import { getGenres } from '../../src/discover/prefs';

export default function TabsLayout() {
  if (!getGenres().length) return <Redirect href="/genres" />;
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: t.amber, tabBarInactiveTintColor: t.muted,
      tabBarStyle: { backgroundColor: t.bg, borderTopColor: t.cardHi }, tabBarLabelStyle: { fontFamily: t.font.bold } }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="discover" options={{ title: 'Discover' }} />
      <Tabs.Screen name="library" options={{ title: 'Library' }} />
      <Tabs.Screen name="activity" options={{ title: 'Activity' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}
