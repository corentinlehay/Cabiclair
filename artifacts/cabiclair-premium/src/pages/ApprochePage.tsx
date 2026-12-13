import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CHECKS, FAQ, LINKS } from '@/content';
import { PageBanner } from '@/components/layout/PageBanner';
import { ProcessHomeSection } from '@/components/sections/ProcessHomeSection';
import { StudioButtonLink, Surface } from '@/components/ui-studio';

export default function ApprochePage() {
  return (
    <>
      <PageBanner
        eyebrow="Notre approche"
        title="Une méthode calme, lisible et "
        accent="sans surprise."
        intro="Cinq étapes précises sur une à deux semaines, deux séries de retours incluses et une conformité réglementaire intégrée dès la rédaction."
        titleId="approche-page-title"
      />

      <ProcessHomeSection showDetailLink={false} />

      <section id="conformite" className="section" aria-labelledby="approche-compliance-title">
        <div className="wrap">
          <Surface
            as="div"
            tone="ink"
            className="reveal grid gap-10 rounded-xl p-7 shadow-[var(--shadow-editorial)] md:grid-cols-[1fr_1.1fr] md:p-12"
          >
            <div>
              <p className="eyebrow !text-[hsl(var(--ink-muted-on-dark))]">Déontologie & réglementation</p>
              <h2 id="approche-compliance-title" className="mt-5 text-[clamp(1.9rem,3.6vw,2.85rem)] font-semibold leading-tight tracking-tight">
                Un site conforme dès le premier jour
              </h2>
              <p className="mt-5 leading-relaxed text-[hsl(var(--ink-body-on-dark))]">
                Les sites de praticiens sont contrôlés. Lors de sa campagne 2020-2021, la DGCCRF a relevé des anomalies dans{' '}
                <strong className="lueur">66&nbsp;%</strong> des 381 établissements de soins non conventionnels contrôlés.
              </p>
              <p className="mt-6">
                <a
                  href={LINKS.dgccrf}
                  target="_blank"
                  rel="noopener"
                  className="link-u inline-flex items-center gap-1"
                  data-testid="link-dgccrf"
                >
                  Lire l'enquête de la DGCCRF
                  <ArrowUpRight size={14} aria-hidden />
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              </p>
            </div>
            <ul role="list" className="grid content-start">
              {CHECKS.map((c) => (
                <li key={c} className="flex gap-4 border-b border-[hsl(var(--hairline-dark))] py-4 last:border-0">
                  <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[hsl(var(--lueur))]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </Surface>
        </div>
      </section>

      <section id="questions" className="section bg-[hsl(var(--ivory-2))]" aria-labelledby="faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow reveal">Questions fréquentes</p>
            <h2 id="faq-title" className="h2 reveal mt-6">
              Ce que l'on me demande souvent
            </h2>
            <p className="reveal mt-5 leading-relaxed text-[hsl(var(--slate))]">
              Une autre question sur les délais, vos contenus ou votre outil de réservation&nbsp;? Parlons-en en 20 minutes.
            </p>
            <div className="reveal mt-7">
              <StudioButtonLink href="/contact" tone="ink">
                Réserver un appel <ArrowRight size={16} className="st-btn__icon" aria-hidden />
              </StudioButtonLink>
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
