import { Platform, type ViewStyle } from 'react-native';

/** Vrai si l'on peut animer : navigateur, sans préférence pour des animations réduites. */
export function canAnimate(): boolean {
  return Platform.OS === 'web' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Retarde une animation CSS. React Native ne connaît pas cette propriété, réservée au web. */
export function animationDelay(milliseconds: number): ViewStyle | undefined {
  if (Platform.OS !== 'web') return undefined;
  return { animationDelay: `${milliseconds}ms` } as ViewStyle;
}
