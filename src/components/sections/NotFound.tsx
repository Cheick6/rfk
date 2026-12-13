import { View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading, Paragraph } from '@/components/ui/Typography';
import { CONTACT_PATH } from '@/content/navigation';

export function NotFound() {
  return (
    <Screen title="Page introuvable | RKH Industry">
      <Container className="gap-6 py-28">
        <Heading level={1} size="page">
          Cette page n'existe pas
        </Heading>
        <Paragraph variant="lead" className="max-w-xl">
          L'adresse a peut-être changé. Repartez de l'accueil ou écrivez-nous.
        </Paragraph>
        <View className="flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" label="Retour à l'accueil" />
          <ButtonLink href={CONTACT_PATH} label="Nous contacter" variant="secondary" />
        </View>
      </Container>
    </Screen>
  );
}
