import { useEffect, useRef } from 'react';
import type { HostInstance } from 'react-native';

import { canAnimate } from '@/lib/motion';

/** Positions du haut de l'élément, en part de la hauteur d'écran, au début et à la fin du tracé. */
const START = 0.85;
const END = 0.35;

/** Écrit l'avancement du défilement (0 à 1) dans la variable CSS --progress de l'élément. */
export function useScrollProgress() {
  const elementRef = useRef<HostInstance>(null);

  useEffect(() => {
    const element: unknown = elementRef.current;
    if (!canAnimate() || !(element instanceof HTMLElement)) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const position = element.getBoundingClientRect().top / window.innerHeight;
      const progress = Math.min(1, Math.max(0, (START - position) / (START - END)));
      element.style.setProperty('--progress', progress.toFixed(3));
    };
    const requestUpdate = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    requestUpdate();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  return elementRef;
}
