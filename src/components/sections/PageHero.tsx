import type { PropsWithChildren } from 'react';
import { View } from 'react-native';

import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { Heading, Paragraph } from '@/components/ui/Typography';
import type { Breadcrumb } from '@/lib/structured-data';

type PageHeroProps = PropsWithChildren<{
  title: string;
  intro: string;
  breadcrumb: Breadcrumb;
}>;

/** En-tête des pages intérieures : fil d'Ariane, H1, chapô et actions éventuelles. */
export function PageHero({ title, intro, breadcrumb, children }: PageHeroProps) {
  return (
    <View className="border-b border-line bg-card pb-14 pt-8 lg:pb-20">
      <Container className="gap-10 lg:gap-14">
        <Breadcrumbs current={breadcrumb} />
        <View className="max-w-4xl gap-6">
          <Heading level={1} size="page">
            {title}
          </Heading>
          <Paragraph variant="lead" className="max-w-prose">
            {intro}
          </Paragraph>
        </View>
        {children}
      </Container>
    </View>
  );
}
