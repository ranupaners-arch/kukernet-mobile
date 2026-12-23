import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerBackButtonDisplayMode: 'minimal',
        headerTransparent: Platform.OS === 'ios',
        headerShadowVisible: true,
      }}>
      <Stack.Screen name="index" options={{ title: 'Aktivitas' }} />
    </Stack>
  );
}
