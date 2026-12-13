import { company } from './company';
import type { ContentSection } from './types';

const address = `${company.address.street}, ${company.address.postalCode} ${company.address.city}`;

export const legalSections: readonly ContentSection[] = [
  {
    title: 'Éditeur du site',
    paragraphs: [
      `${company.legalName}, ${company.legalForm}, dont le siège social est situé ${address}.`,
      `Immatriculée au RCS de Paris sous le numéro ${company.siren}. SIRET : ${company.siret}.`,
      `Téléphone : ${company.phone.display}. E-mail : ${company.email}.`,
      `Directeur de la publication : ${company.publicationDirector}.`,
    ],
  },
  {
    title: 'Hébergement',
    paragraphs: ['Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis. Site : vercel.com.'],
  },
  {
    title: 'Données personnelles',
    paragraphs: [
      `Le formulaire de devis recueille votre nom, votre téléphone, votre ville, la description de votre projet et, si vous le souhaitez, votre e-mail. ${company.legalName} utilise ces informations uniquement pour répondre à votre demande et établir votre devis, à votre initiative.`,
      "Elles ne sont ni revendues ni utilisées à des fins publicitaires. Nos prestataires techniques d'hébergement et d'envoi d'e-mails peuvent les traiter pour acheminer votre demande, y compris hors de l'Union européenne. Elles sont conservées trois ans au maximum après notre dernier échange, sauf obligation légale plus longue si un contrat est signé.",
      `Vous pouvez demander à consulter, corriger ou supprimer vos données, ou vous opposer à leur utilisation, en écrivant à ${company.email}. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).`,
    ],
  },
  {
    title: 'Cookies',
    paragraphs: ["Ce site n'utilise aucun cookie publicitaire ni outil de mesure d'audience."],
  },
  {
    title: 'Propriété intellectuelle',
    paragraphs: [
      `Les textes, le logo et les éléments graphiques de ce site appartiennent à ${company.legalName} ou sont utilisés avec autorisation. Toute reproduction nécessite un accord écrit préalable.`,
    ],
  },
];
