import { Text, View } from 'react-native';

import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Heading, Paragraph } from '@/components/ui/Typography';
import { method } from '@/content/home';

interface MethodSectionProps {
  title: string;
  tagline?: string;
}

export function MethodSection({ title, tagline }: MethodSectionProps) {
  return (
    <View role="region" aria-label="Notre méthode" className="border-y border-line bg-card py-20 lg:py-24">
      <Container className="gap-12">
        <SectionHeader title={title} tagline={tagline} />
        <View role="list" className="flex-col gap-8 sm:flex-row sm:flex-wrap sm:gap-0 sm:gap-y-10">
          {method.map((step, index) => (
            <View role="listitem" key={step.title} className="flex-row gap-5 sm:w-1/2 sm:flex-col sm:pr-8 lg:w-1/4">
              <View className="h-11 w-11 items-center justify-center rounded-full border border-glow">
                <Text className="font-display text-xl text-glow">{index + 1}</Text>
              </View>
              <View className="flex-1 gap-2 sm:flex-none">
                <Heading level={3} size="card">
                  {step.title}
                </Heading>
                <Paragraph>{step.text}</Paragraph>
              </View>
            </View>
          ))}
        </View>
      </Container>
    </View>
  );
}
