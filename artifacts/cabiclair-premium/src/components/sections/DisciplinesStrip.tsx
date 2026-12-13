import { ArrowRight } from 'lucide-react';
import { DISCIPLINES, LINKS } from '@/content';
import { StudioGrid, Surface } from '@/components/ui-studio';

export function DisciplinesStrip() {
  return (
    <>
      <Surface as="section" tone="anthracite" aria-label="Disciplines accompagnées" className="border-y border-[hsl(var(--hairline-dark))]">
        <div className="wrap py-5">
          <StudioGrid className="items-center">
            <p className="text-[14px] text-[hsl(var(--ink-muted-on-dark))] md:col-span-3">
              Pour les métiers du soin et de l'accompagnement
            </p>
            <ul
              role="list"
              className="grid grid-cols-2 items-center gap-x-4 gap-y-3 text-sm font-medium text-[hsl(var(--ivory)/.9)] md:col-span-9 md:flex md:flex-wrap md:justify-end md:gap-x-6 md:gap-y-2"
            >
              {DISCIPLINES.map((discipline) => (
                <li
                  key={discipline}
                  className={`inline-flex items-start gap-2.5 ${discipline.startsWith('Et autres') ? 'col-span-2' : ''}`}
                >
                  <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--lueur))]" />
                  <span>{discipline}</span>
                </li>
              ))}
            </ul>
          </StudioGrid>
        </div>
      </Surface>

      <section aria-label="Mini-audit gratuit" className="bg-[hsl(var(--lueur))] text-[hsl(var(--ink))]">
        <div className="wrap flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
          <p className="text-[0.95rem]">
            <strong>Mini-audit gratuit</strong> · Vous avez déjà un site&nbsp;? Je vous envoie les 5 corrections prioritaires&nbsp;: conformité, mobile, réservation.
          </p>
          <a
            href={LINKS.audit}
            className="inline-flex shrink-0 items-center gap-2 text-[0.95rem] font-semibold underline underline-offset-4 transition-opacity hover:opacity-80"
            data-testid="link-audit"
          >
            Demander mon mini-audit <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </section>
    </>
  );
}
