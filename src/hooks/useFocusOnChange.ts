import { useEffect, useRef } from 'react';
import type { HostInstance } from 'react-native';

/** Déplace le focus vers l'élément lié quand la valeur change, jamais au premier affichage. */
export function useFocusOnChange(value: unknown) {
  const elementRef = useRef<HostInstance>(null);
  const previousValue = useRef(value);

  useEffect(() => {
    if (previousValue.current === value) return;
    previousValue.current = value;
    elementRef.current?.focus();
  }, [value]);

  return elementRef;
}
