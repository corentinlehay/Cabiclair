export interface StepItem {
  when: string;
  t: string;
  pay: string | null;
  p: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const STEPS: readonly StepItem[] = [
  {
    when: '20 minutes, gratuit',
    t: 'Appel découverte',
    pay: null,
    p: 'Votre pratique, votre public, vos goûts. Vous recevez le devis sous 48 h.',
  },
  {
    when: 'Semaine 1',
    t: 'Signature et questionnaire',
    pay: '50\u00a0%',
    p: "Vous décrivez vos accompagnements, vos tarifs et le déroulé d'une séance, puis vous envoyez vos photos.",
  },
  {
    when: 'Semaine 1',
    t: 'Première version',
    pay: null,
    p: "Votre site sur une adresse de test, pensé d'abord pour le téléphone.",
  },
  {
    when: 'Semaine 2',
    t: 'Vos retours',
    pay: null,
    p: 'Deux séries de retours incluses, chacune envoyée en une seule liste.',
  },
  {
    when: 'Semaine 2',
    t: 'Mise en ligne',
    pay: 'Solde, 50\u00a0%',
    p: 'Domaine branché, réservation testée, fiche Google reliée, puis 20 minutes de prise en main en visio.',
  },
];

export const FAQ: readonly FaqItem[] = [
  {
    q: "Le nom de domaine et l'hébergement sont-ils compris\u00a0?",
    a: "Le nom de domaine est à votre nom et à votre charge, autour de 10\u00a0€ par an. L'hébergement est gratuit\u00a0: c'est le seul coût annuel de votre site.",
  },
  {
    q: "Je n'ai ni logo ni photos professionnelles.",
    a: "Un portrait et une photo de votre cabinet suffisent. La palette et la typographie se choisissent ensemble\u00a0; la création d'un logo n'est pas comprise.",
  },
  {
    q: 'Pourrai-je modifier mon site moi-même\u00a0?',
    a: "Le site est volontairement simple et sans maintenance. Pour un tarif, un horaire ou une fermeture, le Suivi s'en charge, ou une modification à l'unité à 45\u00a0€.",
  },
  {
    q: 'Comment se passe le paiement\u00a0?',
    a: 'En 2 fois sans frais\u00a0: la moitié à la signature, le solde avant la mise en ligne. Par exemple, 195\u00a0€ puis 195\u00a0€ pour la formule Essentiel.',
  },
  {
    q: "J'utilise déjà un outil de réservation.",
    a: "Le site renvoie vers votre outil actuel. Si vous n'en avez pas, je vous installe Cal.com, qui est gratuit\u00a0: votre agenda s'affiche directement dans votre site, et vos visiteurs réservent sans le quitter.",
  },
  {
    q: 'Travaillez-vous seulement près de chez vous\u00a0?',
    a: 'Non, tout se fait à distance, en visio et par message, partout en France.',
  },
];
