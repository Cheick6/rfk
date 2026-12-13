import { useEffect } from 'react';
import { Platform } from 'react-native';

/**
 * Met à jour le titre de l'onglet lors d'une navigation sans rechargement.
 * Le titre initial vient de generateMetadata(), écrit dans le HTML au build.
 */
export function useDocumentTitle(title: string): void {
  useEffect(() => {
    if (Platform.OS === 'web') document.title = title;
  }, [title]);
}
