import { View, type ViewProps } from 'react-native';

import { useReveal } from '@/hooks/useReveal';

interface RevealProps extends Omit<ViewProps, 'ref'> {
  /** Décalage en millisecondes, pour enchaîner plusieurs éléments. */
  delay?: number;
}

/** Bloc qui apparaît en douceur au défilement (web). */
export function Reveal({ delay = 0, ...viewProps }: RevealProps) {
  const elementRef = useReveal(delay);
  return <View ref={elementRef} {...viewProps} />;
}
