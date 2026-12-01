import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { FloatingChrome, DrawerMenu, ContactModal } from './kl/Chrome';
import { SectionCTA } from './kl/section-components';
import { KLButton } from './kl/KLButton';
import { Carousel, type CarouselImage } from './kl/Carousel';
import { IconArrowLeft, IconArrowUpRight } from './kl/Icons';

interface ProjectPageProps {
  title: string;
  date?: string;
  link?: { href: string; label: string };
  images: CarouselImage[];
  /** The project text, rendered from the Markdown file */
  children?: ReactNode;
}

export default function ProjectPage({ title, date, link, images, children }: ProjectPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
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

  const external = link && /^https?:\/\//.test(link.href);

  return (
    <>
      <FloatingChrome
        onOpenMenu={() => setMenuOpen(true)}
        onOpenContact={openContact}
        scrolled={scrolled}
      />

      <main className="relative z-2">
        <header className="px-6 pt-28 pb-10 md:px-12 md:pt-36 md:pb-14">
          <a
            href="/projects"
            className="inline-flex items-center gap-2 font-sans font-light tracking-tight text-kl-fog no-underline mb-10 transition-colors duration-180 hover:text-kl-pink"
            style={{ fontSize: 20 }}
          >
            <IconArrowLeft size={16} stroke={2} /> All projects
          </a>

          <h1
            className="font-sans font-light leading-[1.02] tracking-[-0.03em] text-kl-bone m-0"
            style={{ fontSize: 'clamp(40px, 7vw, 96px)' }}
          >
            {title}
          </h1>

          {(date || link) && (
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              {date && (
                <span
                  className="font-sans font-light text-kl-fog"
                  style={{ fontSize: 'clamp(18px, 2vw, 24px)' }}
                >
                  {date}
                </span>
              )}
              {link && (
                <KLButton size="lg" href={link.href} target={external ? '_blank' : undefined}>
                  {link.label} <IconArrowUpRight size={16} />
                </KLButton>
              )}
            </div>
          )}
        </header>

        <Carousel images={images} />

        {children && (
          <article className="px-6 pt-20 pb-24 md:px-12 md:pt-28 grid grid-cols-12 gap-6">
            <div className="kl-prose col-span-7 col-start-5 max-lg:col-span-10 max-lg:col-start-2 max-md:col-span-12 max-md:col-start-1">
              {children}
            </div>
          </article>
        )}
      </main>

      <SectionCTA onContact={openContact} />

      <DrawerMenu open={menuOpen} onClose={() => setMenuOpen(false)} onOpenContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
