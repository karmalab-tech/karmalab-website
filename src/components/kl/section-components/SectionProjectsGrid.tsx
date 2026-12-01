import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { Project } from '../../../data/projects';
import { KLIconButton } from '../KLIconButton';
import { IconClose } from '../Icons';
import { useVideoQuality, resolveVideoSrc } from '../../../lib/videoQuality';
import { ripple } from '../../../lib/liquid';

interface ProjectsGridProps {
  projects: Project[];
}

type GridLayout = 'single' | 'double' | 'triple' | 'eight';

function getLayout(count: number): GridLayout {
  if (count === 1) return 'single';
  if (count === 2) return 'double';
  if (count === 3) return 'triple';
  return 'eight';
}

/** Returns ordered cells (null = blank placeholder) for the given layout. */
function buildCells(projects: Project[], layout: GridLayout): Array<Project | null> {
  switch (layout) {
    case 'single':
      return [projects[0]];
    case 'double':
      return [projects[0], projects[1]];
    case 'triple':
      // 2-col grid, 3 rows — alternating left / right / left
      // Row 1: [p0, blank]  Row 2: [blank, p1]  Row 3: [p2, blank]
      return [projects[0], null, null, projects[1], projects[2], null];
    case 'eight': {
      const [p0, p1, p2, p3, p4, p5, p6, p7] = projects;
      const _ = null;
      // Fixed editorial patterns per project count
      // prettier-ignore
      switch (projects.length) {
        case 4: return [p0, _,  _,  p1, p2, _,  _,  p3]; // L / R / L / R
        case 5: return [p0, p1, p2, _,  _,  p3, p4, _];  // full / L / R / L
        case 6: return [p0, p1, p2, _,  _,  p3, p4, p5]; // full / L / R / full
        case 7: return [p0, p1, p2, p3, p4, p5, p6, _];  // full grid, last cell empty
        default: return [p0, p1, p2, p3, p4, p5, p6, p7]; // 8: full grid
      }
    }
  }
}

function getGridCols(layout: GridLayout): string {
  switch (layout) {
    case 'single':
      return '1fr';
    case 'double':
      return '1fr';
    case 'triple':
      return 'repeat(2, 1fr)';
    case 'eight':
      return 'repeat(2, 1fr)';
  }
}

interface VideoModalProps {
  video: Project['video'] | null;
  client: string | null;
  title: string | null;
  onClose: () => void;
}

const VideoModal = ({ video, client, title, onClose }: VideoModalProps) => {
  const quality = useVideoQuality();
  const src = video ? resolveVideoSrc(video, quality) : null;

  useEffect(() => {
    if (!src) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [src, onClose]);

  // Portals only exist in the browser: render nothing until mounted so the
  // server HTML and the first client render match.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0"
        style={{
          background: 'rgba(5,5,6,.9)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          opacity: src ? 1 : 0,
          pointerEvents: src ? 'auto' : 'none',
          transition: 'opacity 320ms cubic-bezier(.22,1,.36,1)',
          zIndex: 92,
        }}
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Project video"
        className="fixed top-1/2 left-1/2"
        style={{
          transform: `translate(-50%, -50%) scale(${src ? 1 : 0.96})`,
          opacity: src ? 1 : 0,
          pointerEvents: src ? 'auto' : 'none',
          transition:
            'opacity 320ms cubic-bezier(.22,1,.36,1), transform 420ms cubic-bezier(.22,1,.36,1)',
          zIndex: 200,
          width: 'min(1100px, 94vw)',
        }}
      >
        {/* Close button sits above the video */}
        <div className="flex justify-end mb-3">
          <KLIconButton onClick={onClose} size={44} title="Close video">
            <IconClose size={18} stroke={2.2} />
          </KLIconButton>
        </div>

        {/* Video — aspect-ratio container ensures correct size even before/after load */}
        <div
          className="relative w-full rounded-[28px] overflow-hidden bg-kl-void"
          style={{ aspectRatio: '16 / 9', boxShadow: '0 40px 120px rgba(0,0,0,.8)' }}
        >
          <video
            key={src ?? ''}
            src={src ?? undefined}
            autoPlay
            playsInline
            controls
            className="absolute inset-0 w-full h-full block"
          />
        </div>
        {client || title ? (
          <div className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-1">
            {client && (
              <div className="kl-display kl-chrome-text text-[clamp(30px,3.4vw,48px)]">
                {client}
              </div>
            )}
            {title && <div className="text-[17px] text-kl-fog">{title}</div>}
          </div>
        ) : null}
      </div>
    </>,
    document.body,
  );
};

