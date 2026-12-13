import { Text, View } from 'react-native';

import { cn } from '@/lib/cn';

import { Icon } from './icons';

interface CheckListProps {
  items: readonly string[];
  className?: string;
}

export function CheckList({ items, className }: CheckListProps) {
  return (
    <View role="list" className={cn('gap-3', className)}>
      {items.map((item) => (
        <View role="listitem" key={item} className="flex-row gap-3">
          <View className="pt-1">
            <Icon name="check" size={18} />
          </View>
          <Text className="flex-1 font-sans text-base leading-7 text-ink">{item}</Text>
        </View>
      ))}
    </View>
  );
}
