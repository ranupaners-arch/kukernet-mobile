import { useState } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, View } from 'react-native';

import { Stack } from 'expo-router';

import { useKukerHubDashboard, useKukerHubSummary, useKukerKeyDashboard } from '@/api/kuker';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Text } from '@/components/ui/text';

const rupiah = (value: number) =>
  `Rp${Math.round(value).toLocaleString('id-ID')}`;
const angka = (value: number) => value.toLocaleString('id-ID');

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View className="bg-card border-border/70 min-w-[46%] flex-1 rounded-3xl border p-4">
      <Text variant="muted" className="text-xs">
        {label}
      </Text>
      <Text className="mt-1 text-2xl font-bold">{value}</Text>
    </View>
  );
}

function Row({ title, subtitle, right }: { title: string; subtitle: string; right?: string }) {
  return (
    <View className="border-border/60 flex-row items-center justify-between gap-3 border-b py-3 last:border-b-0">
      <View className="min-w-0 flex-1">
        <Text className="font-semibold" numberOfLines={1}>
          {title}
        </Text>
        <Text variant="muted" numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
      {right ? <Text className="font-medium">{right}</Text> : null}
    </View>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="bg-card border-border/70 rounded-3xl border p-4">
      <Text className="mb-1 text-base font-bold">{title}</Text>
      {children}
    </View>
  );
}

function BelumTersambung({ pesan }: { pesan: string }) {
  return (
    <Card title="Belum tersambung">
      <Text variant="muted">{pesan}</Text>
    </Card>
  );
}

export default function KukerScreen() {
  const [tab, setTab] = useState<'kukerkey' | 'kukerhub'>('kukerkey');
  const key = useKukerKeyDashboard();
  const hubSummary = useKukerHubSummary();
  const hub = useKukerHubDashboard();
  const loading = tab === 'kukerkey' ? key.isLoading : hub.isLoading || hubSummary.isLoading;
  const refreshing = key.isValidating || hub.isValidating || hubSummary.isValidating;

  const refresh = async () => {
    await Promise.all([key.mutate(), hub.mutate(), hubSummary.mutate()]);
  };

  return (
    <SafeAreaView className="bg-background flex-1" edges={['left', 'right']}>
      <Stack.Screen options={{ title: 'KukerKey & KukerHub', headerShown: true }} />
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-4 px-4 pb-10 pt-4"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}>
        <Text className="text-3xl font-bold">Bisnis Kuker</Text>
        <View className="flex-row gap-2">
          {(
            [
              ['kukerkey', 'KukerKey'],
              ['kukerhub', 'KukerHub'],
            ] as const
          ).map(([value, label]) => (
            <Pressable
              key={value}
              onPress={() => setTab(value)}
              className={`rounded-full px-5 py-3 ${tab === value ? 'bg-primary' : 'bg-card border-border/70 border'}`}>
              <Text className={tab === value ? 'text-primary-foreground font-semibold' : 'font-semibold'}>
                {label}
              </Text>
            </Pressable>
          ))}
        </View>

        {loading ? <ActivityIndicator /> : null}

        {tab === 'kukerkey' && !loading ? (
          key.error || !key.data ? (
            <BelumTersambung pesan="Data KukerKey belum bisa diambil. Pastikan token yang dipakai adalah API key owner KukerNet." />
          ) : !key.data.configured ? (
            <BelumTersambung pesan="Admin API KukerKey belum dikonfigurasi di server KukerNet." />
          ) : (
            <>
              <View className="flex-row flex-wrap gap-3">
                <Stat label="User" value={angka(key.data.users?.length ?? 0)} />
                <Stat label="Request" value={angka(key.data.analytics?.totals.requests ?? 0)} />
                <Stat label="Revenue" value={rupiah(key.data.analytics?.totals.revenueIdr ?? 0)} />
                <Stat label="Model aktif" value={angka(key.data.models?.length ?? 0)} />
              </View>
              <Card title="Pembayaran terakhir">
                {(key.data.payments?.items ?? []).slice(0, 8).map((item) => (
                  <Row
                    key={item.orderId || item.createdAt}
                    title={item.name || item.email || 'Pembayaran'}
                    subtitle={`${item.status} · ${item.createdAt.slice(0, 10)}`}
                    right={rupiah(item.amountIdr)}
                  />
                ))}
                {!key.data.payments?.items.length ? (
                  <Text variant="muted">Belum ada pembayaran tercatat.</Text>
                ) : null}
              </Card>
              <Card title="User terbaru">
                {(key.data.users ?? []).slice(0, 8).map((user) => (
                  <Row
                    key={user.id}
                    title={user.name || user.email}
                    subtitle={user.email}
                    right={rupiah(user.balanceIdr)}
                  />
                ))}
              </Card>
            </>
          )
        ) : null}

        {tab === 'kukerhub' && !loading ? (
          hub.error || !hub.data ? (
            <BelumTersambung pesan="Data KukerHub belum bisa diambil. Pastikan token yang dipakai adalah API key owner KukerNet." />
          ) : (
            <>
              <View className="flex-row flex-wrap gap-3">
                <Stat label="Pelanggan" value={angka(hub.data.stats.customers)} />
                <Stat label="Layanan aktif" value={angka(hub.data.stats.activeServices)} />
                <Stat label="Tagihan belum lunas" value={rupiah(hub.data.stats.unpaidAmount)} />
                <Stat label="Pendapatan bulan ini" value={rupiah(hub.data.stats.revenueThisMonth)} />
              </View>
              <Card title="Status QRIS">
                <Row
                  title={hubSummary.data?.payment.configured ? 'QRIS terkonfigurasi' : 'QRIS belum diisi'}
                  subtitle={`Environment ${hubSummary.data?.payment.environment ?? 'sandbox'}`}
                  right={hubSummary.data?.payment.apiKeyMasked ?? undefined}
                />
              </Card>
              <Card title="Layanan">
                {hub.data.services.slice(0, 8).map((service) => (
                  <Row
                    key={service.id}
                    title={service.label}
                    subtitle={`Jatuh tempo ${service.dueDate}`}
                    right={service.status}
                  />
                ))}
                {!hub.data.services.length ? <Text variant="muted">Belum ada layanan.</Text> : null}
              </Card>
              <Card title="Tagihan">
                {hub.data.invoices.slice(0, 8).map((invoice) => (
                  <Row
                    key={invoice.id}
                    title={rupiah(invoice.amountRupiah)}
                    subtitle={`Jatuh tempo ${invoice.dueDate ?? '-'}`}
                    right={invoice.status}
                  />
                ))}
                {!hub.data.invoices.length ? <Text variant="muted">Belum ada tagihan.</Text> : null}
              </Card>
              <Card title="Pelanggan">
                {hub.data.customers.slice(0, 8).map((customer) => (
                  <Row
                    key={customer.id}
                    title={customer.name}
                    subtitle={customer.email}
                    right={customer.status}
                  />
                ))}
                {!hub.data.customers.length ? (
                  <Text variant="muted">Belum ada pelanggan.</Text>
                ) : null}
              </Card>
            </>
          )
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
