import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { ChevronDownIcon, SearchIcon, SlidersHorizontalIcon } from 'lucide-react-native';

type Props = {
  query: string;
  onChangeQuery: (value: string) => void;
  sortOrder: 'newest' | 'oldest';
  onToggleSort: () => void;
  chip: 'semua' | 'perlu-dicek' | 'segera-berakhir';
  onChangeChip: (value: 'semua' | 'perlu-dicek' | 'segera-berakhir') => void;
  counts: { semua: number; perluDicek: number; segeraBerakhir: number };
};

export function ProjectsFilters({ query, onChangeQuery, chip, onChangeChip, counts }: Props) {
  const chips = [
    ['semua', 'Semua', counts.semua],
    ['perlu-dicek', 'Perlu dicek', counts.perluDicek],
    ['segera-berakhir', 'Segera berakhir', counts.segeraBerakhir],
  ] as const;
  return (
    <View className="gap-3">
    <View className="mt-0 flex-row items-center gap-2">
      <View className="bg-card border-border/70 flex-1 flex-row items-center gap-2 rounded-full border px-4">
        <Icon as={SearchIcon} className="text-muted-foreground size-4" />
        <Input
          className="h-11 flex-1 rounded-none border-0 bg-transparent px-0 py-0 shadow-none shadow-transparent dark:bg-transparent"
          placeholder="Cari project, paket, atau server"
          value={query}
          onChangeText={onChangeQuery}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
      {/* <Pressable
        onPress={onToggleSort}
        className="bg-card border-border/70 flex-row items-center gap-2 rounded-xl border px-3 py-3">
        <Icon as={SlidersHorizontalIcon} className="text-muted-foreground size-4" />
        <Text className="text-sm">
          {sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}
        </Text>
        <Icon as={ChevronDownIcon} className="text-muted-foreground size-4" />
      </Pressable> */}
    </View>
    <View className="flex-row flex-wrap gap-2">
      {chips.map(([value, label, count]) => (
        <Pressable
          key={value}
          onPress={() => onChangeChip(value)}
          className={`rounded-full px-4 py-3 ${chip === value ? 'bg-primary' : 'bg-card border-border/70 border'}`}>
          <Text className={chip === value ? 'text-primary-foreground font-semibold' : 'font-semibold'}>
            {label}  {count}
          </Text>
        </Pressable>
      ))}
    </View>
    </View>
  );
}
