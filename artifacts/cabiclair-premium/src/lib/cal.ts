import { LINKS } from '@/content/site';

type CalFn = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns?: Record<string, (...args: unknown[]) => void>;
  q?: unknown[];
};

export function loadCalInline(elementOrSelector = '#cal-inline'): void {
  const w = window as unknown as { Cal?: CalFn };
  /* Extrait officiel d'intégration Cal.com */
  (function (C: typeof w, A: string, L: string) {
    const p = (a: CalFn, ar: unknown) => {
      a.q!.push(ar);
    };
    const d = document;
    C.Cal =
      C.Cal ||
      (function (this: unknown, ...ar: unknown[]) {
        const cal = C.Cal!;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement('script')).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = (function (...args: unknown[]) {
            p(api, args);
          }) as CalFn;
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === 'string') {
            cal.ns![namespace] = cal.ns![namespace] || api;
            p(cal.ns![namespace] as CalFn, ar);
            p(cal, ['initNamespace', namespace]);
          } else {
            p(cal, ar);
          }
          return;
        }
        p(cal, ar);
      } as CalFn);
  })(w, LINKS.calScript, 'init');

  w.Cal!('init', LINKS.calNs, { origin: 'https://app.cal.com' });
  w.Cal!.ns![LINKS.calNs]('inline', {
    elementOrSelector,
    config: { layout: 'month_view' },
    calLink: LINKS.calLink,
  });
  w.Cal!.ns![LINKS.calNs]('ui', { hideEventTypeDetails: false, layout: 'month_view' });
}
