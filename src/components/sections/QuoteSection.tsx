import { View } from 'react-native';

import { QuoteForm } from '@/components/forms/QuoteForm';
import { ContactDetails } from '@/components/ui/ContactDetails';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { ProjectType } from '@/content/types';

interface QuoteSectionProps {
  title: string;
  tagline?: string;
  projectType?: ProjectType;
}

export function QuoteSection({ title, tagline, projectType }: QuoteSectionProps) {
  return (
    <View role="region" aria-label="Demande de devis" className="border-t border-line py-20 lg:py-28">
      <Container className="gap-10 lg:flex-row lg:gap-16">
        <View className="gap-8 lg:flex-1">
          <SectionHeader
            title={title}
            tagline={tagline}
            text="Expliquez-nous votre besoin. Nous revenons vers vous sous 24 h, et le devis est gratuit."
          />
          <ContactDetails />
        </View>
        <Reveal className="lg:w-[52%]" delay={120}>
          <QuoteForm initialProjectType={projectType} />
        </Reveal>
      </Container>
    </View>
  );
}
