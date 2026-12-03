import { useState, useEffect } from 'react';
import { Showcase, type ShowcaseItem, type ShowcaseLayout } from './kl/Showcase';
import { DrawerMenu, ContactModal } from './kl/Chrome';
import { HeaderBar } from './kl/HeaderBar';
import {
  SectionWhatWeDo,
  SectionHowItWorks,
  SectionForWho,
  SectionWhoWeAre,
  SectionOpenSource,
  SectionCTA,
} from './kl/Sections';

interface HomePageProps {
  /** Featured projects (2 or 3): project files in src/content/projects with `featured` set */
  showcase: ShowcaseItem[];
}

export default function NewHomePage({ showcase }: HomePageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  // ?home=grid shows the featured projects as a grid instead of the hover panels.
  // Read after mount: the page is static, so the server render is always 'panels'.
  const [layout, setLayout] = useState<ShowcaseLayout>('panels');

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get('home');
    if (value === 'grid') setLayout('grid');
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openContact = () => {
    if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'click_contact');
    }
    setContactOpen(true);
  };

  return (
    <>
      <HeaderBar onOpenMenu={() => setMenuOpen(true)} onOpenContact={openContact} />

      <main style={{ position: 'relative' }}>
        <Showcase items={showcase} onContact={openContact} layout={layout} />

        <div className="relative bg-kl-black" style={{ zIndex: 5 }}>
          <SectionWhatWeDo />
          <SectionHowItWorks />
          <SectionForWho />
          {/* <SectionValues /> */}
          <SectionWhoWeAre />
          <SectionCTA onContact={openContact} />
          <SectionOpenSource />
        </div>
      </main>

      <DrawerMenu open={menuOpen} onClose={() => setMenuOpen(false)} onOpenContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
