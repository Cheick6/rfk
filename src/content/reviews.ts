export interface Review {
  quote: string;
  author: string;
  city: string;
}

/**
 * Avis clients affichés sur la page d'accueil.
 * La section reste masquée tant que la liste est vide : n'ajouter que des avis
 * réels et vérifiables (la publication de faux avis est sanctionnée en France).
 */
export const reviews: readonly Review[] = [];
