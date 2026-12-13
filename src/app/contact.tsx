import { View } from 'react-native';

import { QuoteForm } from '@/components/forms/QuoteForm';
import { Screen } from '@/components/layout/Screen';
import { PageHero } from '@/components/sections/PageHero';
import { ContactDetails } from '@/components/ui/ContactDetails';
import { Container } from '@/components/ui/Container';
import { Heading, Paragraph } from '@/components/ui/Typography';
import { serviceAreas } from '@/content/company';
import { buildMetadata } from '@/lib/seo';

const PATH = '/contact';

const seo = {
  path: PATH,
  title: 'Contact et devis gratuit à Paris | RKH Industry',
  description:
    'Décrivez vos travaux à Paris ou en Île-de-France et recevez une réponse sous 24 h. Devis gratuit, visite sur place sans engagement. Téléphone : 06 06 49 31 01.',
};

export function generateMetadata() {
  return buildMetadata(seo);
}

export default function ContactPage() {
  return (
    <Screen title={seo.title}>
      <PageHero
        title="Demandez votre devis gratuit"
        intro="Deux minutes suffisent pour décrire votre projet. Nous vous répondons sous 24 h, puis nous venons voir les lieux avant de chiffrer."
        breadcrumb={{ name: 'Contact', path: PATH }}
      />
      <Container className="gap-12 py-16 lg:flex-row-reverse lg:gap-16 lg:py-24">
        <View className="lg:w-[55%]">
          <QuoteForm />
        </View>
        <View className="gap-10 lg:flex-1">
          <View className="gap-4">
            <Heading level={2} size="block">
              Nous joindre
            </Heading>
            <ContactDetails />
            <Paragraph>Disponibles 7 jours sur 7.</Paragraph>
          </View>
          <View className="gap-4">
            <Heading level={2} size="block">
              Zones d'intervention
            </Heading>
            <Paragraph>
              {`Nous travaillons à Paris et dans toute l'Île-de-France : ${serviceAreas
                .map(({ name, code }) => `${name} (${code})`)
                .join(', ')}.`}
            </Paragraph>
          </View>
        </View>
      </Container>
    </Screen>
  );
}
