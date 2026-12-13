import { View } from 'react-native';

import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Heading, Paragraph } from '@/components/ui/Typography';
import { reasons } from '@/content/home';

export function ReasonsSection() {
  return (
    <View role="region" aria-label="Nos engagements" className="py-20 lg:py-28">
      <Container className="gap-12 lg:flex-row lg:gap-20">
        <SectionHeader
          className="lg:flex-1"
          title="Pourquoi choisir RKH Industry pour vos travaux ?"
          tagline="Jeunes. Rapides. Fiables."
          text="Une équipe nouvelle génération, des méthodes claires et un suivi attentif à chaque étape."
        />
        <View role="list" className="border-t border-line lg:flex-1">
          {reasons.map((reason) => (
            <Reveal role="listitem" key={reason.title} className="gap-1.5 border-b border-line py-6">
              <Heading level={3} size="card">
                {reason.title}
              </Heading>
              <Paragraph>{reason.text}</Paragraph>
            </Reveal>
          ))}
        </View>
      </Container>
    </View>
  );
}
