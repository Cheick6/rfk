import { View } from 'react-native';

import { AppLink } from '@/components/ui/AppLink';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceGrid } from '@/components/ui/ServiceGrid';
import { Heading } from '@/components/ui/Typography';
import { getService } from '@/content/services';
import type { ServiceSlug } from '@/content/types';

const FEATURED: readonly ServiceSlug[] = [
  'renovation-appartement-paris',
  'electricite-paris',
  'plomberie-paris',
  'peinture-paris',
  'nettoyage-fin-chantier-paris',
  'maintenance-batiment-paris',
];

const OTHERS: readonly ServiceSlug[] = [
  'renovation-salle-de-bain-paris',
  'renovation-cuisine-paris',
  'renovation-locaux-professionnels-paris',
  'renovation-bureaux-paris',
];

export function ServicesSection() {
  return (
    <View role="region" aria-label="Nos services" className="py-20 lg:py-28">
      <Container className="gap-12">
        <SectionHeader
          title="Nos services de rénovation et travaux à Paris"
          tagline="Un savoir-faire complet."
          text="Un seul lot à reprendre ou un logement entier à transformer : choisissez la prestation qui correspond à votre projet."
        />
        <ServiceGrid services={FEATURED.map(getService)} />
        <View role="list" className="flex-row flex-wrap border-t border-line">
          {OTHERS.map(getService).map((service) => (
            <Reveal role="listitem" key={service.slug} className="w-full border-b border-line sm:w-1/2">
              <AppLink href={`/${service.slug}`} className="group flex-row items-center gap-4 py-5 sm:pr-8">
                <Icon name={service.icon} size={24} />
                <View className="flex-1">
                  <Heading level={3} size="card" className="transition-colors group-hover:text-glow">
                    {service.name}
                  </Heading>
                </View>
                <Icon name="arrowRight" size={18} />
              </AppLink>
            </Reveal>
          ))}
        </View>
      </Container>
    </View>
  );
}
