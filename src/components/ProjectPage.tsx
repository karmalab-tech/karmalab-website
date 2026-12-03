import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import type { ReactNode } from 'react';
import { DrawerMenu, ContactModal } from './kl/Chrome';
import { HeaderBar } from './kl/HeaderBar';
import { Lightbox } from './kl/Lightbox';
import { HEADER_HEIGHT } from './kl/HeaderBar';
import { SectionCTA } from './kl/section-components';
import { KLButton } from './kl/KLButton';
import { IconArrowLeft, IconArrowUpRight } from './kl/Icons';

export interface ProjectImage {
  src: string;
  alt: string;
}

interface ProjectPageProps {
  title: string;
  /** Short line under the title */
  summary?: string;
  link?: { href: string; label: string };
  images: ProjectImage[];
  /** The project text, rendered from the Markdown file */
  children?: ReactNode;
}

const GAP = 12; // px between images
const COL_GAP = 48; // px between the text and the images
const MIN_TEXT = 0.34; // text column share, bounds
const MAX_TEXT = 0.6;
const STEP = 0.02;

/** Rows of 1, 2, 1, 2… images. A pair with a single image left becomes a full row. */
function toRows<T>(images: T[]): T[][] {
  const rows: T[][] = [];
  let i = 0;
  let size = 1;
  while (i < images.length) {
    rows.push(images.slice(i, i + size));
    i += size;
    size = size === 1 ? 2 : 1;
  }
  return rows;
}

/**
 * Sticky offset for a column: below the header, or, when the column is taller than
 * the viewport, pinned by its bottom so its end is reachable.
 */
function stickyTop(el: HTMLElement | null) {
  if (!el) return HEADER_HEIGHT;
  const room = window.innerHeight - HEADER_HEIGHT;
  return HEADER_HEIGHT + Math.min(0, room - el.offsetHeight);
}

export default function ProjectPage({ title, summary, link, images, children }: ProjectPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [viewing, setViewing] = useState<number | null>(null);
  const [split, setSplit] = useState((MIN_TEXT + MAX_TEXT) / 2);
  const gridRef = useRef<HTMLDivElement>(null);
  const [tops, setTops] = useState({ text: HEADER_HEIGHT, images: HEADER_HEIGHT });

  const textRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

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

  /*
   * Balance the columns by measuring: try each text share in the allowed range on the
   * live layout (a widening text column shortens both columns, so there is no simple
   * direction to search), keep the one with the smallest height difference.
   */
  const balance = useCallback(() => {
    const grid = gridRef.current;
    const text = textRef.current;
    const imgs = imagesRef.current;
    if (!grid || !text || !imgs) return;
    if (window.matchMedia('(min-width: 768px)').matches) {
      let best = split;
      let bestDiff = Infinity;
      for (let s = MIN_TEXT; s <= MAX_TEXT + 1e-6; s += STEP) {
        grid.style.gridTemplateColumns = `${s}fr ${1 - s}fr`;
        const diff = Math.abs(text.offsetHeight - imgs.offsetHeight);
        if (diff < bestDiff - 1) {
          bestDiff = diff;
          best = s;
        }
      }
      // React only rewrites the style when `split` changes, so set the winner here too.
      grid.style.gridTemplateColumns = `${best}fr ${1 - best}fr`;
      setSplit(best);
    }
    const next = { text: stickyTop(text), images: stickyTop(imgs) };
    setTops((prev) => (prev.text === next.text && prev.images === next.images ? prev : next));
  }, [split]);

  const balanceRef = useRef(balance);
  balanceRef.current = balance;

  useLayoutEffect(() => {
    balanceRef.current();
    let t: ReturnType<typeof setTimeout>;
    const later = () => {
      clearTimeout(t);
      t = setTimeout(() => balanceRef.current(), 150);
    };
    window.addEventListener('resize', later);
    window.addEventListener('load', later);
    document.fonts?.ready.then(later);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', later);
      window.removeEventListener('load', later);
    };
  }, []);

  // Sticky offsets depend on the final column heights.
  useLayoutEffect(() => {
    const next = { text: stickyTop(textRef.current), images: stickyTop(imagesRef.current) };
    setTops((prev) => (prev.text === next.text && prev.images === next.images ? prev : next));
  }, [split]);

  const openContact = () => {
    if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'click_contact');
    }
    setContactOpen(true);
  };

  const external = link && /^https?:\/\//.test(link.href);

  return (
    <>
      <HeaderBar onOpenMenu={() => setMenuOpen(true)} onOpenContact={openContact} />

      <main className="relative z-2" style={{ paddingTop: HEADER_HEIGHT }}>
        <div
          ref={gridRef}
          className="flex flex-col px-6 pt-10 pb-24 md:grid md:items-start md:px-12 md:pt-14"
          style={{
            gridTemplateColumns: `${split}fr ${1 - split}fr`,
            columnGap: COL_GAP,
          }}
        >
          {/* Text column. On mobile its two blocks sit around the images (display: contents). */}
          <div ref={textRef} className="max-md:contents md:sticky" style={{ top: tops.text }}>
            <header className="order-1">
              <a
                href="/new_projects"
                className="inline-flex items-center gap-2 font-sans font-light tracking-tight text-kl-fog no-underline mb-8 transition-colors duration-180 hover:text-kl-pink"
                style={{ fontSize: 18 }}
              >
                <IconArrowLeft size={16} stroke={2} /> All projects
              </a>

              <h1
                className="font-sans font-light leading-[1.02] tracking-[-0.03em] text-kl-bone m-0"
                style={{ fontSize: 'clamp(40px, 5vw, 80px)' }}
              >
                {title}
              </h1>

              {summary && (
                <p
                  className="mt-5 mb-0 font-sans font-light text-kl-fog leading-snug"
                  style={{ fontSize: 'clamp(18px, 1.6vw, 22px)' }}
                >
                  {summary}
                </p>
              )}

              {link && (
                <div className="mt-8">
                  <KLButton size="lg" href={link.href} target={external ? '_blank' : undefined}>
                    {link.label} <IconArrowUpRight size={16} />
                  </KLButton>
                </div>
              )}
            </header>

            {children && (
              <div className="kl-prose order-3 mt-12 max-w-none md:mt-14 md:pb-4">{children}</div>
            )}
          </div>

          {/* Image column: rows of 1, 2, 1… */}
          <div
            ref={imagesRef}
            className="order-2 mt-10 flex flex-col md:sticky md:mt-0"
            style={{ top: tops.images, gap: GAP }}
          >
            {toRows(images.map((img, n) => ({ ...img, n }))).map((row, r) => (
              <div
                key={r}
                className="grid"
                style={{ gridTemplateColumns: `repeat(${row.length}, 1fr)`, gap: GAP }}
              >
                {row.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setViewing(img.n)}
                    aria-label={`Open image ${img.n + 1} of ${images.length}${img.alt ? `: ${img.alt}` : ''}`}
                    className="group block w-full cursor-zoom-in overflow-hidden border-0 bg-kl-ink p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kl-lime"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading={r === 0 && i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="block w-full object-cover transition-[transform,filter] duration-500 ease-out group-hover:scale-[1.02] group-hover:brightness-110"
                      style={{ aspectRatio: '16 / 9' }}
                    />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </main>

      <Lightbox
        images={images}
        index={viewing}
        onChange={setViewing}
        onClose={() => setViewing(null)}
      />

      <SectionCTA onContact={openContact} />

      <DrawerMenu open={menuOpen} onClose={() => setMenuOpen(false)} onOpenContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
