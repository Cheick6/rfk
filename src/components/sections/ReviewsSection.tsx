import { Text, View } from 'react-native';

import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Paragraph } from '@/components/ui/Typography';
import { reviews } from '@/content/reviews';

export function ReviewsSection() {
  if (reviews.length === 0) return null;

  return (
    <View role="region" aria-label="Avis clients" className="py-20 lg:py-28">
      <Container className="gap-12">
        <SectionHeader title="Avis de nos clients" tagline="Ils nous font confiance." />
        <View className="flex-col gap-4 lg:flex-row">
          {reviews.map(({ quote, author, city }) => (
            <View role="figure" key={`${author}-${city}`} className="flex-1 gap-5 rounded-xl border border-line bg-card p-7">
              <Paragraph className="text-ink">« {quote} »</Paragraph>
              <Text className="font-sans text-base text-muted">
                <Text className="font-medium text-ink">{author}</Text>, {city}
              </Text>
            </View>
          ))}
        </View>
      </Container>
    </View>
  );
}
