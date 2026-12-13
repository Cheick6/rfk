import { Text, View } from 'react-native';

import { BeforeAfter } from '@/components/ui/BeforeAfter';

export function BathroomComparison() {
  return (
    <View className="gap-3">
      <BeforeAfter
        before={require('@/assets/images/salle-de-bain-avant.jpg')}
        after={require('@/assets/images/salle-de-bain-apres.jpg')}
        beforeAlt="Salle de bain ancienne avec baignoire et carrelage jauni"
        afterAlt="Salle de bain rénovée avec douche à l'italienne et meuble suspendu"
      />
      <Text className="font-sans text-sm leading-6 text-muted">
        Visuel d'illustration. Faites glisser le curseur pour comparer.
      </Text>
    </View>
  );
}
