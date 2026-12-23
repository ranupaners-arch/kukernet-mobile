import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useUniwind } from 'uniwind';

import KukerNetLogoDark from '@/assets/logo/kukernet-dark.svg';
import KukerNetLogo from '@/assets/logo/kukernet.svg';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { useHaptics } from '@/hooks/use-haptics';
import { THEME } from '@/lib/theme';
import { LoginAttributionFooter } from './login-attribution-footer';

type LoginFormProps = {
  serverUrl: string;
  pat: string;
  isSubmitting: boolean;
  onChangeServerUrl: (value: string) => void;
  onChangePat: (value: string) => void;
  onSubmit: () => void;
};

export default function LoginForm({
  serverUrl,
  pat,
  isSubmitting,
  onChangeServerUrl,
  onChangePat,
  onSubmit,
}: LoginFormProps) {
  const router = useRouter();
  const { theme } = useUniwind();
  const { selection } = useHaptics();
  const resolvedTheme = theme === 'dark' ? 'dark' : 'light';
  const Logo = resolvedTheme === 'dark' ? KukerNetLogoDark : KukerNetLogo;

  const openPatHelp = () => {
    Keyboard.dismiss();
    void selection();
    requestAnimationFrame(() => {
      router.push('/modals/pat-help');
    });
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.select({ ios: 'padding', android: undefined })}>
      <ScrollView
        contentContainerClassName="flex-grow justify-center p-4"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View className="mx-auto w-full max-w-md gap-6">
          <View className="items-center gap-3">
            <View className="flex-row items-center gap-3">
              <Logo width={40} height={40} />
              <Text variant="h3" className="text-center">
                KukerNet Mobile
              </Text>
            </View>
            <Text variant="muted" className="text-center">
              Masuk dengan URL KukerNet dan API key dari panel
            </Text>
          </View>

          <View className="gap-4">
            <View className="gap-2">
              <Text className="font-medium">URL Server</Text>
              <Input
                className="bg-input h-12 rounded-lg px-3"
                placeholder="https://net.kukerjain.dev"
                value={serverUrl}
                onChangeText={onChangeServerUrl}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="url"
                textContentType="URL"
                returnKeyType="next"
              />
            </View>

            <View className="gap-2">
              <Text className="font-medium">API Key</Text>
              <View className="relative">
                <Input
                  className="bg-input h-12 rounded-lg px-3"
                  placeholder="Tempel API key"
                  value={pat}
                  onChangeText={onChangePat}
                  autoCapitalize="none"
                  autoCorrect={false}
                  secureTextEntry
                  textContentType="password"
                  returnKeyType="done"
                  onSubmitEditing={onSubmit}
                />
              </View>
              <Button variant="link" className="h-11 self-start px-0 py-0" onPress={openPatHelp}>
                <Text>Butuh API key?</Text>
              </Button>
            </View>
          </View>

          <View className="gap-2">
            <Button
              onPress={onSubmit}
              disabled={isSubmitting}
              className="h-12 rounded-lg"
              variant={'default'}>
              {isSubmitting ? (
                <ActivityIndicator size="small" color={THEME[resolvedTheme].primaryForeground} />
              ) : (
                <Text>Masuk</Text>
              )}
            </Button>
            <LoginAttributionFooter />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
