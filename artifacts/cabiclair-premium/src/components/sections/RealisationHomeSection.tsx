import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { asset, LINKS, TESTIMONIAL } from '@/content';
import { Divider, StudioButtonLink, StudioGrid, StudioLink } from '@/components/ui-studio';

export function RealisationHomeSection() {
  return (
    <>
      {/* Suit directement les formules, sur le même fond : un filet remplace l'espace d'une section entière. */}
      <section id="realisation" className="section !pt-0" aria-labelledby="work-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[hsl(var(--hairline-light))] pt-[clamp(3rem,7vw,5.5rem)]">
            <p className="eyebrow reveal">Dernière réalisation</p>
            <StudioLink href="/realisations" className="reveal text-sm font-semibold text-[hsl(var(--ink))]">
              Voir les réalisations et démonstrateurs <ArrowRight size={15} aria-hidden />
            </StudioLink>
          </div>

          <StudioGrid className="mt-8 items-center">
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
                  aucoeurdesoi57.com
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
              <h2 id="work-title" className="h2 reveal !text-[clamp(2rem,4vw,3.2rem)]">
                Au Coeur de Soi, hypnothérapeute à Rombas
              </h2>
              <p className="reveal mt-6 leading-relaxed text-[hsl(var(--slate))]">
                Refonte complète du site&nbsp;: approche, accompagnements, déroulé et tarif des séances, avis Google, questions fréquentes et prise de rendez-vous en ligne.
              </p>
              <div className="reveal mt-8 flex flex-wrap items-center gap-4">
                <StudioButtonLink
                  href={LINKS.realisation}
                  tone="ink"
                  target="_blank"
                  rel="noopener"
                  data-testid="link-realisation"
                >
                  Voir le site <ArrowUpRight size={16} aria-hidden />
                  <span className="sr-only"> d’Au Coeur de Soi (nouvel onglet)</span>
                </StudioButtonLink>
              </div>
            </div>
          </StudioGrid>
        </div>
      </section>

      <section id="temoignage" className="section bg-[hsl(var(--ivory-2))]" aria-labelledby="temoignage-title">
        <div className="wrap">
          <p className="eyebrow reveal">Témoignage</p>
          <h2 id="temoignage-title" className="sr-only">
            Ce qu’en dit Sandrine
          </h2>
          <figure className="mt-10">
            <blockquote>
              <p className="display reveal max-w-[22ch] text-[clamp(2rem,5vw,4.2rem)] !leading-[1.05]">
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
    </>
  );
}
