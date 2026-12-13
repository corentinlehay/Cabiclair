import { ArrowRight } from 'lucide-react';
import { STEPS } from '@/content';
import { Divider, StudioGrid, StudioLink, Surface } from '@/components/ui-studio';

type Props = {
  showDetailLink?: boolean;
};

export function ProcessHomeSection({ showDetailLink = true }: Props) {
  return (
    <Surface as="section" tone="anthracite" id="methode" className="section anthra-band" aria-labelledby="methode-title">
      <div className="wrap">
        <p className="eyebrow reveal !text-[hsl(var(--ink-muted-on-dark))]">Méthode</p>
        <StudioGrid className="mt-6 items-end">
          <h2 id="methode-title" className="h2 reveal max-w-[15ch] md:col-span-7">
            Votre site en ligne en une à deux semaines
          </h2>
          <div className="reveal md:col-span-5">
            <Divider accent className="mb-5 hidden md:block" />
            <p className="text-[hsl(var(--ink-body-on-dark))]">
              Pour l'Essentiel comme pour le Cabinet, à compter de la réception de vos contenus.
            </p>
            {showDetailLink && (
              <div className="mt-4">
                <StudioLink href="/approche" className="text-sm font-semibold text-[hsl(var(--ivory))]">
                  Découvrir notre approche en détail <ArrowRight size={15} aria-hidden />
                </StudioLink>
              </div>
            )}
          </div>
        </StudioGrid>

        <ol role="list" className="mt-16 grid gap-0 lg:grid-cols-5">
          {STEPS.map((s, i) => (
            <li
              key={s.t}
              className="reveal relative border-l border-[hsl(var(--ivory)/.18)] pb-10 pl-6 lg:border-l-0 lg:border-t lg:pl-0 lg:pr-6 lg:pt-8"
            >
              <span
                aria-hidden
                className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-[hsl(var(--lueur))] lg:-top-[5px] lg:left-0"
              />
              <p className="display text-6xl text-[hsl(var(--ivory)/.16)]">{i + 1}</p>
              <p className="mono mt-3 text-[hsl(var(--ink-muted-on-dark))]">{s.when}</p>
              <h3 className="mt-2 text-xl font-semibold">
                {s.t}{' '}
                {s.pay && (
                  <span className="mono ml-1 whitespace-nowrap rounded-full border border-current/30 px-2 py-0.5 align-middle text-[0.65rem]">
                    {s.pay}
                  </span>
                )}
              </h3>
              <p className="mt-3 leading-relaxed text-[hsl(var(--ink-body-on-dark))]">{s.p}</p>
            </li>
          ))}
        </ol>
      </div>
    </Surface>
  );
}
