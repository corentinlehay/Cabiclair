import { ArrowUpRight } from 'lucide-react';
import { CHECKS, LINKS, MANIFESTO_COPY, WHY } from '@/content';
import { Divider, StudioGrid, StudioLink, Surface } from '@/components/ui-studio';

export function ManifestoSection() {
  return (
    <section id="pourquoi" className="section" aria-labelledby="why-title">
      <div className="wrap">
        <p className="eyebrow reveal">{MANIFESTO_COPY.eyebrow}</p>
        <StudioGrid className="mt-6 items-end">
          <h2 id="why-title" className="h2 reveal max-w-[16ch] md:col-span-7">
            {MANIFESTO_COPY.title}
          </h2>
          <div className="reveal md:col-span-5">
            <Divider accent className="mb-5 hidden md:block" />
            <p className="text-base leading-relaxed text-[hsl(var(--slate))] md:text-lg">
              {MANIFESTO_COPY.lead}
            </p>
            <div className="mt-5">
              <StudioLink href="/a-propos" className="text-sm font-semibold text-[hsl(var(--ink))]">
                Qui est derrière Cabiclair <ArrowUpRight size={15} aria-hidden />
              </StudioLink>
            </div>
          </div>
        </StudioGrid>

        <div className="mt-16 grid border-t border-[hsl(var(--hairline-light))] md:grid-cols-2">
          {WHY.map((w, i) => (
            <article
              key={w.t}
              className={`reveal border-b border-[hsl(var(--hairline-light))] py-9 md:px-9 ${
                i % 2 === 0 ? 'md:border-r md:pl-0' : 'md:pr-0'
              }`}
            >
              <h3 className="text-2xl font-semibold tracking-tight">{w.t}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-[hsl(var(--slate))]">{w.p}</p>
            </article>
          ))}
        </div>

        <Surface
          as="div"
          tone="anthracite"
          id="conformite"
          className="anthra-band reveal mt-20 grid gap-10 rounded-xl p-7 shadow-[var(--shadow-editorial)] md:grid-cols-[1fr_1.1fr] md:p-12"
        >
          <div>
            <p className="eyebrow !text-[hsl(var(--ink-muted-on-dark))]">Réglementation</p>
            <h3 className="mt-5 text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-tight">
              Un site conforme, sans allégation de santé
            </h3>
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
  );
}
