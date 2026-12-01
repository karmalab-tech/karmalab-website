import { useEffect, useRef, useState } from 'react';
import type { VideoSources } from '../../data/projects';
import { useVideoQuality, resolveVideoSrc } from '../../lib/videoQuality';
import { KLButton } from './KLButton';
import { VideoModal } from './section-components/SectionProjectsGrid';
import { IconArrowRight } from './Icons';

export interface ShowcaseItem {
  slug: string;
  title: string;
  date?: string;
  summary?: string;
  poster: string;
  video?: string | VideoSources;
  /** false: no project page, clicking plays `modalVideo` (or `video`) in a modal */
  hasPage: boolean;
  /** CSS object-position for the poster image */
  posterPosition?: string;
  modalVideo?: string | VideoSources;
}

interface ShowcaseProps {
  items: ShowcaseItem[];
  onContact: () => void;
}

/** Muted loop that only plays while on screen. */
const PanelVideo = ({
  video,
  poster,
  posterPosition,
}: {
  video?: string | VideoSources;
  poster: string;
  posterPosition?: string;
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  const quality = useVideoQuality();

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!video) {
    return (
      <img
        src={poster}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: posterPosition }}
      />
    );
  }
  return (
    <video
      ref={ref}
      src={resolveVideoSrc(video, quality)}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
};

/**
 * Home hero: the 2 or 3 featured projects side by side. The hovered panel
 * widens and the others make room; its title scales with the panel.
 */
export const Showcase = ({ items, onContact }: ShowcaseProps) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const [playing, setPlaying] = useState<ShowcaseItem | null>(null);

  const grow = (i: number) => {
    if (hovered === null) return i === 0 ? 1.6 : 1;
    return hovered === i ? 2.2 : 1;
  };

  return (
    <section id="work" aria-label="Selected projects" className="relative bg-kl-black">
      <div
        className="flex gap-0.75 h-[calc(100dvh-120px)] min-h-[520px] max-md:flex-col max-md:h-auto max-md:min-h-0 max-md:pt-24"
        onMouseLeave={() => setHovered(null)}
      >
        {items.map((p, i) => (
          <a
            key={p.slug}
            href={p.hasPage ? `/projects/${p.slug}` : '#'}
            role={p.hasPage ? undefined : 'button'}
            aria-label={p.hasPage ? undefined : `Play ${p.title}`}
            onClick={(e) => {
              if (p.hasPage) return;
              e.preventDefault();
              setPlaying(p);
            }}
            className="group relative block min-w-0 overflow-hidden bg-kl-black no-underline max-md:h-[60svh] max-md:flex-none!"
            style={{
              flexGrow: grow(i),
              flexBasis: 0,
              containerType: 'inline-size',
              transition: 'flex-grow 800ms cubic-bezier(.22,1,.36,1)',
            }}
            onMouseEnter={() => setHovered(i)}
            onFocus={() => setHovered(i)}
          >
            <div
              className="absolute inset-0 transition-[filter] duration-300"
              style={{
                filter:
                  hovered === i ? 'brightness(1) saturate(1)' : 'brightness(0.8) saturate(0.8)',
              }}
            >
              <PanelVideo video={p.video} poster={p.poster} posterPosition={p.posterPosition} />
            </div>
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0,0,0,.45) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,.85) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 p-[clamp(20px,2.6vw,40px)]">
              <h2
                className="m-0 font-sans font-light text-kl-bone leading-[1.02] [text-wrap:balance]"
                style={{ fontSize: 'clamp(30px, 9cqi, 88px)', letterSpacing: '-0.03em' }}
              >
                {p.title}
              </h2>
              <div className="mt-3 flex items-baseline gap-4 font-sans font-light text-kl-fog text-[clamp(15px,1.15vw,18px)]">
                {p.date && <span className="shrink-0 text-kl-bone">{p.date}</span>}
                {p.summary && (
                  <span className="min-w-0 truncate opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-md:whitespace-normal max-md:opacity-100">
                    {p.summary}
                  </span>
                )}
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="flex items-center gap-5 h-[120px] px-[clamp(24px,6vw,96px)] max-md:h-auto max-md:flex-col max-md:items-start max-md:gap-2.5 max-md:py-10 max-md:px-6">
        <KLButton size="lg" href="/projects">
          All projects <IconArrowRight size={16} />
        </KLButton>
        <KLButton variant="text" size="lg" onClick={onContact}>
          or get in touch <IconArrowRight size={14} />
        </KLButton>
      </div>

      <VideoModal
        video={playing ? (playing.modalVideo ?? playing.video ?? null) : null}
        client={playing?.title ?? null}
        title={playing?.summary ?? null}
        onClose={() => setPlaying(null)}
      />
    </section>
  );
};
