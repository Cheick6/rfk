import { useEffect, useRef } from 'react';
import type { HostInstance } from 'react-native';

import { canAnimate } from '@/lib/motion';

const DURATION_MS = 2600;
const AMPLITUDE = 28;
const VISIBLE_RATIO = 0.6;

const easeInOut = (value: number) => (1 - Math.cos(Math.PI * value)) / 2;

/**
 * Fait glisser le curseur une fois à l'arrivée à l'écran, pour montrer qu'il se déplace.
 * Le mouvement s'arrête dès que le visiteur prend la main.
 */
export function useIntroSweep(center: number, onMove: (position: number) => void) {
  const elementRef = useRef<HostInstance>(null);
  const stopRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    const element: unknown = elementRef.current;
    if (!canAnimate() || !(element instanceof HTMLElement)) return;

    let frame = 0;
    const play = () => {
      let start: number | null = null;
      const step = (now: number) => {
        start ??= now;
        const elapsed = Math.min(1, (now - start) / DURATION_MS);
        onMove(center - AMPLITUDE * Math.sin(2 * Math.PI * easeInOut(elapsed)));
        if (elapsed < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { threshold: VISIBLE_RATIO },
    );
    observer.observe(element);

    const stop = () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    stopRef.current = stop;
    return stop;
  }, [center, onMove]);

  return { elementRef, stop: () => stopRef.current() };
}
