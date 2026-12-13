export interface PictureSource {
  uri: string;
  width: number;
  height: number;
}

export interface PictureProps {
  /** Résultat d'un require() d'image. */
  source: PictureSource;
  /** Texte alternatif, vide pour une image décorative. */
  alt: string;
  fit?: 'cover' | 'contain';
  position?: 'center' | 'right';
  /** À réserver à l'image principale visible dès l'ouverture de la page. */
  priority?: boolean;
}
