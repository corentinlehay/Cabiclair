export type RouteId =
  | 'home'
  | 'expertises'
  | 'realisations'
  | 'approche'
  | 'studio'
  | 'contact';

export interface RouteMeta {
  id: RouteId;
  path: string;
  navLabel: string;
  showInNav: boolean;
  title: string;
  description: string;
  canonical: string;
  ogType?: string;
}

export const SITE_ORIGIN = 'https://cabiclair.fr';

export const ROUTES: RouteMeta[] = [
  {
    id: 'home',
    path: '/',
    navLabel: 'Accueil',
    showInNav: false,
    title: 'Cabiclair · Sites internet pour professionnels du soin',
    description:
      "Sites internet pour professionnels du soin et du bien-être : hypnothérapeutes, psychologues, kinésithérapeutes, ostéopathes, etc. Simples, conformes et à votre nom.",
    canonical: `${SITE_ORIGIN}/`,
    ogType: 'website',
  },
  {
    id: 'expertises',
    path: '/expertises',
    navLabel: 'Expertises',
    showInNav: true,
    title: 'Expertises & offres · Cabiclair',
    description:
      'Formules Essentiel (390 €) et Cabinet (690 €), conformité sans allégation de santé, réservation intégrée et suivi pour professionnels du soin, du bien-être et de l’accompagnement.',
    canonical: `${SITE_ORIGIN}/expertises/`,
    ogType: 'website',
  },
  {
    id: 'realisations',
    path: '/realisations',
    navLabel: 'Réalisations',
    showInNav: true,
    title: 'Réalisations & démonstration · Cabiclair',
    description:
      'Découvrez la réalisation Au Cœur de Soi (hypnothérapeute à Rombas), le témoignage de Sandrine H. et notre démonstration interactive de site de praticien.',
    canonical: `${SITE_ORIGIN}/realisations/`,
    ogType: 'website',
  },
  {
    id: 'approche',
    path: '/approche',
    navLabel: 'Approche',
    showInNav: true,
    title: 'Notre approche · Cabiclair',
    description:
      'Méthode en 5 étapes pour mettre votre site en ligne en 1 à 2 semaines, conformité réglementaire et réponses aux questions fréquentes.',
    canonical: `${SITE_ORIGIN}/approche/`,
    ogType: 'website',
  },
  {
    id: 'studio',
    path: '/studio',
    navLabel: 'Le studio',
    showInNav: true,
    title: 'Le studio · Corentin Lehay · Cabiclair',
    description:
      'Derrière Cabiclair : Corentin Lehay, praticien en hypnose ericksonienne à Houilles, qui conçoit des sites simples et conformes pour professionnels du soin et du bien-être.',
    canonical: `${SITE_ORIGIN}/studio/`,
    ogType: 'website',
  },
  {
    id: 'contact',
    path: '/contact',
    navLabel: 'Contact',
    showInNav: true,
    title: 'Contact & appel découverte · Cabiclair',
    description:
      'Réservez un appel découverte de 20 minutes gratuit et sans engagement, ou contactez Cabiclair par email, téléphone ou WhatsApp.',
    canonical: `${SITE_ORIGIN}/contact/`,
    ogType: 'website',
  },
];

export const NOT_FOUND_META = {
  title: 'Page introuvable · Cabiclair',
  description: "La page demandée n'existe pas ou a été déplacée.",
  canonical: `${SITE_ORIGIN}/404.html`,
};

export const ROUTE_BY_PATH: Record<string, RouteMeta> = Object.fromEntries(
  ROUTES.map((route) => [route.path, route]),
);

export const NAV_ROUTES = ROUTES.filter((route) => route.showInNav);

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function getRouteMeta(pathname: string): RouteMeta | null {
  return ROUTE_BY_PATH[normalizePathname(pathname)] ?? null;
}

export function getJsonLd(meta: RouteMeta) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Cabiclair',
    url: meta.canonical,
    image: `${SITE_ORIGIN}/og-image.jpg`,
    founder: { '@type': 'Person', name: 'Corentin Lehay' },
    email: 'contact.cabiclair@gmail.com',
    telephone: '+33 6 48 41 89 14',
  };
}
