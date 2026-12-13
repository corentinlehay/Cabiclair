import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { asset, LINKS, REALISATION_CASE, TESTIMONIAL } from '@/content';
import { PageBanner } from '@/components/layout/PageBanner';
import { DemonstratorsShowcase } from '@/components/demonstrators/DemonstratorsShowcase';
import { Divider, StudioButtonLink, StudioGrid, Surface } from '@/components/ui-studio';

export default function RealisationsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Réalisations"
        title="Du concret, jusqu'à la prise de "
        accent="rendez-vous."
        intro="Étude de cas du dernier site livré à Rombas, témoignage de Sandrine H. et trois démonstrations de sites fictifs à parcourir."
        titleId="realisations-page-title"
      />

      <section id="realisation" className="section" aria-labelledby="case-title">
        <div className="wrap">
          <p className="eyebrow reveal">{REALISATION_CASE.eyebrow}</p>
          <StudioGrid className="mt-8 items-start">
            <a
              href={LINKS.realisation}
              target="_blank"
              rel="noopener"
              className="reveal group block overflow-hidden rounded-xl border border-[hsl(var(--hairline-light))] bg-[hsl(var(--card))] shadow-[var(--shadow-card)] md:col-span-7"
              data-testid="link-realisation-image"
            >
              <div className="flex items-center gap-2 border-b border-[hsl(var(--hairline-light))] px-4 py-2.5">
                <span className="mono rounded-full bg-[hsl(var(--ink))] px-2.5 py-0.5 text-[hsl(var(--ink-muted-on-dark))]">
                  Capture réelle
                </span>
                <span className="mono truncate normal-case tracking-normal text-[hsl(var(--slate))]">
                  {REALISATION_CASE.domain}
                </span>
              </div>
              <img
                src={asset('au-coeur-de-soi.webp')}
                alt="Capture d'écran réelle du site Au Coeur de Soi, hypnothérapeute à Rombas"
                width={1400}
                height={788}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <span className="sr-only"> (nouvel onglet)</span>
            </a>

            <div className="md:col-span-5">
              <Divider accent className="mb-6 hidden md:block" />
              <h2 id="case-title" className="h2 reveal !text-[clamp(2rem,4vw,3.2rem)]">
                {REALISATION_CASE.client}
              </h2>
              <p className="reveal mt-2 text-base font-medium text-[hsl(var(--lueur-text))]">
                {REALISATION_CASE.subtitle}
              </p>
              <p className="reveal mt-6 leading-relaxed text-[hsl(var(--slate))]">
                {REALISATION_CASE.summary}
              </p>
              <ul role="list" className="reveal mt-6 grid gap-3 border-t border-[hsl(var(--hairline-light))] pt-6 text-[0.95rem]">
                {REALISATION_CASE.deliverables.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-[hsl(var(--lueur))]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="reveal mt-8">
                <StudioButtonLink
                  href={LINKS.realisation}
                  tone="ink"
                  target="_blank"
                  rel="noopener"
                  data-testid="link-realisation"
                >
                  Visiter aucoeurdesoi57.com <ArrowUpRight size={16} aria-hidden />
                  <span className="sr-only"> (nouvel onglet)</span>
                </StudioButtonLink>
              </div>
            </div>
          </StudioGrid>
        </div>
      </section>

      <section id="temoignage" className="section bg-[hsl(var(--ivory-2))]" aria-labelledby="temoignage-title">
        <div className="wrap">
          <p className="eyebrow reveal">Témoignage client</p>
          <h2 id="temoignage-title" className="sr-only">
            Ce qu’en dit Sandrine
          </h2>
          <figure className="mt-10">
            <blockquote>
              <p className="display reveal max-w-[22ch] text-[clamp(2rem,5vw,4.1rem)] !leading-[1.06]">
                {TESTIMONIAL.pull}
              </p>
            </blockquote>
            <figcaption className="reveal mt-10 flex items-center gap-4">
              <span
                aria-hidden
                className="grid h-12 w-12 place-items-center rounded-full bg-[hsl(var(--lueur))] font-semibold text-[hsl(var(--ink))]"
              >
                S
              </span>
              <span>
                <span className="block font-semibold">{TESTIMONIAL.name}</span>
                <span className="text-[hsl(var(--slate))]">{TESTIMONIAL.role}</span>
              </span>
            </figcaption>
          </figure>
          <details className="reveal mt-10 max-w-3xl border-t border-[hsl(var(--ink)/.2)] pt-5">
            <summary className="flex items-center justify-between gap-4 font-semibold" data-testid="button-testimonial-more">
              Lire tout le témoignage <span className="plus" aria-hidden />
            </summary>
            <blockquote className="mt-5 grid gap-4 leading-relaxed text-[hsl(var(--slate))]">
              {TESTIMONIAL.full.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </blockquote>
          </details>
        </div>
      </section>

      <DemonstratorsShowcase />

      <Surface as="section" tone="anthracite" className="section" aria-labelledby="realisations-cta-title">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow reveal !text-[hsl(var(--ink-muted-on-dark))]">Votre projet</p>
            <h2 id="realisations-cta-title" className="h2 reveal mt-5 max-w-[18ch]">
              Parlons du site de votre cabinet
            </h2>
          </div>
          <StudioButtonLink href="/contact" tone="lueur" className="reveal shrink-0">
            Prendre rendez-vous <ArrowRight size={17} className="st-btn__icon" aria-hidden />
          </StudioButtonLink>
        </div>
      </Surface>
    </>
  );
}
