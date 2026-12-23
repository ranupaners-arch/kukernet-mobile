import { Platform } from 'react-native';

import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';

import { postRequest } from './http';
import { clearStoredPushNotificationState } from './push-notification-storage';

export type PushTokenRetirementReason =
  | 'logout'
  | 'unauthorized'
  | 'session-change'
  | 'owner-access-lost';

export type PushSetupResult =
  | { status: 'registered' }
  | { status: 'permission-denied' }
  | { status: 'missing-project-id' }
  | { status: 'unsupported-device' }
  | { status: 'error'; message: string };

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function getProjectId(): string | null {
  const extra = Constants.expoConfig?.extra as
    | { eas?: { projectId?: string } }
    | undefined;
  return extra?.eas?.projectId ?? Constants.easConfig?.projectId ?? null;
}

async function trpcMutation<T>(path: string, input: object): Promise<T> {
  const response = await postRequest<Array<{ result?: { data?: { json?: T } } }>>(
    `trpc/${path}?batch=1`,
    { '0': { json: input } }
  );
  const data = response?.[0]?.result?.data?.json;
  if (data === undefined) throw new Error('Respons KukerNet tidak dikenal.');
  return data;
}

export async function registerPushNotifications(): Promise<PushSetupResult> {
  try {
    if (!Device.isDevice) return { status: 'unsupported-device' };
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'KukerNet',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
      });
    }
    const existing = await Notifications.getPermissionsAsync();
    const permission =
      existing.status === 'granted'
        ? existing
        : await Notifications.requestPermissionsAsync();
    if (permission.status !== 'granted') return { status: 'permission-denied' };

    const projectId = getProjectId();
    if (!projectId) return { status: 'missing-project-id' };

    const token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
    await trpcMutation('mobilePush.register', {
      token,
      platform: Platform.OS === 'ios' ? 'ios' : 'android',
      deviceName: Device.deviceName ?? undefined,
    });
    return { status: 'registered' };
  } catch (error) {
    return {
      status: 'error',
      message: error instanceof Error ? error.message : 'Push belum bisa didaftarkan.',
    };
  }
}

export async function initializePushNotificationsForSignedInUser(): Promise<void> {
  await registerPushNotifications();
}

export async function sendTestPush(): Promise<{ sent: number; removed: number }> {
  return trpcMutation('mobilePush.test', {});
}

export function subscribeToPushTokenRefresh(): () => void {
  const subscription = Notifications.addPushTokenListener(() => {
    void registerPushNotifications();
  });
  return () => subscription.remove();
}

export async function retirePushNotificationTokenAsync(
  _reason: PushTokenRetirementReason
): Promise<void> {
  clearStoredPushNotificationState();
}

export function subscribeToNotificationResponses(): () => void {
  const subscription = Notifications.addNotificationResponseReceivedListener((response) => {
    const type = response.notification.request.content.data?.type;
    if (type === 'kukerhub-paid') {
      router.push('/(app)/kuker');
    } else {
      router.push('/(app)/(tabs)/(activity)');
    }
  });
  return () => subscription.remove();
}

export { clearStoredPushNotificationState };
