import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { FloatingChrome, DrawerMenu, ContactModal } from './kl/Chrome';
import { HEADER_HEIGHT } from './kl/FloatingChrome';
import { SectionCTA } from './kl/section-components';
import { LazyGridVideo, VideoModal } from './kl/section-components/SectionProjectsGrid';
import { IconPlay } from './kl/Icons';
import { allProjects, projectCategories, type ListedProject } from '../lib/allProjects';

/*
 * Three candidate designs for /projects, built on the same project list
 * (src/lib/allProjects.ts). Previewed at /projects-options/a, b and c.
 */

export type Variant = 'a' | 'b' | 'c';

const VARIANTS: { id: Variant; label: string }[] = [
  { id: 'a', label: 'A · Index' },
  { id: 'b', label: 'B · Grid + filters' },
  { id: 'c', label: 'C · By category' },
];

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

/** Link to the project page, or a button that plays its video in a modal. */
const Open = ({
  p,
  onPlay,
  className,
  children,
  onEnter,
}: {
  p: ListedProject;
  onPlay: (p: ListedProject) => void;
  className?: string;
  children: ReactNode;
  onEnter?: () => void;
}) =>
  p.href ? (
    <a href={p.href} className={className} onMouseEnter={onEnter} onFocus={onEnter}>
      {children}
    </a>
  ) : (
    // A div, not a <button>: a stretched button centres its content vertically.
    <div
      role="button"
      tabIndex={0}
      onClick={() => p.modalVideo && onPlay(p)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (p.modalVideo) onPlay(p);
        }
      }}
      className={`${className ?? ''} cursor-pointer`}
      onMouseEnter={onEnter}
      onFocus={onEnter}
    >
      {children}
    </div>
  );

const Year = ({ p }: { p: ListedProject }) => <>{p.year ?? ''}</>;

/* ------------------------------------------------------------------ A: Index */

