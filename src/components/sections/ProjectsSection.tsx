import { View } from 'react-native';

import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';

import { BathroomComparison } from './BathroomComparison';

export function ProjectsSection() {
  return (
    <View role="region" aria-label="Réalisations" className="border-t border-line bg-card py-20 lg:py-28">
      <Container className="gap-10 lg:flex-row lg:items-center lg:gap-16">
        <View className="gap-8 lg:flex-1">
          <SectionHeader
            title="Un exemple de rénovation de salle de bain à Paris"
            tagline="Avant. Après."
            text="Une baignoire fatiguée laisse place à une douche de plain-pied, les réseaux sont repris et la pièce retrouve sa lumière. C'est le type de chantier que nous prenons en charge de bout en bout."
          />
          <ButtonLink href="/realisations" label="Voir les étapes" variant="secondary" className="self-start" />
        </View>
        <Reveal className="lg:w-[55%]" delay={120}>
          <BathroomComparison />
        </Reveal>
      </Container>
    </View>
  );
}
