import { ArrowRight } from 'lucide-react';
import { EXPERTISE_PILLARS } from '@/content';
import { PageBanner } from '@/components/layout/PageBanner';
import { DisciplinesStrip } from '@/components/sections/DisciplinesStrip';
import { ExpertisesHomeSection } from '@/components/sections/ExpertisesHomeSection';
import { Divider, StudioButtonLink, StudioGrid, Surface } from '@/components/ui-studio';

export default function ExpertisesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Expertises"
        title="Des sites clairs et conformes pour les praticiens "
        accent="bien-être."
        intro="Pour les praticiens qui s'installent en hypnose, sophrologie, naturopathie ou coaching : rédaction conforme, prise de rendez-vous intégrée et formules transparentes, sans abonnement caché."
        titleId="expertises-page-title"
      />
      <DisciplinesStrip />

      <section className="section" aria-labelledby="pillars-title">
        <div className="wrap">
          <p className="eyebrow reveal">Ce que comprend chaque accompagnement</p>
          <StudioGrid className="mt-6 items-end">
            <h2 id="pillars-title" className="h2 reveal max-w-[16ch] md:col-span-7">
              Quatre piliers pour un site juste et durable
            </h2>
            <div className="reveal md:col-span-5">
              <Divider accent className="mb-5 hidden md:block" />
              <p className="leading-relaxed text-[hsl(var(--slate))]">
                Je conçois chaque site de bout en bout : architecture, textes, mise en page mobile, conformité et mise en ligne.
              </p>
            </div>
          </StudioGrid>

          <div className="mt-14 grid border-t border-[hsl(var(--hairline-light))] md:grid-cols-2">
            {EXPERTISE_PILLARS.map((pillar, i) => (
              <article
                key={pillar.number}
                className={`reveal border-b border-[hsl(var(--hairline-light))] py-9 md:px-9 ${
                  i % 2 === 0 ? 'md:border-r md:pl-0' : 'md:pr-0'
                }`}
              >
                <p className="display text-4xl text-[hsl(var(--lueur-text))]">{pillar.number}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{pillar.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-[hsl(var(--slate))]">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[hsl(var(--ivory-2))]">
        <ExpertisesHomeSection contactHref="/contact" showDetailLink={false} />
      </div>

      <Surface as="section" tone="ink" className="section" aria-labelledby="expertises-cta-title">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow reveal !text-[hsl(var(--ink-muted-on-dark))]">Premier échange</p>
            <h2 id="expertises-cta-title" className="h2 reveal mt-5 max-w-[18ch]">
              Vous hésitez entre Essentiel et Cabinet&nbsp;?
            </h2>
            <p className="reveal mt-4 max-w-xl leading-relaxed text-[hsl(var(--ink-body-on-dark))]">
              Un appel découverte de 20 minutes suffit pour cadrer votre besoin réel et choisir la formule la plus pertinente pour votre activité.
            </p>
          </div>
          <StudioButtonLink href="/contact" tone="lueur" className="reveal shrink-0">
            Réserver un appel découverte <ArrowRight size={17} className="st-btn__icon" aria-hidden />
          </StudioButtonLink>
        </div>
      </Surface>
    </>
  );
}
