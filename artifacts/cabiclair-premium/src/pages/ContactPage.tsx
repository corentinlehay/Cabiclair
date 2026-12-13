import { ArrowRight } from 'lucide-react';
import { CONTACT_COPY, LINKS } from '@/content';
import Contact from '@/components/Contact';
import { Divider, StudioGrid, Surface } from '@/components/ui-studio';

export default function ContactPage() {
  return (
    <div className="pt-16">
      <Contact headingTag="h1" />

      <Surface as="section" tone="ivory" className="section" aria-labelledby="call-steps-title">
        <div className="wrap">
          <p className="eyebrow reveal">Déroulé de l'appel découverte</p>
          <StudioGrid className="mt-6 items-end">
            <h2 id="call-steps-title" className="h2 reveal max-w-[16ch] md:col-span-7">
              Vingt minutes utiles, sans pression commerciale
            </h2>
            <div className="reveal md:col-span-5">
              <Divider accent className="mb-5 hidden md:block" />
              <p className="leading-relaxed text-[hsl(var(--slate))]">
                Que vous soyez en cours d'installation ou déjà en activité, l'échange sert avant tout à clarifier vos priorités.
              </p>
            </div>
          </StudioGrid>

          <ol role="list" className="mt-14 grid gap-6 md:grid-cols-3">
            {CONTACT_COPY.callSteps.map((step) => (
              <li
                key={step.number}
                className="reveal rounded-xl border border-[hsl(var(--hairline-light))] bg-[hsl(var(--card))] p-7 shadow-[var(--shadow-card)]"
              >
                <p className="display text-4xl text-[hsl(var(--lueur-text))]">{step.number}</p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-[hsl(var(--slate))]">{step.description}</p>
              </li>
            ))}
          </ol>

          <div className="reveal mt-10 flex flex-col gap-3 rounded-xl bg-[hsl(var(--lueur))] p-6 text-[hsl(var(--ink))] md:flex-row md:items-center md:justify-between">
            <p>
              <strong>Vous avez déjà un site&nbsp;?</strong> Demandez un mini-audit gratuit avec les 5 corrections prioritaires.
            </p>
            <a
              href={LINKS.audit}
              className="inline-flex shrink-0 items-center gap-2 font-semibold underline underline-offset-4"
              data-testid="link-audit-contact"
            >
              Demander mon mini-audit <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </Surface>
    </div>
  );
}
