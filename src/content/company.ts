/** Informations de l'entreprise : source unique pour l'affichage, le SEO et les mentions légales. */
export const company = {
  name: 'RKH Industry',
  legalName: 'R.K.H INDUSTRY',
  legalForm: 'SAS (société par actions simplifiée)',
  tagline: 'Bâtiment & rénovation',
  phone: { display: '+33 6 06 49 31 01', href: 'tel:+33606493101', e164: '+33606493101' },
  email: 'contact@rkh-industry.fr',
  address: { street: '60 rue François 1er', postalCode: '75008', city: 'Paris', country: 'FR' },
  siren: '103 746 111',
  siret: '103 746 111 00014',
  publicationDirector: 'Rafik Hamzaoui, président',
} as const;

export const serviceAreas = [
  { name: 'Paris', code: '75' },
  { name: 'Hauts-de-Seine', code: '92' },
  { name: 'Seine-Saint-Denis', code: '93' },
  { name: 'Val-de-Marne', code: '94' },
  { name: 'Yvelines', code: '78' },
  { name: 'Essonne', code: '91' },
  { name: "Val-d'Oise", code: '95' },
  { name: 'Seine-et-Marne', code: '77' },
] as const;
