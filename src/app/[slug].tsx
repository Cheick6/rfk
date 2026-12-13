import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Screen } from '@/components/layout/Screen';
import { MethodSection } from '@/components/sections/MethodSection';
import { NotFound } from '@/components/sections/NotFound';
import { PageHero } from '@/components/sections/PageHero';
import { QuoteSection } from '@/components/sections/QuoteSection';
import { ServiceArticle } from '@/components/sections/ServiceArticle';
import { CheckList } from '@/components/ui/CheckList';
import { Container } from '@/components/ui/Container';
import { Faq } from '@/components/ui/Faq';
import { JsonLd } from '@/components/ui/JsonLd';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceGrid } from '@/components/ui/ServiceGrid';
import { findService, getService, services } from '@/content/services';
import { buildMetadata } from '@/lib/seo';
import { faqSchema, serviceSchema } from '@/lib/structured-data';

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export function generateMetadata(_request: unknown, params: Record<string, string | string[]>) {
  const service = findService(String(params.slug));
  return service ? buildMetadata({ ...service.seo, path: `/${service.slug}` }) : null;
}

export default function ServicePage() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const service = findService(slug);
  if (!service) return <NotFound />;

  return (
    <Screen key={service.slug} title={service.seo.title}>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema(service.faq)} />
      <PageHero
        title={service.h1}
        intro={service.intro}
        breadcrumb={{ name: service.name, path: `/${service.slug}` }}
      >
        <CheckList items={service.highlights} className="border-t border-line pt-6 sm:flex-row sm:flex-wrap sm:gap-x-10" />
      </PageHero>

      <ServiceArticle service={service} />
      <MethodSection title="Notre méthode" />

      <Container className="gap-10 py-20 lg:py-24">
        <SectionHeader title="Questions fréquentes" />
        <Faq items={service.faq} />
      </Container>

      <View className="border-t border-line bg-card py-20 lg:py-24">
        <Container className="gap-10">
          <SectionHeader title="Prestations liées" />
          <ServiceGrid services={service.related.map(getService)} />
        </Container>
      </View>

      <QuoteSection title="Demander un devis" projectType={service.projectType} />
    </Screen>
  );
}
