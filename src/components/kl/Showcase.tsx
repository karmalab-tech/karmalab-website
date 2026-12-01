import { useEffect, useRef, useState } from 'react';
import type { VideoSources } from '../../data/projects';
import { useVideoQuality, resolveVideoSrc } from '../../lib/videoQuality';
import { ripple } from '../../lib/liquid';
import { KLButton } from './KLButton';
import { IconArrowRight } from './Icons';

export interface ShowcaseItem {
  slug: string;
  title: string;
  date?: string;
  summary?: string;
  poster: string;
  video?: string | VideoSources;
}

interface ShowcaseProps {
  items: ShowcaseItem[];
  onContact: () => void;
}

/** Muted loop that only plays while on screen. */
const PanelVideo = ({ video, poster }: { video?: string | VideoSources; poster: string }) => {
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
    return <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />;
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
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
};

/**
 * Home hero: the 2 or 3 featured projects as liquid panels. Hovering a panel
 * makes it swell and the others give way; its title grows with it because
 * the type is sized in container units.
 */
export const Showcase = ({ items, onContact }: ShowcaseProps) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);

  const grow = (i: number) => {
    if (hovered === null) return i === 0 ? 1.65 : 1;
    return hovered === i ? 2.3 : 1;
  };

  return (
    <section id="work" aria-label="Selected projects" className="relative">
      <div
        className="flex h-[calc(100dvh-108px)] min-h-[560px] gap-2.5 px-2.5 pt-2.5 max-md:h-auto max-md:min-h-0 max-md:flex-col max-md:pt-[84px]"
        onMouseLeave={() => setHovered(null)}
      >
        {items.map((p, i) => (
          <a
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="group relative block min-w-0 overflow-hidden rounded-[30px] bg-kl-smoke no-underline max-md:h-[62svh] max-md:flex-none! max-md:rounded-[24px]"
            style={{
              flexGrow: grow(i),
              flexBasis: 0,
              containerType: 'inline-size',
              transition: 'flex-grow 950ms cubic-bezier(.34,1.25,.64,1)',
            }}
            onMouseEnter={() => {
              setHovered(i);
              ripple(mediaRefs.current[i]);
            }}
            onFocus={() => setHovered(i)}
          >
            <div
              ref={(el) => {
                mediaRefs.current[i] = el;
              }}
              className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
            >
              <PanelVideo video={p.video} poster={p.poster} />
            </div>
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(5,5,6,.35) 0%, rgba(5,5,6,0) 22%, rgba(5,5,6,0) 48%, rgba(5,5,6,.88) 100%)',
              }}
            />
            {/* inner rim, like light caught on the edge of a droplet */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[inherit] transition-shadow duration-700"
              style={{
                boxShadow:
                  hovered === i
                    ? 'inset 0 0 0 1.5px rgba(251,72,196,.75), inset 0 -40px 80px -40px rgba(251,72,196,.45)'
                    : 'inset 0 0 0 1px rgba(255,255,255,.09)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 p-[clamp(20px,2.4vw,36px)]">
              <h2
                className="kl-display kl-chrome-text kl-on-media m-0 [text-wrap:balance]"
                style={{ fontSize: 'clamp(34px, 10.5cqi, 116px)' }}
              >
                {p.title}
              </h2>
              <div className="mt-3 flex items-baseline gap-4 text-[clamp(14px,1.1vw,17px)] text-kl-fog">
                {p.date && <span className="shrink-0 font-semibold text-kl-bone">{p.date}</span>}
                {p.summary && (
                  <span className="min-w-0 truncate opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-md:whitespace-normal max-md:opacity-100">
                    {p.summary}
                  </span>
                )}
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="flex h-[108px] items-center gap-6 px-[clamp(20px,3vw,40px)] max-md:h-auto max-md:flex-col max-md:items-start max-md:gap-3 max-md:py-8">
        <KLButton size="lg" href="/projects">
          All projects <IconArrowRight size={16} />
        </KLButton>
        <KLButton variant="text" size="lg" onClick={onContact}>
          or get in touch
        </KLButton>
      </div>
    </section>
  );
};
