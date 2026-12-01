import { useEffect, useRef, useState } from 'react';
import { KLIconButton } from './KLIconButton';
import { IconChevronLeft, IconChevronRight } from './Icons';

export interface CarouselImage {
  src: string;
  alt: string;
}

/**
 * Scroll-snap slider (swipe, trackpad and arrow keys work natively).
 * One image renders as a plain still; several get prev/next buttons and
 * a thin position indicator.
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
        className="kl-snap flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden bg-kl-black"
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
              className="absolute inset-0 w-full h-full object-contain"
            />
          </figure>
        ))}
      </div>

      {many && (
        <div className="mt-5 flex items-center justify-between gap-6 px-6 md:px-12">
          <div className="flex items-center gap-1.5" aria-hidden>
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                onClick={() => go(i)}
                className="h-0.5 w-8 cursor-pointer border-0 p-0 transition-colors duration-300"
                style={{ background: i === active ? 'var(--kl-bone)' : 'var(--kl-steel)' }}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <KLIconButton
              onClick={() => go(active - 1)}
              accent="lime"
              size={44}
              title="Previous image"
            >
              <IconChevronLeft size={18} stroke={2} />
            </KLIconButton>
            <KLIconButton onClick={() => go(active + 1)} accent="lime" size={44} title="Next image">
              <IconChevronRight size={18} stroke={2} />
            </KLIconButton>
          </div>
        </div>
      )}
    </div>
  );
};
