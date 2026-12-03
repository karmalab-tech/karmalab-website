import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { KLIconButton } from './KLIconButton';
import { IconChevronLeft, IconChevronRight, IconClose } from './Icons';

export interface LightboxImage {
  src: string;
  alt: string;
}

interface LightboxProps {
  images: LightboxImage[];
  /** Index of the open image, or null when closed */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}

/**
 * Full-screen gallery of a project's images.
 * Keyboard: ← / → to move (wraps around), Escape to close. Swipe on touch.
 * Focus moves into the dialog on open and back to the clicked image on close.
 */
export const Lightbox = ({ images, index, onChange, onClose }: LightboxProps) => {
  const open = index !== null;
  const many = images.length > 1;
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const go = (step: number) => {
    if (index === null) return;
    onChange((index + step + images.length) % images.length);
  };

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      returnFocus.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && many) go(1);
      else if (e.key === 'ArrowLeft' && many) go(-1);
      else return;
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });

  // Preload the neighbours so moving through the gallery is instant.
  useEffect(() => {
    if (index === null || !many) return;
    for (const step of [1, -1]) {
      const img = new Image();
      img.src = images[(index + step + images.length) % images.length].src;
    }
  }, [index, images, many]);

  if (!mounted || !open) return null;
  const current = images[index];

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${images.length}`}
      tabIndex={-1}
      className="fixed inset-0 z-95 flex flex-col bg-kl-black outline-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null || !many) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-[clamp(16px,3vw,36px)] py-4">
        <span className="font-sans font-light text-kl-fog text-[16px] tabular-nums" aria-hidden>
          {index + 1} / {images.length}
        </span>
        <KLIconButton onClick={onClose} accent="pink" size={44} title="Close (Esc)">
          <IconClose size={18} stroke={2.2} />
        </KLIconButton>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-[clamp(16px,6vw,96px)] pb-[clamp(16px,4vh,48px)]"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          className="block max-h-full max-w-full object-contain"
        />

        {many && (
          <>
            <div className="absolute left-[clamp(8px,1.5vw,24px)] top-1/2 -translate-y-1/2 max-sm:hidden">
              <KLIconButton
                onClick={() => go(-1)}
                accent="lime"
                size={48}
                title="Previous image (←)"
              >
                <IconChevronLeft size={20} stroke={2} />
              </KLIconButton>
            </div>
            <div className="absolute right-[clamp(8px,1.5vw,24px)] top-1/2 -translate-y-1/2 max-sm:hidden">
              <KLIconButton onClick={() => go(1)} accent="lime" size={48} title="Next image (→)">
                <IconChevronRight size={20} stroke={2} />
              </KLIconButton>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
};
