import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { BellRingIcon } from 'lucide-react-native';
import { toast } from 'sonner-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { registerPushNotifications, sendTestPush } from '@/lib/push-notifications';

import { SettingsSectionLabel } from './settings-section-label';

export function PushSection() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('Belum diaktifkan di perangkat ini');

  const enable = async () => {
    setBusy(true);
    const result = await registerPushNotifications();
    setBusy(false);
    if (result.status === 'registered') {
      setStatus('Aktif, perangkat terdaftar');
      toast.success('Push notification aktif.');
    } else if (result.status === 'missing-project-id') {
      setStatus('Menunggu EAS project ID KukerNet');
      toast.error('EAS project ID belum diisi.');
    } else if (result.status === 'permission-denied') {
      setStatus('Izin notifikasi ditolak');
      toast.error('Izin notifikasi ditolak.');
    } else if (result.status === 'unsupported-device') {
      setStatus('Hanya jalan di perangkat asli');
    } else {
      setStatus(result.message);
      toast.error(result.message);
    }
  };

  const test = async () => {
    setBusy(true);
    try {
      const result = await sendTestPush();
      toast.success(
        result.sent > 0 ? 'Push tes terkirim.' : 'Belum ada perangkat terdaftar.'
      );
    } catch {
      toast.error('Push tes gagal dikirim.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View className="gap-2">
      <SettingsSectionLabel label="Push Notification" />
      <View className="bg-card border-border/80 gap-3 rounded-lg border px-4 py-3">
        <View className="flex-row items-center gap-3">
          <Icon as={BellRingIcon} className="size-5" />
          <View className="flex-1">
            <Text className="font-semibold">Deployment dan pembayaran</Text>
            <Text variant="muted">{status}</Text>
          </View>
        </View>
        <View className="flex-row gap-2">
          <Pressable
            disabled={busy}
            onPress={enable}
            className="bg-primary flex-1 items-center rounded-full px-4 py-3">
            <Text className="text-primary-foreground font-semibold">Aktifkan</Text>
          </Pressable>
          <Pressable
            disabled={busy}
            onPress={test}
            className="border-border/80 flex-1 items-center rounded-full border px-4 py-3">
            <Text className="font-semibold">Kirim tes</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
