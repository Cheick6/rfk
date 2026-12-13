import { Text, View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { BathroomComparison } from '@/components/sections/BathroomComparison';
import { PageHero } from '@/components/sections/PageHero';
import { QuoteSection } from '@/components/sections/QuoteSection';
import { CheckList } from '@/components/ui/CheckList';
import { Container } from '@/components/ui/Container';
import { Picture } from '@/components/ui/Picture';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceGrid } from '@/components/ui/ServiceGrid';
import { Heading, Paragraph } from '@/components/ui/Typography';
import { getService } from '@/content/services';
import type { ServiceSlug } from '@/content/types';
import { buildMetadata } from '@/lib/seo';

const PATH = '/realisations';

const PROJECT_SERVICES: readonly ServiceSlug[] = [
  'renovation-salle-de-bain-paris',
  'renovation-appartement-paris',
  'renovation-cuisine-paris',
];

const BATHROOM_STEPS = [
  'Dépose de la baignoire, des sanitaires et du carrelage',
  "Reprise des arrivées d'eau, des évacuations et de l'électricité",
  'Étanchéité, puis pose du carrelage au sol et aux murs',
  'Douche de plain-pied, meuble suspendu et éclairage intégré',
];

const seo = {
  path: PATH,
  title: 'Rénovation avant et après à Paris | RKH Industry',
  description:
    "Les étapes d'une rénovation de salle de bain, de la dépose à la douche de plain-pied, illustrées par un avant et après. À Paris et en Île-de-France.",
};

export function generateMetadata() {
  return buildMetadata(seo);
}

export default function ProjectsPage() {
  return (
    <Screen title={seo.title}>
      <PageHero
        title="Rénover à Paris et en Île-de-France : avant et après"
        intro="Ce qui change entre le premier rendez-vous et la remise des clés, et les étapes qui rendent cette transformation possible."
        breadcrumb={{ name: 'Réalisations', path: PATH }}
      />
      <Container className="gap-3 pt-16 lg:pt-24">
        <View className="aspect-video overflow-hidden rounded-xl border border-line">
          <Picture
            source={require('@/assets/images/piece-avant-apres.jpg')}
            priority
            alt="Pièce d'un appartement parisien : murs bruts et sol protégé à gauche, moulures, parquet et cuisine rénovés à droite"
          />
        </View>
        <Text className="font-sans text-sm leading-6 text-muted">
          Visuel d'illustration : la même pièce, pendant et après les travaux.
        </Text>
      </Container>
      <Container className="gap-10 py-16 lg:flex-row lg:items-center lg:gap-16 lg:py-24">
        <View className="lg:w-[58%]">
          <BathroomComparison />
        </View>
        <View className="gap-5 lg:flex-1">
          <Heading level={2} size="block">
            Rénover une salle de bain ancienne
          </Heading>
          <Paragraph>
            Dans un immeuble parisien, la salle de bain cumule souvent des réseaux vieillissants, un manque de
            rangement et une baignoire qui occupe la moitié de la pièce. Voici comment se déroule sa transformation.
          </Paragraph>
          <CheckList items={BATHROOM_STEPS} />
        </View>
      </Container>
      <View className="border-t border-line bg-card py-20 lg:py-24">
        <Container className="gap-10">
          <SectionHeader title="Les projets que nous prenons en charge" />
          <ServiceGrid services={PROJECT_SERVICES.map(getService)} />
        </Container>
      </View>
      <QuoteSection title="Un projet similaire ?" />
    </Screen>
  );
}
