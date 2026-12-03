import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { DrawerMenu, ContactModal } from './kl/Chrome';
import { HeaderBar } from './kl/HeaderBar';
import { HEADER_HEIGHT } from './kl/HeaderBar';
import { SectionCTA } from './kl/section-components';
import { LazyGridVideo, VideoModal } from './kl/section-components/SectionProjectsGrid';
import { IconPlay } from './kl/Icons';
import { allProjects, projectCategories, type ListedProject } from '../lib/allProjects';

/** Video loop or still, filling its (positioned) parent. */
const Media = ({ p }: { p: ListedProject }) =>
  p.video ? (
    <LazyGridVideo video={p.video} />
  ) : p.image ? (
    <img
      src={p.image}
      alt=""
      loading="lazy"
      className="absolute inset-0 w-full h-full object-cover"
    />
  ) : null;

/** Link to the project page, or (no page) a control that plays its video in a modal. */
const Open = ({
  p,
  onPlay,
  className,
  children,
}: {
  p: ListedProject;
  onPlay: (p: ListedProject) => void;
  className?: string;
  children: ReactNode;
}) =>
  p.href ? (
    <a href={p.href} className={className}>
      {children}
    </a>
  ) : (
    // A div, not a <button>: a stretched button centres its content vertically.
    <div
      role="button"
      tabIndex={0}
      aria-label={`Play ${p.name}`}
      onClick={() => p.modalVideo && onPlay(p)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (p.modalVideo) onPlay(p);
        }
      }}
      className={`${className ?? ''} cursor-pointer`}
    >
      {children}
    </div>
  );

interface ProjectsPageProps {
  /** Category slug to filter on at load (category pages: /projects/<slug>) */
  initialFilter?: string | null;
}

/** /projects: every project as a tile, newest first, filterable by category. */
export default function NewProjectsPage({ initialFilter = null }: ProjectsPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [playing, setPlaying] = useState<ListedProject | null>(null);
  const [filter, setFilter] = useState<string | null>(initialFilter);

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

  // Keep the address in step with the filter, so a filtered view can be shared.
  const choose = (slug: string | null) => {
    setFilter(slug);
    window.history.replaceState(null, '', slug ? `/new_projects/${slug}` : '/new_projects');
  };

  const openContact = () => {
    if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'click_contact');
    }
    setContactOpen(true);
  };

  const shown = filter ? allProjects.filter((p) => p.categorySlug === filter) : allProjects;
  const current = projectCategories.find((c) => c.slug === filter);

  const chip = (on: boolean) =>
    `px-4 py-2 font-sans text-[15px] border cursor-pointer transition-colors duration-200 ${
      on
        ? 'bg-kl-lime text-black border-kl-lime'
        : 'bg-transparent text-kl-bone border-white/30 hover:border-kl-lime hover:text-kl-lime'
    }`;

  return (
    <>
      <HeaderBar onOpenMenu={() => setMenuOpen(true)} onOpenContact={openContact} />

      <main className="relative z-2" style={{ paddingTop: HEADER_HEIGHT }}>
        {/* Title row: the selected category (or "Our projects"), its description on the right */}
        <div className="grid items-end gap-x-12 gap-y-5 px-6 pt-12 pb-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:px-12 md:pt-16 md:pb-14">
          <h1
            className="font-sans font-light leading-[1.02] tracking-[-0.03em] text-kl-bone m-0"
            style={{ fontSize: 'clamp(44px, 7vw, 104px)' }}
          >
            {current ? current.label : 'Our projects'}
          </h1>
          {current && (
            <p
              className="m-0 max-w-[40ch] font-sans font-light text-kl-fog md:pb-3"
              style={{ fontSize: 'clamp(17px, 1.4vw, 20px)' }}
            >
              {current.copy}
            </p>
          )}
        </div>

        <div className="px-6 md:px-12 pb-24">
          <div className="flex flex-wrap gap-2">
            <button type="button" className={chip(filter === null)} onClick={() => choose(null)}>
              All
            </button>
            {projectCategories.map((c) => (
              <button
                key={c.slug}
                type="button"
                className={chip(filter === c.slug)}
                onClick={() => choose(c.slug)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-x-3 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <Open key={p.name} p={p} onPlay={setPlaying} className="group block no-underline">
                <span
                  className="relative block overflow-hidden bg-kl-ink"
                  style={{ aspectRatio: '16 / 9' }}
                >
                  <span className="absolute inset-0 block transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <Media p={p} />
                  </span>
                  {!p.href && p.modalVideo && (
                    <span className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center bg-black/60 text-kl-lime">
                      <IconPlay size={16} />
                    </span>
                  )}
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-4">
                  <span
                    className="font-sans font-light text-kl-bone tracking-[-0.01em] transition-colors duration-200 group-hover:text-kl-pink"
                    style={{ fontSize: 'clamp(22px, 1.8vw, 28px)' }}
                  >
                    {p.name}
                  </span>
                  {p.year && (
                    <span className="font-sans font-light text-kl-ash text-[15px] tabular-nums">
                      {p.year}
                    </span>
                  )}
                </span>
                <span className="mt-1 block font-sans font-light text-kl-fog text-[16px] leading-snug">
                  {p.line}
                </span>
              </Open>
            ))}
          </div>
        </div>
      </main>

      <SectionCTA onContact={openContact} />

      <VideoModal
        video={playing?.modalVideo ?? null}
        client={playing?.name ?? null}
        title={playing?.line ?? null}
        onClose={() => setPlaying(null)}
      />
      <DrawerMenu open={menuOpen} onClose={() => setMenuOpen(false)} onOpenContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
