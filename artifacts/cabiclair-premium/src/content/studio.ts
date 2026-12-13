export const FOUNDER = {
  eyebrow: 'Qui est derrière Cabiclair',
  title: "Je m'appelle Corentin.",
  paragraphs: [
    "Praticien en hypnose ericksonienne, je reçois en cabinet à Houilles. En créant mon propre site, j'ai vu tout ce qu'un praticien doit penser\u00a0: le bon message, la réservation, les règles de communication.",
    "Avec Cabiclair, je crée des sites simples et conformes pour les praticiens qui s'installent, partout en France, à distance.",
  ],
  ctaLabel: 'Voir le site de mon cabinet',
  photo: 'corentin-portrait.webp',
  photoAlt: 'Corentin Lehay, fondateur de Cabiclair, dans son cabinet',
} as const;

export interface StudioPrinciple {
  title: string;
  description: string;
}

export const STUDIO_PRINCIPLES: readonly StudioPrinciple[] = [
  {
    title: 'Un interlocuteur unique, praticien lui-même',
    description:
      "De l'appel découverte à la mise en ligne, vous échangez directement avec la personne qui conçoit, rédige et développe votre site.",
  },
  {
    title: 'Des sites sobres, rapides et lisibles sur téléphone',
    description:
      "Pas d'effets tapageurs ni de modules superflus : la priorité est donnée à la clarté du propos, au calme visuel et au chargement rapide.",
  },
  {
    title: 'Un cadre conforme et transparent',
    description:
      "Aucune promesse médicale, vos titres exacts, des mentions légales complètes et un prix annoncé à l'avance sans abonnement obligatoire.",
  },
  {
    title: 'À distance, partout en France',
    description:
      "Les échanges se font en visio et par message, selon votre rythme de cabinet, avec une prise en main dédiée à la mise en ligne.",
  },
];
