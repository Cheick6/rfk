import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Icon } from '@/components/ui/icons';
import { tickerItems } from '@/content/home';
import { colors } from '@/theme/tokens';

/** Nombre pair : l'animation décale de la moitié. Quatre copies couvrent les très grands écrans. */
const TICKER_COPIES = [0, 1, 2, 3];

/** Bandeau décoratif des métiers. Le bouton permet de l'arrêter (WCAG 2.2.2). */
export function TradesTicker() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <View className="flex-row items-center overflow-hidden border-b border-line bg-card">
      <View aria-hidden className="flex-1 overflow-hidden py-5">
        <View
          className="motion-marquee flex-row self-start"
          {...{ dataSet: { paused: String(isPaused) } }}
        >
          {TICKER_COPIES.map((copy) => (
            <TickerItems key={copy} />
          ))}
        </View>
      </View>
      <Pressable
        role="button"
        aria-label={isPaused ? 'Relancer le bandeau' : 'Mettre le bandeau en pause'}
        onPress={() => setIsPaused((current) => !current)}
        className="motion-control h-12 w-12 items-center justify-center border-l border-line"
      >
        <Icon name={isPaused ? 'play' : 'pause'} size={16} color={colors.muted} />
      </Pressable>
    </View>
  );
}

function TickerItems() {
  return (
    <View className="flex-row">
      {tickerItems.map((item) => (
        <View key={item} className="flex-row items-center gap-8 pr-8">
          <Text numberOfLines={1} className="font-display text-xl uppercase leading-6 text-ink">
            {item}
          </Text>
          <View className="h-1.5 w-1.5 rounded-full bg-glow" />
        </View>
      ))}
    </View>
  );
}
