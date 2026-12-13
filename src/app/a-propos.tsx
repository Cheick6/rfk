import { View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { PageHero } from '@/components/sections/PageHero';
import { QuoteSection } from '@/components/sections/QuoteSection';
import { ReasonsSection } from '@/components/sections/ReasonsSection';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/ui/JsonLd';
import { Heading, Paragraph } from '@/components/ui/Typography';
import { buildMetadata } from '@/lib/seo';
import { businessSchema } from '@/lib/structured-data';

const PATH = '/a-propos';

const seo = {
  path: PATH,
  title: 'À propos de RKH Industry, rénovation à Paris',
  description:
    "RKH Industry, entreprise de rénovation tous corps d'état créée en 2026 à Paris 8e. Notre façon de travailler et nos engagements sur vos chantiers.",
};

export function generateMetadata() {
  return buildMetadata(seo);
}

const PARAGRAPH_GROUPS = [
  {
    title: 'Une jeune entreprise parisienne',
    text: "RKH Industry a été créée en 2026 et son siège est situé rue François 1er, dans le 8e arrondissement. Nous intervenons chez les particuliers comme chez les professionnels, à Paris et dans toute l'Île-de-France.",
  },
  {
    title: "Pourquoi tous corps d'état",
    text: "Sur un chantier, beaucoup de retards viennent des passages de relais : l'électricien attend le plâtrier, le peintre attend l'électricien, et le client arbitre. Nous avons choisi de coordonner tous les lots nous-mêmes, pour que cette charge ne repose plus sur vous.",
  },
  {
    title: 'Ce que vous pouvez attendre de nous',
    text: "Une visite avant tout chiffrage, un devis que l'on comprend, et une personne qui décroche quand vous appelez. Si un imprévu survient, nous vous l'expliquons et nous décidons ensemble de la suite.",
  },
] as const;

export default function AboutPage() {
  return (
    <Screen title={seo.title}>
      <JsonLd data={businessSchema()} />
      <PageHero
        title="Une équipe, tous les métiers de votre chantier"
        intro="RKH Industry rénove des logements et des locaux professionnels en Île-de-France, avec une idée simple : vous n'avez pas à coordonner les artisans, c'est notre travail."
        breadcrumb={{ name: 'À propos', path: PATH }}
      />
      <Container className="gap-12 py-16 lg:py-24">
        {PARAGRAPH_GROUPS.map(({ title, text }) => (
          <View key={title} className="gap-4 lg:flex-row lg:gap-16">
            <Heading level={2} size="block" className="lg:flex-1">
              {title}
            </Heading>
            <Paragraph className="lg:w-[55%]">{text}</Paragraph>
          </View>
        ))}
      </Container>
      <View className="border-t border-line bg-card">
        <ReasonsSection />
      </View>
      <QuoteSection title="Parlez-nous de vos travaux" />
    </Screen>
  );
}
