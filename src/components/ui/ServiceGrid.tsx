import { View } from 'react-native';

import type { ServiceContent } from '@/content/types';

import { ServiceCard } from './ServiceCard';

interface ServiceGridProps {
  services: readonly ServiceContent[];
}

export function ServiceGrid({ services }: ServiceGridProps) {
  return (
    <View role="list" className="-m-2 flex-row flex-wrap">
      {services.map((service) => (
        <View role="listitem" key={service.slug} className="w-full p-2 sm:w-1/2 lg:w-1/3">
          <ServiceCard service={service} />
        </View>
      ))}
    </View>
  );
}
