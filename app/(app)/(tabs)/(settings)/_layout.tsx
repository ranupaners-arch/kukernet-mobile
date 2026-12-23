import { Stack } from 'expo-router';

export default function SettingsLayout() {
  return (
    <Stack
      screenOptions={{
        headerBackButtonDisplayMode: 'minimal',
        headerTitle: 'Kelola',
      }}>
      <Stack.Screen name="settings" options={{ title: 'Kelola' }} />
    </Stack>
  );
}
