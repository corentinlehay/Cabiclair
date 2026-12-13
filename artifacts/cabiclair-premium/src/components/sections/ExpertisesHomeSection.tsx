import { ArrowRight } from 'lucide-react';
import { OFFERS } from '@/content';
import { Divider, StudioButtonLink, StudioGrid, StudioLink } from '@/components/ui-studio';

type Props = {
  contactHref?: string;
  showDetailLink?: boolean;
};

export function ExpertisesHomeSection({ contactHref = '#contact', showDetailLink = true }: Props) {
  return (
    <section id="offres" className="section" aria-labelledby="offres-title">
      <div className="wrap">
        <p className="eyebrow reveal">Expertises & formules</p>
        <StudioGrid className="mt-6 items-end">
          <h2 id="offres-title" className="h2 reveal max-w-[16ch] md:col-span-7">
            Deux formules claires, et un suivi si vous le souhaitez
          </h2>
          <div className="reveal md:col-span-5">
            <Divider accent className="mb-5 hidden md:block" />
            <p className="leading-relaxed text-[hsl(var(--slate))]">
              Payables en 2 fois sans frais&nbsp;: la moitié à la signature, le solde avant la mise en ligne.
            </p>
            {showDetailLink && (
              <div className="mt-4">
                <StudioLink href="/expertises" className="text-sm font-semibold text-[hsl(var(--ink))]">
                  Voir le détail des expertises <ArrowRight size={15} aria-hidden />
                </StudioLink>
              </div>
            )}
          </div>
        </StudioGrid>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {OFFERS.map((o, idx) => (
            <article
              key={o.id}
              aria-labelledby={`offre-${o.id}`}
              className={`reveal flex flex-col rounded-xl p-7 md:p-10 ${
                idx === 1
                  ? 'dark-band shadow-[var(--shadow-editorial)]'
                  : 'border border-[hsl(var(--hairline-light))] bg-[hsl(var(--card))] shadow-[var(--shadow-card)]'
              }`}
              data-testid={`card-offer-${o.id}`}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 id={`offre-${o.id}`} className="text-3xl font-semibold tracking-tight">
                  {o.name}
                </h3>
              </div>
              <p className="mt-2 opacity-75">{o.forWho}</p>
              <p className="display mt-8 text-[clamp(3.4rem,7vw,5.4rem)]">
                <span className={idx === 1 ? 'lueur' : ''}>{o.price}</span>
              </p>
              <p className="mono mt-3 opacity-70">{o.meta}</p>
              <ul role="list" className="mt-8 grid gap-3 border-t border-current/15 pt-6 text-[0.97rem]">
                {o.intro && <li className="font-semibold">{o.intro}</li>}
                {o.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-[hsl(var(--lueur))]" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <StudioButtonLink
                href={contactHref}
                tone={idx === 1 ? 'lueur' : 'ink'}
                className="mt-10 self-start"
                data-testid={`link-choose-${o.id}`}
              >
                {o.cta} <ArrowRight size={16} className="st-btn__icon" aria-hidden />
              </StudioButtonLink>
            </article>
          ))}
        </div>

        <div className="reveal mt-6 grid gap-4 rounded-xl border border-dashed border-[hsl(var(--ink)/.28)] bg-[hsl(var(--card)/.6)] p-7 md:grid-cols-[auto_1fr] md:items-center md:gap-10">
          <p className="flex items-baseline gap-3">
            <strong className="text-2xl">Suivi</strong>
            <span className="mono text-[hsl(var(--slate))]">25&nbsp;€ par mois</span>
          </p>
          <p className="text-[hsl(var(--slate))]">
            Vos petites modifications (tarif, horaires, congés, photo), la surveillance du site et du domaine, une réponse sous 72 h. Trois mois minimum, puis sans engagement.
          </p>
        </div>
        <div className="mt-8 grid gap-2 text-sm text-[hsl(var(--slate))]">
          <p>En option&nbsp;: page supplémentaire 80&nbsp;€ · email pro sur votre domaine 60&nbsp;€ · modification à l'unité 45&nbsp;€.</p>
          <p>Prix nets, TVA non applicable (art. 293 B du CGI). Le nom de domaine reste à votre charge.</p>
        </div>
      </div>
    </section>
  );
}
