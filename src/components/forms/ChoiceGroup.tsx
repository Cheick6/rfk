import { Pressable, Text, View } from 'react-native';

import { cn } from '@/lib/cn';

interface ChoiceGroupProps<Value extends string> {
  label: string;
  options: readonly Value[];
  value: Value | null;
  error?: string;
  onChange: (value: Value) => void;
}

export function ChoiceGroup<Value extends string>({
  label,
  options,
  value,
  error,
  onChange,
}: ChoiceGroupProps<Value>) {
  return (
    <View role="group" aria-label={label} className="gap-2.5">
      <Text className="font-medium text-base text-ink">{label}</Text>
      <View className="flex-row flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = option === value;
          return (
            <Pressable
              key={option}
              role="button"
              aria-pressed={isSelected}
              onPress={() => onChange(option)}
              className={cn(
                'min-h-[44px] justify-center rounded-lg border px-4 transition-colors',
                isSelected ? 'border-glow bg-primary' : 'border-field bg-background hover:border-glow',
              )}
            >
              <Text className="font-medium text-base text-ink">{option}</Text>
            </Pressable>
          );
        })}
      </View>
      {error ? (
        <Text role="alert" className="font-sans text-sm text-danger">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
