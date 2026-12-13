import { usePathname } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';

/**
 * Remonte en haut de page à chaque navigation par lien.
 * Le retour arrière conserve la position restaurée par le navigateur.
 */
export function useScrollToTopOnNavigation(): void {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const isHistoryNavigation = useRef(false);

  useEffect(() => {
    if (Platform.OS !== 'web') return;

    const markHistoryNavigation = () => {
      // Une ancre (#contenu) déclenche aussi popstate, sans changer de page.
      isHistoryNavigation.current = window.location.pathname !== previousPathname.current;
    };
    window.addEventListener('popstate', markHistoryNavigation);
    return () => window.removeEventListener('popstate', markHistoryNavigation);
  }, []);

  useEffect(() => {
    if (Platform.OS !== 'web' || previousPathname.current === pathname) return;

    previousPathname.current = pathname;
    if (!isHistoryNavigation.current) window.scrollTo(0, 0);
    isHistoryNavigation.current = false;
  }, [pathname]);
}
