import { useState, useEffect } from 'react';
import { Showcase, type ShowcaseItem } from './kl/Showcase';
import { FloatingChrome, DrawerMenu, ContactModal } from './kl/Chrome';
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

export default function HomePage({ showcase }: HomePageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.3);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
      <FloatingChrome
        onOpenMenu={() => setMenuOpen(true)}
        onOpenContact={openContact}
        scrolled={scrolled}
      />

      <main style={{ position: 'relative' }}>
        <Showcase items={showcase} onContact={openContact} />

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
