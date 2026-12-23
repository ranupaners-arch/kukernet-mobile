import { ScrollView, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Text } from '@/components/ui/text';

const PAT_STEPS = [
  'Open your KukerNet dashboard in a browser.',
  'Go to Settings > Profile.',
  'Find API/CLI and generate a token.',
  'Copy the token and return to the app.',
];

function PatStep({
  index,
  isLast,
  children,
}: {
  index: number;
  isLast: boolean;
  children: string;
}) {
  return (
    <View className="flex-row gap-4">
      <View className="items-center">
        <View className="border-border bg-background h-7 w-7 items-center justify-center rounded-full border">
          <Text className="text-muted-foreground text-xs font-semibold">{index}</Text>
        </View>
        {!isLast ? <View className="bg-border/70 mt-2 w-px flex-1" /> : null}
      </View>
      <Text className="flex-1 pt-0.5 pb-6 text-base leading-6">{children}</Text>
    </View>
  );
}

export default function PatHelpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView className="bg-background flex-1" edges={['left', 'right']}>
      <Stack.Screen options={{ title: 'Personal access token', headerShown: true }} />
      <View className="flex-1">
        <ScrollView
          className="flex-1"
          contentInsetAdjustmentBehavior="automatic"
          contentContainerClassName="px-5 pt-6"
          contentContainerStyle={{ paddingBottom: 88 + insets.bottom }}
          scrollIndicatorInsets={{ bottom: 88 + insets.bottom }}
          showsVerticalScrollIndicator={false}>
          <View className="gap-7">
            <Text variant="muted" className="max-w-[320px] text-base leading-6">
              Generate a personal access token in KukerNet, then paste it into the sign-in form.
            </Text>

            <View>
              {PAT_STEPS.map((step, index) => (
                <PatStep key={step} index={index + 1} isLast={index === PAT_STEPS.length - 1}>
                  {step}
                </PatStep>
              ))}
            </View>

            <View className="border-border/70 gap-2 border-t pt-5">
              <Text className="text-sm font-semibold">Access</Text>
              <Text variant="muted" className="text-sm leading-5">
                Admins can create tokens directly. Other users may need an admin to grant access.
                KukerNet access tokens do not expire by default.
              </Text>
            </View>
          </View>
        </ScrollView>

        <View
          className="bg-background border-border/60 shrink-0 border-t px-4 pt-3"
          style={{ paddingBottom: Math.max(insets.bottom, 12) }}>
          <Button className="h-12 rounded-xl" onPress={() => router.back()}>
            <Text>Got it</Text>
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}
