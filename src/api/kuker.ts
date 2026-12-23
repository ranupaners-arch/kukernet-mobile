import useSWR from 'swr';

import { getRequest } from '@/lib/http';
import { useActiveOrganizationSWRKey } from '@/lib/organization-swr-key';

export type KukerKeyDashboard = {
  configured: boolean;
  connections: {
    adminApiConfigured: boolean;
    adapterConfigured: boolean;
    axonhubConfigured: boolean;
    sumopodQrisConfigured: boolean;
  };
  analytics: {
    totals: {
      requests: number;
      errors: number;
      promptTokens: number;
      completionTokens: number;
      revenueIdr: number;
      upstreamCostIdr: number;
    };
    series: Array<{ bucket: string; requests: number; revenueIdr: number }>;
  } | null;
  users: Array<{
    id: string;
    name: string;
    email: string;
    balanceIdr: number;
    createdAt: string;
  }> | null;
  models: Array<{ slug: string; name: string; isFree: boolean; uncensored: boolean }> | null;
  payments: {
    total: number;
    items: Array<{
      orderId: string;
      name: string;
      email: string;
      amountIdr: number;
      status: string;
      createdAt: string;
    }>;
  } | null;
  errors: Record<string, string>;
};

export type KukerHubSummary = {
  sumopodQrisConfigured: boolean;
  payment: {
    environment: string;
    configured: boolean;
    webhookSecretConfigured: boolean;
    apiKeyMasked: string | null;
  };
};

export type KukerHubDashboard = {
  customers: Array<{ id: string; name: string; email: string; status: string }>;
  services: Array<{ id: string; label: string; status: string; dueDate: string }>;
  invoices: Array<{
    id: string;
    amountRupiah: number;
    status: string;
    dueDate?: string | null;
    createdAt: string;
  }>;
  stats: {
    customers: number;
    activeServices: number;
    unpaidInvoices: number;
    unpaidAmount: number;
    revenueThisMonth: number;
    openTickets: number;
  };
};

type TrpcBatch<T> = Array<{ result?: { data?: { json?: T } }; error?: unknown }>;

async function trpcQuery<T>(path: string): Promise<T> {
  const input = encodeURIComponent(JSON.stringify({ '0': { json: null } }));
  const response = await getRequest<TrpcBatch<T>>(`trpc/${path}?batch=1&input=${input}`);
  const first = Array.isArray(response) ? response[0] : undefined;
  const data = first?.result?.data?.json;
  if (data === undefined) {
    throw new Error('Respons KukerNet tidak dikenal.');
  }
  return data;
}

export function useKukerKeyDashboard() {
  const key = useActiveOrganizationSWRKey(['kukerkey.dashboard']);
  return useSWR<KukerKeyDashboard>(key, () => trpcQuery('kukerkey.dashboard'));
}

export function useKukerHubSummary() {
  const key = useActiveOrganizationSWRKey(['kukerhub.summary']);
  return useSWR<KukerHubSummary>(key, () => trpcQuery('kukerhub.summary'));
}

export function useKukerHubDashboard() {
  const key = useActiveOrganizationSWRKey(['kukerhub.dashboard']);
  return useSWR<KukerHubDashboard>(key, () => trpcQuery('kukerhub.dashboard'));
}
