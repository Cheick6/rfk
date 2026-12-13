import { SERVICE_SLUGS, type ServiceContent, type ServiceSlug } from '../types';
import { bureaux } from './bureaux';
import { cuisine } from './cuisine';
import { electricite } from './electricite';
import { locauxProfessionnels } from './locaux-professionnels';
import { maintenance } from './maintenance';
import { nettoyage } from './nettoyage';
import { peinture } from './peinture';
import { plomberie } from './plomberie';
import { renovationAppartement } from './renovation-appartement';
import { salleDeBain } from './salle-de-bain';
import { tousCorpsEtat } from './tous-corps-etat';

const servicesBySlug: Record<ServiceSlug, ServiceContent> = {
  'renovation-appartement-paris': renovationAppartement,
  'entreprise-tous-corps-etat-paris': tousCorpsEtat,
  'electricite-paris': electricite,
  'plomberie-paris': plomberie,
  'peinture-paris': peinture,
  'nettoyage-fin-chantier-paris': nettoyage,
  'maintenance-batiment-paris': maintenance,
  'renovation-salle-de-bain-paris': salleDeBain,
  'renovation-cuisine-paris': cuisine,
  'renovation-locaux-professionnels-paris': locauxProfessionnels,
  'renovation-bureaux-paris': bureaux,
};

export const services: readonly ServiceContent[] = SERVICE_SLUGS.map((slug) => servicesBySlug[slug]);

export function getService(slug: ServiceSlug): ServiceContent {
  return servicesBySlug[slug];
}

export function findService(slug: string): ServiceContent | undefined {
  return services.find((service) => service.slug === slug);
}

interface ServiceGroup {
  title: string;
  slugs: readonly ServiceSlug[];
}

/** Regroupement utilisé par le menu et le pied de page. */
export const serviceGroups: readonly ServiceGroup[] = [
  {
    title: 'Votre logement',
    slugs: [
      'renovation-appartement-paris',
      'renovation-salle-de-bain-paris',
      'renovation-cuisine-paris',
      'entreprise-tous-corps-etat-paris',
    ],
  },
  {
    title: 'Par métier',
    slugs: ['electricite-paris', 'plomberie-paris', 'peinture-paris', 'nettoyage-fin-chantier-paris'],
  },
  {
    title: 'Professionnels',
    slugs: [
      'renovation-locaux-professionnels-paris',
      'renovation-bureaux-paris',
      'maintenance-batiment-paris',
    ],
  },
];
