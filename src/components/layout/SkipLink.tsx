import { Platform } from 'react-native';

/** Accès direct au contenu pour la navigation au clavier. */
export function SkipLink() {
  if (Platform.OS !== 'web') return null;

  return (
    <a href="#contenu" className="skip-link">
      Aller au contenu
    </a>
  );
}
