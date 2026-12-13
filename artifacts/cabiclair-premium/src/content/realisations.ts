export interface TestimonialData {
  pull: string;
  full: readonly string[];
  name: string;
  role: string;
}

export const REALISATION_CASE = {
  eyebrow: 'Étude de cas · Site livré',
  client: 'Au Coeur de Soi',
  subtitle: 'Hypnothérapeute à Rombas (Moselle)',
  domain: 'aucoeurdesoi57.com',
  summary:
    "Refonte complète du site internet d'un cabinet d'hypnothérapie : clarifier l'approche, détailler le déroulé et les tarifs d'une séance, mettre en valeur les avis Google et faciliter la prise de rendez-vous en ligne.",
  deliverables: [
    'Architecture claire orientée prise de rendez-vous sur mobile et ordinateur',
    "Présentation de l'approche, des accompagnements, du déroulé et des tarifs",
    'Mise en avant des avis Google et des questions fréquentes',
    'Conformité réglementaire, mentions légales et politique de confidentialité',
  ],
} as const;

export const TESTIMONIAL: TestimonialData = {
  pull: '«\u00a0C\u2019est une personne à l\u2019écoute, qui prend le temps de comprendre vos envies et votre univers pour créer un site qui vous ressemble vraiment.\u00a0»',
  full: [
    'C\u2019est Corentin qui a réalisé tout ce beau travail et je tenais vraiment à le mettre à l\u2019honneur. C\u2019est une personne à l\u2019écoute, qui prend le temps de comprendre vos envies et votre univers pour créer un site qui vous ressemble vraiment. Il travaille avec beaucoup de patience, de sérieux et de professionnalisme.',
    'Je suis ravie du résultat et je le remercie encore pour son investissement et la qualité de son travail.',
    'Alors, si vous avez besoin de créer ou de refaire votre site internet, je vous le recommande sans hésitation. N\u2019hésitez pas à aller voir ce qu\u2019il a réalisé pour moi.',
  ],
  name: 'Sandrine H.',
  role: 'Hypnothérapeute à Rombas',
};
