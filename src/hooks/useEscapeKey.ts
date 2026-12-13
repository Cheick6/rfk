import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';

/** Ferme un panneau avec la touche Échap (web uniquement). */
export function useEscapeKey(onEscape: () => void, isActive: boolean): void {
  const callbackRef = useRef(onEscape);

  useEffect(() => {
    callbackRef.current = onEscape;
  });

  useEffect(() => {
    if (Platform.OS !== 'web' || !isActive) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') callbackRef.current();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isActive]);
}
