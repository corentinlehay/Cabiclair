import { LEGAL } from '@/content/site';
import { NAV_ROUTES } from '@/routes';
import { Divider, EditorialLabel, StudioGrid, StudioLink, Surface } from '@/components/ui-studio';

export function Footer() {
  return (
    <Surface as="footer" tone="ink" className="cab-footer pb-10 pt-16 text-[hsl(var(--ink-muted-on-dark))] md:pt-24">
      <div className="wrap text-sm">
        <p className="cab-footer__word" aria-hidden>
          Cabi<span className="lueur">clair</span>
        </p>
        <Divider accent className="mt-10 md:mt-14" />
        <StudioGrid className="pt-8">
          <div className="md:col-span-6">
            <EditorialLabel>Sites pour praticiens</EditorialLabel>
            <p className="mt-4 max-w-md leading-relaxed text-[hsl(var(--ink-body-on-dark))]">
              Cabiclair · Corentin Lehay, entrepreneur individuel · Sites internet pour praticiens bien-être
            </p>
          </div>
          <nav aria-label="Navigation pied de page" className="md:col-span-5 md:col-start-8">
            <EditorialLabel as="span">Plan du site</EditorialLabel>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {[{ path: '/', navLabel: 'Accueil' }, ...NAV_ROUTES].map((route) => (
                <li key={route.path}>
                  <StudioLink href={route.path} className="hover:text-[hsl(var(--ivory))]">
                    {route.navLabel}
                  </StudioLink>
                </li>
              ))}
            </ul>
          </nav>
        </StudioGrid>
        <Divider className="mt-10" />
        <div className="flex flex-wrap items-start justify-between gap-6 pt-6">
          <details className="max-w-3xl">
            <summary
              className="inline-flex items-center gap-3 font-semibold text-[hsl(var(--ivory))]"
              data-testid="button-legal"
            >
              Mentions légales <span className="plus" aria-hidden />
            </summary>
            <div className="mt-4 grid gap-2">
              {LEGAL.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </details>
          <p>© 2026 Cabiclair</p>
        </div>
      </div>
    </Surface>
  );
}
