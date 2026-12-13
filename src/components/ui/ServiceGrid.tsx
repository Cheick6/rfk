import { View } from 'react-native';

import type { ServiceContent } from '@/content/types';

import { Reveal } from './Reveal';
import { ServiceCard } from './ServiceCard';

const COLUMNS = 3;
const COLUMN_DELAY_MS = 110;

interface ServiceGridProps {
  services: readonly ServiceContent[];
}

export function ServiceGrid({ services }: ServiceGridProps) {
  return (
    <View role="list" className="-m-2 flex-row flex-wrap">
      {services.map((service, index) => (
        <Reveal
          role="listitem"
          key={service.slug}
          delay={(index % COLUMNS) * COLUMN_DELAY_MS}
          className="w-full p-2 sm:w-1/2 lg:w-1/3"
        >
          <ServiceCard service={service} />
        </Reveal>
      ))}
    </View>
  );
}
