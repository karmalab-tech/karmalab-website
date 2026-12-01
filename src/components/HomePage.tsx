import { Showcase, type ShowcaseItem } from './kl/Showcase';
import {
  SectionWhatWeDo,
  SectionHowItWorks,
  SectionForWho,
  SectionWhoWeAre,
  SectionOpenSource,
  SectionCTA,
} from './kl/Sections';
import { useSiteChrome } from './kl/useSiteChrome';

interface HomePageProps {
  /** Featured projects (2 or 3), from src/content/projects with `featured` set */
  showcase: ShowcaseItem[];
}

export default function HomePage({ showcase }: HomePageProps) {
  const { chrome, openContact } = useSiteChrome();
  return (
    <>
      {chrome}
      <main className="relative">
        <Showcase items={showcase} onContact={openContact} />
        <SectionWhatWeDo />
        <SectionHowItWorks />
        <SectionForWho />
        <SectionWhoWeAre />
        <SectionCTA onContact={openContact} />
        <SectionOpenSource />
      </main>
    </>
  );
}
