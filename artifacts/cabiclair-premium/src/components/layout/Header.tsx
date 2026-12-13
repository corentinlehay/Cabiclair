import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { NAV_ROUTES, normalizePathname } from '@/routes';
import { Divider, StudioButtonLink, StudioLink } from '@/components/ui-studio';

export function Header() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const current = normalizePathname(location);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Fermeture à la navigation
  useEffect(() => { setOpen(false); }, [location]);

  // Échap + focus sur le premier lien
  useEffect(() => {
    if (!open) return;
    navRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const mobileItems = [{ path: '/', navLabel: 'Accueil' }, ...NAV_ROUTES];

  return (
    <header className="cab-header fixed inset-x-0 top-0 z-50 border-b border-[hsl(var(--ivory)/.1)] bg-[hsl(var(--ink)/.92)] text-[hsl(var(--ivory))] backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Cabiclair, retour à l'accueil"
          className="cab-header__brand text-xl font-semibold tracking-tight"
          data-testid="link-home"
          onClick={() => setOpen(false)}
        >
          <span>Cabi<span className="lueur">clair</span></span>
          <span className="cab-header__descriptor hidden xl:inline" aria-hidden>Sites pour praticiens</span>
        </Link>

        <nav aria-label="Navigation principale" className="cab-header__nav hidden md:block">
          <ul className="flex gap-7 text-sm">
            {NAV_ROUTES.map((route) => {
              const active = current === route.path;
              return (
                <li key={route.path}>
                  <StudioLink
                    href={route.path}
                    aria-current={active ? 'page' : undefined}
                    className={active ? 'font-semibold' : undefined}
                    data-testid={`link-nav-${route.id}`}
                  >
                    {route.navLabel}
                  </StudioLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <StudioButtonLink
            href={current === '/' ? '#reserver' : '/contact'}
            size="sm"
            data-testid="link-header-book"
          >
            Réserver un appel
          </StudioButtonLink>
          <button
            ref={buttonRef}
            type="button"
            className="p-2 md:hidden"
            aria-expanded={open}
            aria-controls="mnav"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen(!open)}
            data-testid="button-menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav ref={navRef} id="mnav" aria-label="Navigation mobile" className="cab-mnav wrap pb-6 md:hidden">
          <Divider dark accent className="mb-2" />
          <ul className="grid text-2xl font-semibold tracking-tight">
            {mobileItems.map((item, i) => (
              <li key={item.path} style={{ ['--i' as string]: i }} className="border-b border-[hsl(var(--hairline-dark))]">
                <Link
                  href={item.path}
                  aria-current={current === item.path ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className="flex items-center py-3"
                  data-testid={`link-mnav-${i}`}
                >
                  {item.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