/**
 * Grid-cell background video. Stays unmounted (nothing fetched) until it scrolls near
 * the viewport, then loads the encode matching the current network quality and
 * plays/pauses as it enters/leaves view — so a page with a dozen clips never
 * downloads more than what's actually on (or about to be on) screen.
 */
const LazyGridVideo = ({ video }: { video: Project['video'] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [inView, setInView] = useState(false);
  const quality = useVideoQuality();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setHasEntered(true);
      },
      { rootMargin: '300px 0px', threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (inView) el.play().catch(() => {});
    else el.pause();
  }, [inView, hasEntered]);

  return (
    <div ref={containerRef} className="absolute inset-0">
      {hasEntered && (
        <video
          ref={videoRef}
          src={resolveVideoSrc(video, quality)}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover block pointer-events-none"
        />
      )}
    </div>
  );
};

export const SectionProjectsGrid = ({ projects }: ProjectsGridProps) => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const activeVideo = activeProject?.modalVideo ?? activeProject?.video ?? null;

  const layout = getLayout(projects.length);
  const gridCells = buildCells(projects, layout);

  return (
    <>
      <section aria-label="Projects" className="relative">
        <div
          className="grid gap-2 p-2 [grid-template-columns:1fr] md:[grid-template-columns:var(--grid-cols)]"
          style={{ '--grid-cols': getGridCols(layout) } as React.CSSProperties}
        >
          {gridCells.map((cell, i) => {
            if (!cell) {
              return (
                <div
                  key={i}
                  aria-hidden
                  className="hidden md:block"
                  style={{ aspectRatio: '16 / 9' }}
                />
              );
            }
            const toPage = Boolean(cell.page);
            const clickable = toPage || Boolean(cell.modal && cell.video);
            const label = [cell.client, cell.title].filter(Boolean).join(', ');
            const inner = (
              <>
                <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]">
                  {cell.video && <LazyGridVideo video={cell.video} />}
                </div>
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: 'linear-gradient(180deg, rgba(5,5,6,0) 45%, rgba(5,5,6,.85) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-4 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 max-md:translate-y-0 max-md:opacity-100 md:p-5">
                  <span className="kl-display kl-chrome-text kl-on-media text-[clamp(24px,2.2vw,34px)]">
                    {cell.client}
                  </span>
                </div>
              </>
            );
            const cls =
              'group relative block overflow-hidden rounded-[22px] bg-kl-smoke no-underline outline-none focus-visible:ring-2 focus-visible:ring-kl-pink';
            const style = { aspectRatio: '16 / 9' } as React.CSSProperties;
            const onEnter = (e: React.MouseEvent<HTMLElement>) =>
              ripple(e.currentTarget.firstElementChild as HTMLElement);
            if (toPage) {
              return (
                <a
                  key={i}
                  href={`/projects/${cell.page}`}
                  aria-label={label}
                  className={cls}
                  style={style}
                  onMouseEnter={onEnter}
                >
                  {inner}
                </a>
              );
            }
            return (
              <div
                key={i}
                onClick={() => clickable && setActiveProject(cell)}
                onMouseEnter={onEnter}
                aria-label={clickable ? `Play ${label}` : undefined}
                role={clickable ? 'button' : undefined}
                tabIndex={clickable ? 0 : undefined}
                onKeyDown={(e) => {
                  if (clickable && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setActiveProject(cell);
                  }
                }}
                className={cls}
                style={{ ...style, cursor: clickable ? 'pointer' : 'default' }}
              >
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      <VideoModal
        video={activeVideo}
        client={activeProject?.client ?? null}
        title={activeProject?.title ?? ''}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
};