const OptionIndex = ({ onPlay }: { onPlay: (p: ListedProject) => void }) => {
  const [active, setActive] = useState(0);
  const current = allProjects[active];
  return (
    <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] gap-12 px-6 md:px-12 pb-24">
      <ol className="list-none m-0 p-0 border-t border-white/14">
        {allProjects.map((p, i) => (
          <li key={p.name} className="border-b border-white/14">
            <Open
              p={p}
              onPlay={onPlay}
              onEnter={() => setActive(i)}
              className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 no-underline max-md:grid-cols-1"
            >
              <span
                className={`font-sans font-light leading-[1.05] tracking-[-0.02em] transition-colors duration-200 ${
                  active === i ? 'text-kl-pink' : 'text-kl-bone'
                }`}
                style={{ fontSize: 'clamp(26px, 3vw, 44px)' }}
              >
                {p.name}
              </span>
              <span className="font-sans font-light text-kl-fog text-[17px] tabular-nums">
                <Year p={p} />
              </span>
              <span className="font-sans font-light text-kl-fog text-[17px]">{p.line}</span>
              <span className="font-sans font-light text-kl-ash text-[15px] text-right max-md:text-left max-md:order-first max-md:hidden">
                {p.category}
              </span>
              {/* Mobile: a thumbnail under each row instead of the sticky preview */}
              <span
                className="relative col-span-2 mt-3 block overflow-hidden md:hidden"
                style={{ aspectRatio: '16 / 9' }}
              >
                <Media p={p} />
              </span>
            </Open>
          </li>
        ))}
      </ol>

      <div className="hidden md:block">
        <div className="sticky" style={{ top: HEADER_HEIGHT + 24 }}>
          <div className="relative overflow-hidden bg-kl-ink" style={{ aspectRatio: '4 / 5' }}>
            {/* key remounts the media so the hovered project's clip starts */}
            <div key={current.name} className="absolute inset-0">
              <Media p={current} />
            </div>
          </div>
          <p className="mt-4 mb-0 font-sans font-light text-kl-fog text-[17px]">
            {current.name}
            {current.year ? `, ${current.year}` : ''}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------- B: Grid + filters */

const OptionGrid = ({ onPlay }: { onPlay: (p: ListedProject) => void }) => {
  const [filter, setFilter] = useState<string | null>(null);
  const shown = filter ? allProjects.filter((p) => p.categorySlug === filter) : allProjects;
  const chip = (on: boolean) =>
    `px-4 py-2 font-sans text-[15px] border cursor-pointer transition-colors duration-200 ${
      on
        ? 'bg-kl-lime text-black border-kl-lime'
        : 'bg-transparent text-kl-bone border-white/30 hover:border-kl-lime hover:text-kl-lime'
    }`;
  return (
    <div className="px-6 md:px-12 pb-24">
      <div className="flex flex-wrap gap-2 mb-10">
        <button type="button" className={chip(filter === null)} onClick={() => setFilter(null)}>
          All
        </button>
        {projectCategories.map((c) => (
          <button
            key={c.slug}
            type="button"
            className={chip(filter === c.slug)}
            onClick={() => setFilter(c.slug)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="grid gap-x-3 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Open key={p.name} p={p} onPlay={onPlay} className="group block no-underline">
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
              <span className="font-sans font-light text-kl-ash text-[15px] tabular-nums">
                <Year p={p} />
              </span>
            </span>
            <span className="mt-1 block font-sans font-light text-kl-fog text-[16px] leading-snug">
              {p.line}
            </span>
          </Open>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------ C: By category */

const OptionCategories = ({ onPlay }: { onPlay: (p: ListedProject) => void }) => (
  <div className="pb-12">
    {projectCategories.map((c) => {
      const items = allProjects.filter((p) => p.categorySlug === c.slug);
      return (
        <section
          key={c.slug}
          id={c.slug}
          className="grid gap-10 px-6 py-14 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:px-12 md:py-20 border-t border-white/14"
        >
          <div className="md:sticky md:self-start" style={{ top: HEADER_HEIGHT + 40 }}>
            <h2
              className="m-0 font-sans font-light text-kl-bone leading-[1.02] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
            >
              {c.label}
            </h2>
            <p
              className="mt-5 mb-0 font-sans font-light text-kl-fog max-w-[34ch]"
              style={{ fontSize: 'clamp(17px, 1.5vw, 21px)' }}
            >
              {c.copy}
            </p>
            <p className="mt-6 mb-0 font-sans font-light text-kl-bone text-[16px]">
              {c.tags.join(', ')}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {items.map((p, i) => (
              <Open
                key={p.name}
                p={p}
                onPlay={onPlay}
                className={`group relative block overflow-hidden bg-kl-ink no-underline ${
                  items.length % 2 === 1 && i === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <span className="relative block" style={{ aspectRatio: '16 / 9' }}>
                  <Media p={p} />
                  <span
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,.8) 100%)',
                    }}
                  />
                  <span className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                    <span className="block font-sans font-light text-kl-bone text-[clamp(20px,1.7vw,26px)] leading-tight transition-colors duration-200 group-hover:text-kl-pink">
                      {p.name}
                    </span>
                    <span className="mt-1 block font-sans font-light text-kl-fog text-[15px] leading-snug">
                      {p.line}
                      {p.year ? `, ${p.year}` : ''}
                    </span>
                  </span>
                </span>
              </Open>
            ))}
          </div>
        </section>
      );
    })}
  </div>
);

/* ---------------------------------------------------------------- page shell */

export default function ProjectsOptions({ variant }: { variant: Variant }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [playing, setPlaying] = useState<ListedProject | null>(null);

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

  const Body = { a: OptionIndex, b: OptionGrid, c: OptionCategories }[variant];

  return (
    <>
      <FloatingChrome
        onOpenMenu={() => setMenuOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      <main className="relative z-2" style={{ paddingTop: HEADER_HEIGHT }}>
        <h1
          className="font-sans font-light leading-[1.02] tracking-[-0.03em] text-kl-bone m-0 px-6 pt-12 pb-10 md:px-12 md:pt-16 md:pb-14"
          style={{ fontSize: 'clamp(44px, 7vw, 104px)' }}
        >
          Our projects
        </h1>
        <Body onPlay={setPlaying} />
      </main>

      <SectionCTA onContact={() => setContactOpen(true)} />

      {/* Preview switcher (temporary, for choosing a design) */}
      <nav
        aria-label="Design options"
        className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 bg-black/85 border border-white/14 p-1"
      >
        {VARIANTS.map((v) => (
          <a
            key={v.id}
            href={`/projects-options/${v.id}`}
            className={`px-3 py-2 font-sans text-[14px] no-underline whitespace-nowrap ${
              v.id === variant ? 'bg-kl-lime text-black' : 'text-kl-bone hover:text-kl-lime'
            }`}
          >
            {v.label}
          </a>
        ))}
      </nav>

      <VideoModal
        video={playing?.modalVideo ?? null}
        client={playing?.name ?? null}
        title={playing?.line ?? null}
        onClose={() => setPlaying(null)}
      />
      <DrawerMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenContact={() => setContactOpen(true)}
      />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
