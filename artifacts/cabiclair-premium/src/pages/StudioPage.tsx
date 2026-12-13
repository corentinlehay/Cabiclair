import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { asset, FOUNDER, LINKS, STUDIO_PRINCIPLES } from '@/content';
import { PageBanner } from '@/components/layout/PageBanner';
import { Divider, StudioButtonLink, StudioGrid, Surface } from '@/components/ui-studio';

export default function StudioPage() {
  return (
    <>
      <PageBanner
        eyebrow="À propos"
        title="Conçu depuis un vrai cabinet "
        accent="d'hypnose."
        intro="Derrière Cabiclair, une seule personne : Corentin Lehay, praticien en hypnose à Houilles, qui crée les sites des praticiens bien-être avec le regard de quelqu'un qui reçoit aussi en cabinet."
        titleId="studio-page-title"
      />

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
              <p className="reveal mt-7">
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
              </p>
            </div>
          </StudioGrid>
        </div>
      </section>

      <section className="section bg-[hsl(var(--ivory-2))]" aria-labelledby="principles-title">
        <div className="wrap">
          <p className="eyebrow reveal">Mes engagements</p>
          <h2 id="principles-title" className="h2 reveal mt-6 max-w-[18ch]">
            Une exigence simple, au service de votre pratique
          </h2>
          <div className="mt-14 grid border-t border-[hsl(var(--hairline-light))] md:grid-cols-2">
            {STUDIO_PRINCIPLES.map((item, i) => (
              <article
                key={item.title}
                className={`reveal border-b border-[hsl(var(--hairline-light))] py-9 md:px-9 ${
                  i % 2 === 0 ? 'md:border-r md:pl-0' : 'md:pr-0'
                }`}
              >
                <h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-[hsl(var(--slate))]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Surface as="section" tone="ink" className="section" aria-labelledby="studio-cta-title">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow reveal !text-[hsl(var(--ink-muted-on-dark))]">Échanger de vive voix</p>
            <h2 id="studio-cta-title" className="h2 reveal mt-5 max-w-[18ch]">
              Parlons de votre pratique et de votre futur site
            </h2>
          </div>
          <StudioButtonLink href="/contact" tone="lueur" className="reveal shrink-0">
            Réserver un appel découverte <ArrowRight size={17} className="st-btn__icon" aria-hidden />
          </StudioButtonLink>
        </div>
      </Surface>
    </>
  );
}
