import { Text, View } from 'react-native';

import { AppLink } from '@/components/ui/AppLink';
import { Picture } from '@/components/ui/Picture';
import { company } from '@/content/company';

interface LogoProps {
  onPress?: () => void;
}

export function Logo({ onPress }: LogoProps) {
  return (
    <AppLink
      href="/"
      onPress={onPress}
      aria-label={`${company.name}, accueil`}
      className="flex-row items-center gap-3"
    >
      <View className="h-12 w-12 items-center justify-center rounded-md border border-line bg-card">
        <View className="h-7 w-10">
          <Picture source={require('@/assets/images/logo-rkh.png')} alt="" fit="contain" priority />
        </View>
      </View>
      <View>
        <Text className="font-display text-xl uppercase leading-6 text-ink">{company.name}</Text>
        <Text className="font-sans text-xs leading-4 text-muted">{company.tagline}</Text>
      </View>
    </AppLink>
  );
}
