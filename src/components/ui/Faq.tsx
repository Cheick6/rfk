import { View } from 'react-native';

import type { FaqItem } from '@/content/types';

import { Reveal } from './Reveal';
import { Heading, Paragraph } from './Typography';

interface FaqProps {
  items: readonly FaqItem[];
}

/** Réponses affichées en clair : lisibles sans clic et présentes dans le HTML. */
export function Faq({ items }: FaqProps) {
  return (
    <View className="border-t border-line">
      {items.map(({ question, answer }) => (
        <Reveal key={question} className="gap-3 border-b border-line py-7 lg:flex-row lg:gap-12">
          <Heading level={3} size="card" className="lg:w-[40%]">
            {question}
          </Heading>
          <Paragraph className="lg:flex-1">{answer}</Paragraph>
        </Reveal>
      ))}
    </View>
  );
}
