export type DemonstratorId = 'hypno' | 'psycho' | 'naturo';

export interface DemonstratorUniverse {
  id: DemonstratorId;
  discipline: string;
  directionLabel: string;
  brand: string;
  practitioner: string;
  domain: string;
  tagline: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  cta: string;
  badge: string;
  tags: readonly string[];
  stepsTitle: string;
  steps: readonly { title: string; detail: string }[];
  prices: readonly { title: string; detail: string; price: string }[];
  bookingNote: string;
  disclaimer: string;
  // Distinct visual system tokens per universe
  theme: {
    canvasBg: string;
    surfaceBg: string;
    barBg: string;
    ink: string;
    muted: string;
    accent: string;
    accentText: string;
    border: string;
    headingFont: string;
    motif: 'arch-night' | 'swiss-grid' | 'botanical-sun';
  };
}

export const DEMO_DAYS = ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.'] as const;

export const DEMO_TIMES: Record<string, readonly string[]> = {
  'Lun.': ['9 h 30', '14 h', '17 h 30'],
  'Mar.': ['10 h', '11 h 30', '18 h 30'],
  'Mer.': ['9 h 30', '14 h', '16 h 30', '18 h 30'],
  'Jeu.': ['13 h', '19 h'],
  'Ven.': ['9 h', '11 h', '15 h 30'],
};

