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
  /** Point horizontal à garder visible quand l'image est rognée, de 0 (gauche) à 100 (droite). */
  focusX?: number;
  /** À réserver à l'image principale visible dès l'ouverture de la page. */
  priority?: boolean;
}
