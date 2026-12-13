export interface WhyItem {
  t: string;
  p: string;
}

export const HERO_COPY = {
  founderName: 'Corentin Lehay',
  founderRole: 'Praticien en hypnose à Houilles',
  founderPhoto: 'corentin-portrait.webp',
  titleMain: 'Votre univers mérite mieux ',
  titleAccent: "qu'un simple site internet.",
  intro:
    "Cabiclair accompagne les professionnels du soin, du bien-être et de l'accompagnement : hypnothérapeutes, psychologues, sophrologues, naturopathes, coachs, kinésithérapeutes, ostéopathes, etc. Des sites sur mesure, clairs, conformes et pensés pour faciliter la prise de rendez-vous.",
  primaryCta: 'Réserver un appel découverte',
  secondaryCta: 'Découvrir les expertises',
  deliveryPrefix: 'Dernier site livré : ',
  deliveryLinkLabel: 'Au Coeur de Soi, hypnothérapeute à Rombas',
} as const;

export const DISCIPLINES: readonly string[] = [
  'Hypnothérapeutes',
  'Psychologues',
  'Sophrologues',
  'Naturopathes',
  'Coachs',
  'Kinésithérapeutes',
  'Ostéopathes',
  'Et autres métiers du soin',
];

export const MANIFESTO_COPY = {
  eyebrow: 'Le studio bien-être',
  title: 'Un regard de praticien, une exigence de studio digital.',
  lead:
    "Avant de prendre rendez-vous, un visiteur cherche un cadre rassurant, une parole juste et un parcours simple. Chaque projet est conçu sur mesure autour de votre pratique réelle, sans modèle générique.",
} as const;

export const WHY: readonly WhyItem[] = [
  {
    t: 'Fait par un praticien',
    p: "Je reçois moi-même des clients. Je sais ce qu'une personne hésitante veut lire avant de réserver\u00a0: le déroulé d'une séance, sa durée, son tarif, la confidentialité.",
  },
  {
    t: 'Pensé pour le rendez-vous',
    p: "Votre agenda intégré au site, l'appel découverte, la fiche Google\u00a0: chaque page mène vers un rendez-vous.",
  },
  {
    t: 'Conforme dès le départ',
    p: 'Aucune allégation de santé, des mentions légales complètes et vos titres exacts.',
  },
  {
    t: 'À votre nom, sans abonnement',
    p: "Le domaine et les comptes vous appartiennent. L'hébergement est gratuit\u00a0: seul le nom de domaine se renouvelle, autour de 10\u00a0€ par an.",
  },
];

export const CHECKS: readonly string[] = [
  'Mentions légales complètes et politique de confidentialité',
  'Aucune promesse de guérison ni de résultat garanti',
  "Une mention claire\u00a0: l'accompagnement ne remplace pas un suivi médical",
  'Vos titres et votre formation, exactement',
  'Aucun visuel médical qui entretient la confusion',
  'Des tarifs clairs et des témoignages authentiques',
];