export const DEMONSTRATORS: readonly DemonstratorUniverse[] = [
  {
    id: 'hypno',
    discipline: 'Hypnothérapie',
    directionLabel: 'Atmosphère minérale & apaisée',
    brand: 'Atelier Clairière',
    practitioner: 'Camille Laurent · Hypnothérapeute fictive · Ville imaginaire',
    domain: 'site-fictif · atelier-clairiere.exemple',
    tagline: 'Hypnose ericksonienne · Cabinet & visio',
    headline: 'Retrouver un espace ',
    headlineAccent: 'calme et disponible.',
    intro:
      "Un accompagnement doux et structuré autour du sommeil, du stress et des transitions de vie. Chaque séance s'adapte à votre rythme.",
    cta: 'Prendre rendez-vous',
    badge: 'Séance individuelle · 1 h · Confidentiel',
    tags: ['Sommeil', 'Apaisement', 'Confiance', 'Transitions'],
    stepsTitle: "Le déroulé d'une séance d'hypnose",
    steps: [
      { title: 'Accueil & échange', detail: 'Clarifier votre demande, vos attentes et répondre à vos questions sans pression.' },
      { title: 'Séance guidée', detail: 'Un état de relaxation consciente où vous restez libre et acteur à chaque instant.' },
      { title: 'Retour en douceur', detail: 'Un temps pour intégrer vos ressentis et définir la suite, à votre rythme.' },
    ],
    prices: [
      { title: 'Séance individuelle adulte', detail: '1 h · au cabinet ou en visio', price: '65\u00a0€' },
      { title: 'Premier échange téléphonique', detail: '15 min · pour poser vos questions', price: 'Offert' },
    ],
    bookingNote: 'Séance de 1 h · créneaux fictifs de démonstration',
    disclaimer: "Camille Laurent est un personnage fictif · L'hypnose ne remplace pas un suivi médical · Mentions légales",
    theme: {
      canvasBg: '#1C2422',
      surfaceBg: '#252F2C',
      barBg: '#161D1B',
      ink: '#EAE3D9',
      muted: '#A8B5AD',
      accent: '#C9A88D',
      accentText: '#1C2422',
      border: 'rgba(234, 227, 217, 0.14)',
      headingFont: "Georgia, 'Times New Roman', serif",
      motif: 'arch-night',
    },
  },
  {
    id: 'psycho',
    discipline: 'Psychologie',
    directionLabel: 'Éditorial structuré & lumineux',
    brand: 'Cabinet Moreau',
    practitioner: 'Claire Moreau · Psychologue fictive · Ville imaginaire',
    domain: 'site-fictif · cabinet-moreau.exemple',
    tagline: 'Psychologie clinique · Adultes & jeunes adultes',
    headline: 'Un cadre clair pour ',
    headlineAccent: 'déposer et comprendre.',
    intro:
      "Des consultations individuelles dans un espace neutre, confidentiel et régulier, pour traverser une période difficile ou mieux se connaître.",
    cta: 'Consulter les créneaux',
    badge: 'Consultation 50 min · Secret professionnel',
    tags: ['Épuisement', 'Anxiété', 'Relations', 'Parcours de vie'],
    stepsTitle: 'Le cadre des consultations',
    steps: [
      { title: 'Première rencontre', detail: 'Faire le point sur votre situation actuelle et vérifier ensemble si ce cadre vous convient.' },
      { title: 'Rythme convenu', detail: 'Hebdomadaire ou bimensuel, réévalué librement selon votre évolution.' },
      { title: 'Cadre déontologique', detail: 'Confidentialité stricte, écoute sans jugement et clarté des modalités.' },
    ],
    prices: [
      { title: 'Consultation individuelle', detail: '50 min · cabinet ou téléconsultation', price: '70\u00a0€' },
      { title: 'Facture mutuelle', detail: 'Remise sur demande après chaque séance', price: 'Incluse' },
    ],
    bookingNote: 'Consultation de 50 min · créneaux fictifs de démonstration',
    disclaimer: 'Claire Moreau est un personnage fictif · Démonstration de mise en page · Mentions légales',
    theme: {
      canvasBg: '#FAF7F2',
      surfaceBg: '#F0EBE2',
      barBg: '#EDE7DC',
      ink: '#1B2028',
      muted: '#57606F',
      accent: '#35506B',
      accentText: '#FAF7F2',
      border: 'rgba(27, 32, 40, 0.14)',
      headingFont: "'Instrument Sans', system-ui, sans-serif",
      motif: 'swiss-grid',
    },
  },
  {
    id: 'naturo',
    discipline: 'Naturopathie',
    directionLabel: 'Botanique solaire & tactile',
    brand: 'Maison Verveine',
    practitioner: 'Léa Delacroix · Naturopathe fictive · Ville imaginaire',
    domain: 'site-fictif · maison-verveine.exemple',
    tagline: 'Hygiène de vie & vitalité · Cabinet & visio',
    headline: 'Cultiver un équilibre ',
    headlineAccent: 'simple au quotidien.',
    intro:
      "Alimentation, sommeil, respiration et rythme de vie : des repères concrets et réalistes pour soutenir votre énergie, en complément de votre suivi médical.",
    cta: 'Réserver un bilan',
    badge: 'Bilan de vitalité 1 h 30 · Programme écrit',
    tags: ['Alimentation', 'Vitalité', 'Sommeil', 'Équilibre'],
    stepsTitle: 'Votre accompagnement pas à pas',
    steps: [
      { title: 'Bilan de vitalité', detail: "Un échange complet de 1 h 30 autour de vos habitudes, de votre rythme et de vos priorités." },
      { title: 'Repères sur mesure', detail: 'Un document clair reçu sous 48 h avec des ajustements progressifs et faciles à appliquer.' },
      { title: 'Séance de suivi', detail: 'Un point un mois plus tard pour ajuster en douceur ce qui fonctionne pour vous.' },
    ],
    prices: [
      { title: 'Première séance · Bilan de vitalité', detail: '1 h 30 + feuille de route écrite', price: '80\u00a0€' },
      { title: 'Séance de suivi', detail: '1 h · ajustements et questions', price: '60\u00a0€' },
    ],
    bookingNote: 'Bilan ou suivi · créneaux fictifs de démonstration',
    disclaimer: 'Léa Delacroix est un personnage fictif · Ne se substitue jamais à un avis médical · Mentions légales',
    theme: {
      canvasBg: '#F5EFE4',
      surfaceBg: '#EBE1D0',
      barBg: '#E6DAC6',
      ink: '#233025',
      muted: '#586457',
      accent: '#B56744',
      accentText: '#FAF6F0',
      border: 'rgba(35, 48, 37, 0.15)',
      headingFont: "Georgia, 'Times New Roman', serif",
      motif: 'botanical-sun',
    },
  },
];
