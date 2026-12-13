import { View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { PageHero } from '@/components/sections/PageHero';
import { Container } from '@/components/ui/Container';
import { Heading, Paragraph } from '@/components/ui/Typography';
import { legalSections } from '@/content/legal';
import { buildMetadata } from '@/lib/seo';

const PATH = '/mentions-legales';

const seo = {
  path: PATH,
  title: 'Mentions légales et confidentialité | RKH Industry',
  description:
    'Éditeur, hébergeur, propriété intellectuelle et protection des données personnelles : toutes les informations légales du site de RKH Industry.',
};

export function generateMetadata() {
  return buildMetadata(seo);
}

export default function LegalPage() {
  return (
    <Screen title={seo.title}>
      <PageHero
        title="Mentions légales"
        intro="Les informations sur l'éditeur du site et sur l'usage de vos données."
        breadcrumb={{ name: 'Mentions légales', path: PATH }}
      />
      <Container className="gap-12 py-16 lg:py-24">
        {legalSections.map(({ title, paragraphs }) => (
          <View key={title} className="max-w-prose gap-4">
            <Heading level={2} size="block">
              {title}
            </Heading>
            {paragraphs.map((paragraph) => (
              <Paragraph key={paragraph}>{paragraph}</Paragraph>
            ))}
          </View>
        ))}
      </Container>
    </Screen>
  );
}
