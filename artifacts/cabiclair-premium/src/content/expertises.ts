export interface OfferItem {
  id: string;
  name: string;
  forWho: string;
  price: string;
  meta: string;
  cta: string;
  intro: string | null;
  items: readonly string[];
}

export interface ExpertisePillar {
  number: string;
  title: string;
  description: string;
}

export const EXPERTISE_PILLARS: readonly ExpertisePillar[] = [
  {
    number: '01',
    title: 'Direction artistique sur mesure',
    description:
      "Une palette, une typographie et un rythme visuel adaptés à votre sensibilité et à votre discipline, sans modèle standardisé ni effet gratuit.",
  },
  {
    number: '02',
    title: 'Rédaction claire et conforme',
    description:
      "Des textes écrits pour rassurer une personne qui hésite à prendre rendez-vous, dans le strict respect du cadre légal et sans allégation de santé.",
  },
  {
    number: '03',
    title: 'Parcours pensé pour le rendez-vous',
    description:
      "Agenda de réservation intégré à la page (Cal.com ou lien vers votre outil existant), fiche Google reliée et structure lisible sur téléphone.",
  },
  {
    number: '04',
    title: 'Propriété totale et légèreté technique',
    description:
      "Nom de domaine et comptes à votre nom, site statique rapide sans maintenance lourde et hébergement gratuit.",
  },
];

export const OFFERS: readonly OfferItem[] = [
  {
    id: 'essentiel',
    name: 'Essentiel',
    forWho: 'Pour démarrer avec une ou deux spécialités.',
    price: '390\u00a0€',
    meta: "Site d'une page · 1 à 2\u00a0semaines",
    cta: "Choisir l'Essentiel",
    intro: null,
    items: [
      "Une page complète\u00a0: accroche, approche, déroulé d'une séance, accompagnements, tarifs, à propos, questions, contact",
      "Des textes rédigés à partir d'un questionnaire, sans allégation de santé",
      'Votre agenda de réservation intégré à la page (Cal.com, gratuit), ou un lien vers votre outil actuel',
      'Votre fiche Google reliée au site',
      'Les mentions légales et la politique de confidentialité',
      'Le domaine et les comptes à votre nom',
      '2 séries de retours, une prise en main en visio, les corrections pendant 30 jours',
    ],
  },
  {
    id: 'cabinet',
    name: 'Cabinet',
    forWho: 'Pour être trouvé sur Google pour chacun de vos accompagnements.',
    price: '690\u00a0€',
    meta: "Jusqu'à 5 pages · 1 à 2\u00a0semaines",
    cta: 'Choisir le Cabinet',
    intro: "Tout l'Essentiel, et en plus\u00a0:",
    items: [
      'Une page par accompagnement ou par public\u00a0: stress, sommeil, tabac, enfants',
      'Des textes écrits après un entretien de 45 minutes',
      'Le référencement local\u00a0: titres par problématique et par ville, Search Console',
      '3 mois de Suivi offerts',
    ],
  },
];
