import { clearStoredPushNotificationState } from './push-notification-storage';

export type PushTokenRetirementReason =
  | 'logout'
  | 'unauthorized'
  | 'session-change'
  | 'owner-access-lost';

// KukerNet Mobile tidak memakai Firebase pemilik asli. Push notification
// dinonaktifkan sampai project Firebase KukerNet sendiri disiapkan.
export async function initializePushNotificationsForSignedInUser(): Promise<void> {}

export function subscribeToPushTokenRefresh(): () => void {
  return () => {};
}

export async function retirePushNotificationTokenAsync(
  _reason: PushTokenRetirementReason
): Promise<void> {
  clearStoredPushNotificationState();
}

export function subscribeToNotificationResponses(): () => void {
  return () => {};
}

export { clearStoredPushNotificationState };
