import { Text, View } from 'react-native';

import { AppLink } from '@/components/ui/AppLink';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/icons';
import { getService, serviceGroups } from '@/content/services';

interface ServicesMenuProps {
  onNavigate: () => void;
}

/** Panneau des prestations ouvert depuis l'en-tête, sur grand écran. */
export function ServicesMenu({ onNavigate }: ServicesMenuProps) {
  return (
    <View
      nativeID="menu-prestations"
      className="motion-menu hidden web:absolute web:left-0 web:right-0 web:top-full border-b border-line bg-card py-8 lg:flex"
    >
      <Container className="flex-row gap-8">
        {serviceGroups.map((group) => (
          <View key={group.title} className="flex-1 gap-2">
            <Text className="px-3 pb-1 font-medium text-sm text-muted">{group.title}</Text>
            {group.slugs.map(getService).map((service) => (
              <AppLink
                key={service.slug}
                href={`/${service.slug}`}
                onPress={onNavigate}
                className="flex-row gap-3 rounded-lg p-3 transition-colors hover:bg-raised"
              >
                <Icon name={service.icon} />
                <View className="flex-1 gap-0.5">
                  <Text className="font-medium text-base leading-5 text-ink">{service.name}</Text>
                  <Text className="font-sans text-sm leading-5 text-muted">{service.summary}</Text>
                </View>
              </AppLink>
            ))}
          </View>
        ))}
      </Container>
    </View>
  );
}
