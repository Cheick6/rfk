import { Text, View } from 'react-native';

import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Heading, Paragraph } from '@/components/ui/Typography';
import { method } from '@/content/home';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { cn } from '@/lib/cn';

interface MethodSectionProps {
  title: string;
  tagline?: string;
}

/** Un trait relie chaque étape à la suivante ; la dernière n'en a pas. */
const CONNECTOR_STEPS = ['web:[--step:0]', 'web:[--step:1]', 'web:[--step:2]'];

export function MethodSection({ title, tagline }: MethodSectionProps) {
  const listRef = useScrollProgress();

  return (
    <View role="region" aria-label="Notre méthode" className="border-y border-line bg-card py-20 lg:py-24">
      <Container className="gap-12">
        <SectionHeader title={title} tagline={tagline} />
        <View ref={listRef} role="list" className="flex-col gap-8 sm:flex-row sm:flex-wrap sm:gap-0 sm:gap-y-10">
          {method.map((step, index) => (
            <View role="listitem" key={step.title} className="flex-row gap-5 sm:w-1/2 sm:flex-col sm:pr-8 lg:w-1/4">
              {CONNECTOR_STEPS[index] ? <StepConnector stepClassName={CONNECTOR_STEPS[index]} /> : null}
              <View className="h-11 w-11 items-center justify-center rounded-full border border-glow bg-card">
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

/** Vertical sur mobile, horizontal sur grand écran, absent sur la grille 2 × 2 des tablettes. */
function StepConnector({ stepClassName }: { stepClassName: string }) {
  return (
    <View
      aria-hidden
      className={cn(
        'motion-connector absolute -bottom-8 left-[21px] top-11 w-0.5 bg-glow sm:hidden',
        'lg:bottom-auto lg:left-11 lg:right-0 lg:top-[21px] lg:flex lg:h-0.5 lg:w-auto',
        stepClassName,
      )}
    />
  );
}
