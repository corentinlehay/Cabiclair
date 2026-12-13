import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { asset, FAQ, FOUNDER, LINKS } from '@/content';
import { Divider, StudioGrid, StudioLink } from '@/components/ui-studio';

export function FounderFaqHomeSection() {
  return (
    <>
      <section id="apropos" className="section" aria-labelledby="founder-title">
        <div className="wrap">
          <StudioGrid className="items-center">
            <div className="reveal relative md:col-span-5">
              <img
                src={asset(FOUNDER.photo)}
                alt={FOUNDER.photoAlt}
                width={1408}
                height={1117}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-xl object-cover shadow-[var(--shadow-card)]"
              />
              <span
                aria-hidden
                className="absolute -bottom-4 -right-4 hidden h-24 w-24 rounded-full border border-[hsl(var(--lueur)/.7)] md:block"
              />
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <p className="eyebrow reveal">{FOUNDER.eyebrow}</p>
              <h2 id="founder-title" className="display reveal mt-6 text-[clamp(2.6rem,6vw,5.2rem)]">
                {FOUNDER.title}
              </h2>
              <Divider accent className="mt-7 max-w-xs" />
              <div className="reveal mt-7 grid max-w-xl gap-5 text-lg leading-relaxed text-[hsl(var(--slate))]">
                {FOUNDER.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="reveal mt-7 flex flex-wrap items-center gap-6">
                <a
                  href={LINKS.cabinet}
                  target="_blank"
                  rel="noopener"
                  className="link-u inline-flex items-center gap-1 font-semibold"
                  data-testid="link-cabinet"
                >
                  {FOUNDER.ctaLabel}
                  <ArrowUpRight size={15} aria-hidden />
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
                <StudioLink href="/studio" className="text-sm font-semibold text-[hsl(var(--slate))] hover:text-[hsl(var(--ink))]">
                  À propos du studio <ArrowRight size={15} aria-hidden />
                </StudioLink>
              </div>
            </div>
          </StudioGrid>
        </div>
      </section>

      <section id="questions" className="section bg-[hsl(var(--ivory-2))]" aria-labelledby="faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow reveal">Questions fréquentes</p>
            <h2 id="faq-title" className="h2 reveal mt-6">
              Ce que l'on me demande souvent
            </h2>
            <div className="reveal mt-6">
              <StudioLink href="/approche" className="text-sm font-semibold text-[hsl(var(--ink))]">
                Voir toute la méthode <ArrowRight size={15} aria-hidden />
              </StudioLink>
            </div>
          </div>
          <div className="border-t border-[hsl(var(--ink)/.2)]">
            {FAQ.map((f, i) => (
              <details key={f.q} className="group border-b border-[hsl(var(--ink)/.2)]">
                <summary
                  className="flex items-center justify-between gap-6 py-6 text-lg font-semibold"
                  data-testid={`button-faq-${i}`}
                >
                  {f.q}
                  <span className="plus" aria-hidden />
                </summary>
                <p className="max-w-2xl pb-7 leading-relaxed text-[hsl(var(--slate))]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
