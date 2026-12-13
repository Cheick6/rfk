import { LinearGradient } from 'expo-linear-gradient';
import { Fragment } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Picture } from '@/components/ui/Picture';
import { Heading, Paragraph } from '@/components/ui/Typography';
import { company } from '@/content/company';
import { commitments, hero } from '@/content/home';
import { CONTACT_PATH } from '@/content/navigation';
import { animationDelay } from '@/lib/motion';

/** Dégradé qui garantit la lisibilité du texte sur la photo. */
const OVERLAY_COLORS = ['rgba(6,12,20,0.97)', 'rgba(6,12,20,0.86)', 'rgba(6,12,20,0.35)'] as const;

const WORD_DELAY_MS = 55;
const titleWords = hero.title.split(' ');
const TAGLINE_DELAY_MS = titleWords.length * WORD_DELAY_MS;

export function HomeHero() {
  return (
    <View className="overflow-hidden border-b border-line">
      <View className="motion-drift absolute inset-0">
        <Picture
          source={require('@/assets/images/hero-chantier.jpg')}
          position="right"
          priority
          alt="Ouvriers sur un chantier avec la tour Eiffel en arrière-plan, au crépuscule"
        />
      </View>
      <LinearGradient
        colors={OVERLAY_COLORS}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={StyleSheet.absoluteFill}
      />
      <View className="absolute inset-0 bg-background/60 md:hidden" />

      <Container className="gap-14 pb-8 pt-16 lg:pb-10 lg:pt-24">
        <View className="max-w-4xl gap-7">
          <Heading level={1} size="hero">
            {titleWords.map((word, index) => (
              <Fragment key={word}>
                {index > 0 ? ' ' : null}
                <Text className="motion-rise web:inline-block" style={animationDelay(index * WORD_DELAY_MS)}>
                  {word}
                </Text>
              </Fragment>
            ))}
          </Heading>
          <View className="motion-rise" style={animationDelay(TAGLINE_DELAY_MS)}>
            <Paragraph variant="tagline" className="sm:text-4xl sm:leading-10">
              {hero.tagline}
            </Paragraph>
          </View>
          <View className="motion-rise" style={animationDelay(TAGLINE_DELAY_MS + 100)}>
            <Paragraph variant="lead" className="max-w-xl">
              {hero.intro}
            </Paragraph>
          </View>
          <View
            className="motion-rise flex-col gap-3 sm:flex-row sm:gap-4"
            style={animationDelay(TAGLINE_DELAY_MS + 200)}
          >
            <ButtonLink href={CONTACT_PATH} label="Demander un devis gratuit" />
            <ButtonLink href={company.phone.href} label={company.phone.display} icon="phone" variant="secondary" />
          </View>
        </View>

        <View role="list" className="flex-col gap-5 border-t border-field pt-6 sm:flex-row sm:flex-wrap sm:gap-8">
          {commitments.map(({ value, label }) => (
            <View role="listitem" key={value} className="flex-row items-baseline gap-3 sm:flex-1 sm:basis-[40%] sm:flex-col sm:gap-1 lg:basis-0">
              <Text className="min-w-[84px] font-display text-4xl leading-10 text-glow">{value}</Text>
              <Text className="flex-1 font-sans text-base leading-6 text-ink sm:flex-none">{label}</Text>
            </View>
          ))}
        </View>
      </Container>
    </View>
  );
}
