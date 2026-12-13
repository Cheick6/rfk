import type { ServiceContent } from '../types';

export const maintenance: ServiceContent = {
  slug: 'maintenance-batiment-paris',
  icon: 'maintenance',
  name: 'Maintenance du bâtiment',
  summary: 'Entretien, réparations et petits travaux pour vos locaux et immeubles.',
  seo: {
    title: 'Maintenance bâtiment Paris | RKH Industry',
    description:
      'Maintenance de bâtiment à Paris et en Île-de-France : entretien préventif, réparations et petits travaux pour bureaux, commerces et copropriétés.',
  },
  h1: 'Maintenance de bâtiment à Paris',
  intro:
    "Une porte qui ferme mal, un joint qui fuit, un luminaire hors service : pris un par un, ces défauts semblent mineurs. RKH Industry les relève, les classe par priorité et les traite avec un seul interlocuteur, quel que soit le métier concerné.",
  highlights: [
    'Plusieurs métiers, un seul interlocuteur',
    'Réponse sous 24 h',
    'Visite sans engagement',
    'Interventions en site occupé',
  ],
  sections: [
    {
      title: 'Maintenance préventive et corrective',
      paragraphs: [
        "La maintenance corrective répare ce qui est déjà en panne ou abîmé. La maintenance préventive s'intéresse à ce qui va céder : un joint de douche qui se décolle, un robinet d'arrêt grippé, une peinture qui cloque au pied d'un mur humide.",
        "Les deux se complètent. Corriger sans chercher la cause revient à payer plusieurs fois la même réparation : repeindre une auréole au plafond ne sert à rien tant que la fuite du dessus n'est pas trouvée. À l'inverse, remplacer par principe des éléments encore sains n'a pas d'intérêt. Nous vous indiquons ce qui peut attendre.",
      ],
    },
    {
      title: 'Petits travaux multi-métiers',
      paragraphs: [
        "Les petites interventions sont souvent les plus difficiles à faire réaliser. Il faut trouver un plombier pour un siphon, un électricien pour une prise, un peintre pour un raccord, puis faire coïncider leurs passages. Nous préférons regrouper ces demandes dans une même liste et les traiter de façon coordonnée.",
        "Pour nous aider à préparer la visite, envoyez une photo de chaque point avec son emplacement exact. Une référence relevée sur un équipement, même partielle, évite souvent un déplacement inutile pour identifier la pièce.",
      ],
      bullets: [
        'Plomberie : fuites apparentes, robinetterie, chasses et évacuations',
        'Électricité : prises, interrupteurs, luminaires',
        'Menuiserie : portes, serrures, poignées, plinthes',
        'Murs et sols : fissures, raccords de peinture, carreaux descellés',
      ],
    },
    {
      title: 'Entretien de bureaux et de commerces',
      paragraphs: [
        "Dans un bureau, les défauts s'installent parce que personne n'en a la charge. Un référent interne qui centralise les signalements change tout : une seule liste, tenue à jour, plutôt que des messages dispersés. Nous travaillons ensuite à partir de ce document.",
        "Dans un commerce, l'usure se concentre aux mêmes endroits : porte d'entrée, sol devant la caisse, réserve, sanitaires, éclairage de la vitrine. Ce sont les points à inspecter en premier, parce qu'ils touchent directement la clientèle et le confort des salariés.",
      ],
    },
    {
      title: 'Maintenance pour copropriétés et bailleurs',
      paragraphs: [
        "Dans une copropriété, la première question est de savoir qui décide et qui paie. Une canalisation peut être privative ou commune selon son emplacement et le règlement de l'immeuble. Pour les parties communes, la demande passe par le syndic : notre devis distingue clairement chaque poste afin qu'il puisse être présenté et validé sans ambiguïté.",
        "Pour un bailleur, l'enjeu est de garder un logement en bon état entre l'entrée et le départ du locataire. Les petites réparations d'entretien courant reviennent en général au locataire, les travaux plus lourds et la vétusté au propriétaire. Un constat écrit, avec photos, aide à faire la part des choses.",
      ],
    },
    {
      title: 'Constat et priorisation des travaux',
      paragraphs: [
        "Tout commence par un tour des lieux. Nous notons les défauts visibles, nous essayons ce qui peut l'être et nous recherchons les liens entre eux : une fissure, une porte qui frotte et un carrelage qui sonne creux dans la même pièce racontent parfois la même histoire.",
        "Nous proposons ensuite un classement, que vous ajustez selon vos contraintes. Si un point dépasse l'entretien courant ou demande l'avis d'un bureau d'études, nous vous le signalons avant d'engager des frais.",
      ],
      bullets: [
        "D'abord ce qui touche à la sécurité des personnes",
        "Puis ce qui s'aggrave avec le temps, l'eau en premier lieu",
        "Ensuite ce qui gêne l'usage quotidien des lieux",
        'Enfin les reprises esthétiques, à grouper entre elles',
      ],
    },
    {
      title: 'Intervenir en site occupé',
      paragraphs: [
        "Un bâtiment en service ne se traite pas comme un chantier vide. Il faut savoir qui prévenir, quelle zone libérer, où couper l'eau et quels locaux dépendent de cette coupure. Dans un immeuble ancien, la vanne qui isole un seul appartement n'existe pas toujours.",
        "Nous convenons avec vous des créneaux, des accès et des consignes avant de venir. Les zones de passage sont protégées, les tâches bruyantes sont regroupées et les lieux sont nettoyés à la fin de l'intervention. Nous sommes joignables 7 j/7 pour convenir d'un horaire compatible avec votre activité.",
      ],
    },
    {
      title: 'Budget de maintenance : comment le construire',
      paragraphs: [
        "Le coût d'une petite intervention tient souvent davantage au déplacement, à la recherche de panne et à l'approvisionnement qu'au geste lui-même. C'est pourquoi une liste groupée est généralement plus rationnelle qu'une succession de demandes isolées.",
        "Le devis gratuit détaille chaque poste. Vous pouvez valider les points prioritaires et inscrire les autres à un budget ultérieur, sans avoir à tout engager en même temps.",
      ],
      bullets: [
        'Le nombre de points à traiter et leur dispersion dans le bâtiment',
        "L'âge des équipements et la disponibilité des pièces",
        "Les conditions d'accès : hauteur, locaux fermés, horaires",
        'La fréquence de passage souhaitée',
      ],
    },
  ],
  faq: [
    {
      question: 'Faut-il prévoir des passages réguliers ou appeler au besoin ?',
      answer:
        "Cela dépend de la taille du site et de son usage. Pour un petit local, une liste tenue à jour et traitée en une fois peut suffire. Pour un immeuble ou des bureaux très fréquentés, des visites programmées permettent de repérer les défauts plus tôt. Nous en discutons après le premier tour des lieux.",
    },
    {
      question: 'Prenez-vous en charge les ascenseurs et les systèmes incendie ?',
      answer:
        "Non, ces équipements relèvent d'entreprises spécialisées et de contrats dédiés. Notre intervention porte sur l'entretien courant du bâti et les petits travaux de plomberie, d'électricité, de menuiserie et de finitions.",
    },
    {
      question: 'Pouvez-vous intervenir dans un logement occupé par un locataire ?',
      answer:
        "Oui, avec l'accord du propriétaire ou de son gestionnaire pour les travaux, et un rendez-vous fixé avec l'occupant. Transmettez-nous ses coordonnées avec son accord, ainsi que les photos du problème, pour préparer la visite.",
    },
    {
      question: "Que faire en attendant la réparation d'une fuite ?",
      answer:
        "Fermez le robinet d'arrêt de l'appareil ou l'arrivée générale, placez un récipient et éloignez tout appareil électrique de la zone humide. Prenez des photos et prévenez l'assurance, ainsi que le voisin ou le syndic si l'eau peut se propager.",
    },
  ],
  related: ['electricite-paris', 'plomberie-paris', 'renovation-locaux-professionnels-paris'],
  projectType: 'Maintenance',
};
