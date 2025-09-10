import { AboutHero } from '@/components/about/AboutHero';
import { CompanyStory } from '@/components/about/CompanyStory';
import { TeamSection } from '@/components/about/TeamSection';
import { ValuesSection } from '@/components/about/ValuesSection';

export default function About() {
  return (
    <div className="overflow-hidden">
      <AboutHero />
      <CompanyStory />
      <ValuesSection />
      <TeamSection />
    </div>
  );
}