import { memo, useCallback } from 'react';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { useHaptics } from '@/hooks/use-haptics';
import { getServiceCount } from '@/lib/utils';
import type { ProjectAllResponseBody } from '@/types/projects';
import { Link } from 'expo-router';

type Props = {
  project: ProjectAllResponseBody;
};

export const ProjectsCard = memo(function ProjectsCard({ project }: Props) {
  const serviceCount = getServiceCount(project.environments);
  const statuses: string[] = [];
  for (const env of project.environments ?? []) {
    for (const app of env.applications ?? []) statuses.push(app.applicationStatus);
    for (const compose of env.compose ?? [])
      if (compose.composeStatus) statuses.push(compose.composeStatus);
    for (const key of ['postgres', 'redis', 'mysql', 'mongo', 'mariadb'] as const) {
      for (const db of env[key] ?? [])
        if (db.applicationStatus) statuses.push(db.applicationStatus);
    }
  }
  const running = statuses.filter((status) =>
    ['running', 'done'].includes(status.toLowerCase())
  ).length;
  const total = Math.max(statuses.length, serviceCount);
  const percent = total > 0 ? Math.round((running / total) * 100) : 0;
  const envLabel = project.environments?.[0]?.name ?? 'KukerNet';
  const { impact } = useHaptics();
  const handlePressIn = useCallback(() => {
    void impact();
  }, [impact]);

  return (
    <Link
      href={{
        pathname: '/[projectId]',
        params: {
          projectId: project.projectId,
          projectName: project.name,
        },
      }}
      asChild>
      <Pressable
        onPressOut={handlePressIn}
        className="bg-card border-border/70 rounded-3xl border px-5 py-4">
        <View className="flex-row items-start justify-between gap-3">
          <View className="min-w-0 flex-1">
            <Text className="text-lg font-bold" numberOfLines={1}>
              {project.name}
            </Text>
            <Text variant="muted" numberOfLines={1}>
              {envLabel}, {serviceCount} service
            </Text>
          </View>
          <View className="bg-primary/10 rounded-full px-3 py-1">
            <Text className="text-primary text-xs font-semibold">
              {percent === 100 ? 'Sehat' : 'Dicek'}
            </Text>
          </View>
        </View>
        <View className="mt-4 flex-row gap-6">
          <View className="flex-1">
            <Text variant="muted" className="text-xs">
              LAYANAN JALAN
            </Text>
            <Text className="mt-1 text-xl font-bold">
              {running}/{total}
            </Text>
            <View className="bg-muted mt-2 h-1.5 overflow-hidden rounded-full">
              <View className="bg-primary h-full rounded-full" style={{ width: `${percent}%` }} />
            </View>
            <Text variant="muted" className="mt-1 text-xs">
              {percent}% berjalan
            </Text>
          </View>
          <View className="flex-1">
            <Text variant="muted" className="text-xs">
              ENVIRONMENT
            </Text>
            <Text className="mt-1 text-xl font-bold">{project.environments?.length ?? 0}</Text>
            <Text variant="muted" className="mt-2 text-xs">
              {project.description ?? 'Tanpa deskripsi'}
            </Text>
          </View>
        </View>
      </Pressable>
    </Link>
  );
});
