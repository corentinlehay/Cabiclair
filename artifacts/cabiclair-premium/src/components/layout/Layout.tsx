import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'wouter';
import { getRouteMeta, NOT_FOUND_META } from '@/routes';
import { Header } from './Header';
import { Footer } from './Footer';

function useRevealOnRoute(location: string) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [location]);
}

function useRouteEffects(location: string) {
  useEffect(() => {
    const meta = getRouteMeta(location) ?? NOT_FOUND_META;
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', meta.canonical);

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location]);
}

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  useRevealOnRoute(location);
  useRouteEffects(location);

  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-[hsl(var(--lueur))] focus:px-4 focus:py-2"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="top">{children}</main>
      <Footer />
    </>
  );
}
