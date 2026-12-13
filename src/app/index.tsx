import { Screen } from '@/components/layout/Screen';
import { HomeHero } from '@/components/sections/HomeHero';
import { MethodSection } from '@/components/sections/MethodSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { QuoteSection } from '@/components/sections/QuoteSection';
import { ReasonsSection } from '@/components/sections/ReasonsSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TradesTicker } from '@/components/sections/TradesTicker';
import { JsonLd } from '@/components/ui/JsonLd';
import { buildMetadata } from '@/lib/seo';
import { businessSchema } from '@/lib/structured-data';

const seo = {
  path: '/',
  title: 'Entreprise de rénovation à Paris | RKH Industry',
  description:
    'RKH Industry réalise vos travaux de rénovation à Paris et en Île-de-France : électricité, plomberie, peinture, finitions et rénovation complète. Devis gratuit.',
};

export function generateMetadata() {
  return buildMetadata(seo);
}

export default function HomePage() {
  return (
    <Screen title={seo.title}>
      <JsonLd data={businessSchema()} />
      <HomeHero />
      <TradesTicker />
      <ServicesSection />
      <MethodSection
        title="Une entreprise tous corps d'état pour gérer votre chantier de A à Z"
        tagline="Simple, de A à Z."
      />
      <ReasonsSection />
      <ProjectsSection />
      <ReviewsSection />
      <QuoteSection title="Demandez un devis pour vos travaux à Paris" tagline="Un projet ? Parlons-en." />
    </Screen>
  );
}
