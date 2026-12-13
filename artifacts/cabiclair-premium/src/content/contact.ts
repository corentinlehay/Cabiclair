export const CONTACT_COPY = {
  eyebrow: 'Contact',
  titlePrefix: 'Parlons de votre ',
  titleAccent: 'cabinet',
  intro:
    'Un appel de 20 minutes pour comprendre votre pratique et vous dire ce que je ferais à votre place. Gratuit et sans engagement.',
  bookingTitle: 'Réservez votre appel de 20 minutes',
  bookingButton: 'Afficher le calendrier',
  bookingHint: "Le calendrier Cal.com ne se charge qu'à votre demande.",
  fallbackPrompt: "Le calendrier ne s'affiche pas\u00a0?",
  fallbackLink: 'Ouvrir la page de réservation',
  callSteps: [
    {
      number: '01',
      title: 'Votre pratique et votre public',
      description:
        "Nous faisons le point sur votre discipline, votre manière d'accompagner et ce que vos visiteurs doivent comprendre dès l'arrivée.",
    },
    {
      number: '02',
      title: 'La bonne structure pour démarrer',
      description:
        "Je vous indique honnêtement ce qui est utile maintenant, que ce soit la formule Essentiel ou Cabinet, et ce dont vous n'avez pas besoin.",
    },
    {
      number: '03',
      title: 'Un devis clair sous 48 h',
      description:
        "Vous recevez un récapitulatif précis du périmètre, du délai (1 à 2 semaines) et du paiement en 2 fois sans frais, sans engagement.",
    },
  ],
} as const;
