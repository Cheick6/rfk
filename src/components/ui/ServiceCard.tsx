import { Text, View } from 'react-native';

import type { ServiceContent } from '@/content/types';

import { AppLink } from './AppLink';
import { Icon } from './icons';
import { Heading } from './Typography';

interface ServiceCardProps {
  service: ServiceContent;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <AppLink
      href={`/${service.slug}`}
      className="group h-full gap-5 rounded-xl border border-line bg-card p-6 transition-colors duration-200 hover:border-glow lg:p-7"
    >
      <Icon name={service.icon} size={30} />
      <View className="flex-1 gap-2">
        <Heading level={3} size="card">
          {service.name}
        </Heading>
        <Text className="font-sans text-base leading-7 text-muted">{service.summary}</Text>
      </View>
      <View className="flex-row items-center gap-2 transition-transform duration-200 group-hover:translate-x-1">
        <Text className="font-medium text-base text-glow">Voir la prestation</Text>
        <Icon name="arrowRight" size={18} />
      </View>
    </AppLink>
  );
}
