import { useEffect, useRef, useState } from 'react';
import { KLIconButton } from './KLIconButton';
import { IconCaretLeft, IconCaretRight } from './Icons';

export interface CarouselImage {
  src: string;
  alt: string;
}

/**
 * Native scroll-snap carousel (swipe, trackpad and keyboard work for free).
 * One image renders as a still; several get droplet arrows and a liquid
 * indicator where the active pill stretches.
 */
export const Carousel = ({ images }: { images: CarouselImage[] }) => {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const many = images.length > 1;

  useEffect(() => {
    const el = track.current;
    if (!el || !many) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { root: el, threshold: 0.6 },
    );
    el.querySelectorAll('[data-index]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [many]);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const n = (i + images.length) % images.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div
      className="relative"
      role={many ? 'region' : undefined}
      aria-roledescription={many ? 'carousel' : undefined}
      aria-label={many ? 'Project images' : undefined}
      onKeyDown={(e) => {
        if (!many) return;
        if (e.key === 'ArrowRight') go(active + 1);
        if (e.key === 'ArrowLeft') go(active - 1);
      }}
    >
      <div
        ref={track}
        tabIndex={many ? 0 : undefined}
        className="kl-snap flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden rounded-[30px] bg-kl-smoke max-md:rounded-[22px]"
      >
        {images.map((img, i) => (
          <figure
            key={img.src}
            data-index={i}
            className="relative m-0 w-full shrink-0 snap-center"
            style={{ aspectRatio: '16 / 9' }}
            aria-roledescription={many ? 'slide' : undefined}
            aria-label={many ? `${i + 1} of ${images.length}` : undefined}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
        ))}
      </div>

      {many && (
        <div className="mt-5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2" aria-hidden>
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                onClick={() => go(i)}
                className="h-2.5 cursor-pointer rounded-full border-0 p-0"
                style={{
                  width: i === active ? 44 : 10,
                  background: i === active ? 'var(--kl-chrome-drop)' : 'rgba(255,255,255,.18)',
                  boxShadow: i === active ? '0 0 14px rgba(251,72,196,.55)' : 'none',
                  transition:
                    'width 700ms cubic-bezier(.34,1.56,.64,1), background 400ms ease, box-shadow 400ms ease',
                }}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <KLIconButton onClick={() => go(active - 1)} size={48} title="Previous image">
              <IconCaretLeft size={18} />
            </KLIconButton>
            <KLIconButton onClick={() => go(active + 1)} size={48} title="Next image">
              <IconCaretRight size={18} />
            </KLIconButton>
          </div>
        </div>
      )}
    </div>
  );
};
