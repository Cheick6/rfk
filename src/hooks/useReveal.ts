import { useEffect, useRef } from 'react';
import type { HostInstance } from 'react-native';

import { canAnimate } from '@/lib/motion';

/**
 * Fait apparaître un élément quand il entre à l'écran.
 * Il est visible par défaut : on ne masque que ce qui se trouve encore sous l'écran.
 */
export function useReveal(delay: number) {
  const elementRef = useRef<HostInstance>(null);

  useEffect(() => {
    const element: unknown = elementRef.current;
    if (!canAnimate() || !(element instanceof HTMLElement)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const isPending = element.dataset.reveal === 'pending';

        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
          element.dataset.reveal = 'pending';
          return;
        }
        if (isPending) {
          element.style.transitionDelay = `${delay}ms`;
          element.dataset.reveal = 'shown';
        }
        observer.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, [delay]);

  return elementRef;
}
