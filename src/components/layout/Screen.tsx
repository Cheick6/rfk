import type { PropsWithChildren } from 'react';
import { Platform, ScrollView, View } from 'react-native';

import { useDocumentTitle } from '@/hooks/useDocumentTitle';

import { Footer } from './Footer';

type ScreenProps = PropsWithChildren<{
  /** Titre de l'onglet, identique à celui des métadonnées. */
  title: string;
}>;

/**
 * Contenu d'une page et pied de page.
 * Sur le web, c'est le document qui défile ; sur natif, une ScrollView est nécessaire.
 */
export function Screen({ title, children }: ScreenProps) {
  useDocumentTitle(title);

  const content = (
    <>
      <View role="main" nativeID="contenu" className="flex-grow">
        {children}
      </View>
      <Footer />
    </>
  );

  if (Platform.OS === 'web') return <View className="flex-grow">{content}</View>;
  return (
    <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
      {content}
    </ScrollView>
  );
}
