import { ArrowRight } from 'lucide-react';
import { asset, HERO_COPY, LINKS } from '@/content';
import { StudioButtonLink } from '@/components/ui-studio';
import SculptureStage from '@/components/sculpture/SculptureStage';

export function HeroSection() {
  return (
    <section
      className="cab-hero dark-band relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
      aria-labelledby="hero-title"
    >
      <div className="cab-hero-ambient" aria-hidden="true" />
      <div className="wrap relative z-10 grid items-center gap-10 lg:grid-cols-[1.22fr_1fr]">
        <div>
          <div className="cab-hero-signature hero-rise flex items-center gap-3" data-testid="hero-signature">
            <img
              src={asset(HERO_COPY.founderPhoto)}
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded-full object-cover object-[50%_30%] ring-1 ring-[hsl(var(--ivory)/.18)]"
            />
            <div>
              <p className="text-[15px] font-semibold leading-snug text-[hsl(var(--ivory))]">
                {HERO_COPY.founderName}
              </p>
              <p className="text-[14px] font-normal leading-snug text-[hsl(42_20%_70%)]">
                {HERO_COPY.founderRole}
              </p>
            </div>
          </div>

          <h1
            id="hero-title"
            className="display hero-rise mt-7 max-w-[14ch] text-[clamp(2.85rem,7.2vw,6.4rem)]"
          >
            {HERO_COPY.titleMain}
            <span className="lueur">{HERO_COPY.titleAccent}</span>
          </h1>

          <p className="cab-hero-intro hero-rise mt-7 max-w-xl text-lg leading-relaxed text-[hsl(42_20%_80%)]">
            {HERO_COPY.intro}
          </p>

          <div className="cab-hero-actions hero-rise mt-8 flex flex-wrap gap-3">
            <StudioButtonLink href="#reserver" tone="lueur" data-testid="link-hero-book">
              {HERO_COPY.primaryCta} <ArrowRight size={17} className="st-btn__icon" aria-hidden />
            </StudioButtonLink>
            <StudioButtonLink href="/expertises" tone="ghost" data-testid="link-hero-offers">
              {HERO_COPY.secondaryCta}
            </StudioButtonLink>
          </div>

          <p className="cab-hero-delivery hero-rise mt-6 text-[15px] font-normal leading-relaxed text-[hsl(42_20%_66%)]">
            {HERO_COPY.deliveryPrefix}
            <a
              href={LINKS.realisation}
              target="_blank"
              rel="noopener"
              className="underline decoration-[#C69283] underline-offset-4 transition-colors hover:text-[hsl(var(--ivory))]"
            >
              {HERO_COPY.deliveryLinkLabel}
            </a>{' '}
            →
          </p>
        </div>

        <div className="hero-rise mx-auto w-full max-w-[520px]">
          <SculptureStage />
        </div>
      </div>
    </section>
  );
}
