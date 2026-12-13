import { Text, View } from 'react-native';

import { ButtonLink } from '@/components/ui/Button';
import { CheckList } from '@/components/ui/CheckList';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Heading, Paragraph } from '@/components/ui/Typography';
import { company } from '@/content/company';
import { CONTACT_PATH } from '@/content/navigation';
import type { ContentSection, ServiceContent } from '@/content/types';

interface ServiceArticleProps {
  service: ServiceContent;
}

/** Corps d'une page métier, avec un rappel de contact qui suit la lecture sur grand écran. */
export function ServiceArticle({ service }: ServiceArticleProps) {
  return (
    <Container className="gap-14 py-16 lg:flex-row lg:gap-20 lg:py-24">
      <View role="article" className="gap-14 lg:flex-1 lg:gap-16">
        {service.sections.map((section) => (
          <ArticleSection key={section.title} section={section} />
        ))}
      </View>
      <View role="complementary" aria-label="Contact rapide" className="lg:w-[340px]">
        <View className="gap-5 rounded-xl border border-line bg-card p-6 web:lg:sticky web:lg:top-28">
          <Text className="font-display text-2xl uppercase leading-7 text-ink">Parlons de votre projet</Text>
          <Text className="font-sans text-base leading-7 text-muted">
            Réponse sous 24 h. Visite sur place et devis gratuits, sans engagement.
          </Text>
          <View className="gap-3">
            <ButtonLink href={CONTACT_PATH} label="Demander un devis" />
            <ButtonLink href={company.phone.href} label={company.phone.display} icon="phone" variant="secondary" />
          </View>
        </View>
      </View>
    </Container>
  );
}

function ArticleSection({ section }: { section: ContentSection }) {
  return (
    <Reveal className="max-w-prose gap-5">
      <Heading level={2} size="block">
        {section.title}
      </Heading>
      {section.paragraphs.map((paragraph) => (
        <Paragraph key={paragraph}>{paragraph}</Paragraph>
      ))}
      {section.bullets ? <CheckList items={section.bullets} /> : null}
    </Reveal>
  );
}
