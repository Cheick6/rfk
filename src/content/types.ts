export const SERVICE_SLUGS = [
  'renovation-appartement-paris',
  'entreprise-tous-corps-etat-paris',
  'electricite-paris',
  'plomberie-paris',
  'peinture-paris',
  'nettoyage-fin-chantier-paris',
  'maintenance-batiment-paris',
  'renovation-salle-de-bain-paris',
  'renovation-cuisine-paris',
  'renovation-locaux-professionnels-paris',
  'renovation-bureaux-paris',
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export type ServiceIcon =
  | 'apartment'
  | 'allTrades'
  | 'electricity'
  | 'plumbing'
  | 'painting'
  | 'cleaning'
  | 'maintenance'
  | 'bathroom'
  | 'kitchen'
  | 'shop'
  | 'office';

/** Valeurs proposées dans le formulaire de devis. */
export const PROJECT_TYPES = [
  'Rénovation',
  'Électricité',
  'Plomberie',
  'Peinture',
  'Nettoyage',
  'Maintenance',
  'Autre',
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export interface ContentSection {
  /** Rendu en H2. */
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Seo {
  /** 60 caractères maximum. */
  title: string;
  /** Entre 110 et 160 caractères. */
  description: string;
}

export interface ServiceContent {
  slug: ServiceSlug;
  icon: ServiceIcon;
  /** Libellé court : menu, pied de page, cartes, fil d'Ariane. */
  name: string;
  /** Une phrase courte affichée sur les cartes et dans le menu. */
  summary: string;
  seo: Seo;
  h1: string;
  /** Chapô affiché sous le H1. */
  intro: string;
  /** Quatre points clés, trois à six mots chacun. */
  highlights: readonly [string, string, string, string];
  sections: readonly ContentSection[];
  faq: readonly FaqItem[];
  /** Trois prestations liées, pour le maillage interne. */
  related: readonly [ServiceSlug, ServiceSlug, ServiceSlug];
  /** Type présélectionné dans le formulaire de devis. */
  projectType: ProjectType;
}
