import { HeroSection } from '@/components/sections/HeroSection';
import { DisciplinesStrip } from '@/components/sections/DisciplinesStrip';
import { ManifestoSection } from '@/components/sections/ManifestoSection';
import { DemonstratorsShowcase } from '@/components/demonstrators/DemonstratorsShowcase';
import { ExpertisesHomeSection } from '@/components/sections/ExpertisesHomeSection';
import { ProcessHomeSection } from '@/components/sections/ProcessHomeSection';
import { RealisationHomeSection } from '@/components/sections/RealisationHomeSection';
import { FounderFaqHomeSection } from '@/components/sections/FounderFaqHomeSection';
import Contact from '@/components/Contact';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DisciplinesStrip />
      <ManifestoSection />
      <DemonstratorsShowcase />
      <ExpertisesHomeSection />
      <ProcessHomeSection />
      <RealisationHomeSection />
      <FounderFaqHomeSection />
      <Contact />
    </>
  );
}
