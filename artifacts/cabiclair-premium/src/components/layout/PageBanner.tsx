import { Divider, EditorialLabel, StudioGrid, Surface } from '@/components/ui-studio';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  accent?: string;
  intro: string;
  titleId: string;
}

export function PageBanner({ eyebrow, title, accent, intro, titleId }: PageBannerProps) {
  return (
    <Surface
      as="section"
      tone="ink"
      className="dark-band overflow-hidden pt-28 pb-16 md:pt-40 md:pb-24"
      aria-labelledby={titleId}
    >
      <div className="wrap relative">
        <span className="cab-banner__mark" aria-hidden>{(accent ?? title).trim().charAt(0)}</span>
        <EditorialLabel className="hero-rise">{eyebrow}</EditorialLabel>
        <StudioGrid className="mt-8 items-end">
          <h1 id={titleId} className="cab-banner__title hero-rise max-w-[16ch] text-[clamp(2.6rem,7vw,5.8rem)] md:col-span-8">
            {title}
            {accent ? <span className="lueur">{accent}</span> : null}
          </h1>
          <div className="hero-rise md:col-span-4">
            <Divider accent className="mb-6 hidden md:block" />
            <p className="cab-banner__intro max-w-2xl text-lg leading-relaxed">{intro}</p>
          </div>
        </StudioGrid>
      </div>
    </Surface>
  );
}
