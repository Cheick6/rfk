import { Text, View } from 'react-native';

import { breadcrumbSchema, type Breadcrumb } from '@/lib/structured-data';

import { AppLink } from './AppLink';
import { JsonLd } from './JsonLd';

interface BreadcrumbsProps {
  current: Breadcrumb;
}

const HOME: Breadcrumb = { name: 'Accueil', path: '/' };

export function Breadcrumbs({ current }: BreadcrumbsProps) {
  return (
    <View role="navigation" aria-label="Fil d'Ariane" className="flex-row flex-wrap items-center gap-2">
      <JsonLd data={breadcrumbSchema([HOME, current])} />
      <AppLink href={HOME.path}>
        <Text className="font-sans text-sm leading-6 text-muted underline hover:text-ink">{HOME.name}</Text>
      </AppLink>
      <Text aria-hidden className="font-sans text-sm text-muted">
        /
      </Text>
      <Text aria-current="page" className="font-sans text-sm leading-6 text-ink">
        {current.name}
      </Text>
    </View>
  );
}
