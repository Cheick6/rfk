interface Review {
  quote: string;
  author: string;
  city: string;
  /** true uniquement si le client a confirmé que l'avis vient d'un vrai chantier. */
  isVerified: boolean;
}

/** Avis repris de la maquette, en attente de confirmation par le client. */
const allReviews: readonly Review[] = [
  {
    quote: 'Rénovation complète de notre salle de bain en dix jours. Équipe ponctuelle, chantier impeccable.',
    author: 'Sophie M.',
    city: 'Paris 15e',
    isVerified: false,
  },
  {
    quote: 'Mise aux normes électrique rapide et devis respecté au centime près. Je recommande.',
    author: 'Karim B.',
    city: 'Boulogne-Billancourt',
    isVerified: false,
  },
  {
    quote: 'Très réactifs, de bons conseils et un rendu au-delà de nos attentes pour la peinture.',
    author: 'Claire D.',
    city: 'Saint-Denis',
    isVerified: false,
  },
];

/** Seuls les avis confirmés sont affichés : publier de faux avis est sanctionné en France. */
export const reviews = allReviews.filter(({ isVerified }) => isVerified);
