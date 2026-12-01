import { useEffect, useState } from 'react';

/*
 * Mercury ripple: briefly runs the shared #kl-ripple SVG filter (defined in
 * Layout.astro) over an element, so media wobbles like liquid metal when
 * touched. One element at a time; skipped for reduced motion and on Safari,
 * whose support for SVG filters on HTML/video content is unreliable.
 */
let raf = 0;
let active: HTMLElement | null = null;

function rippleUnsupported(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}

export function ripple(el: HTMLElement | null, peak = 24, duration = 1100) {
  if (!el || rippleUnsupported()) return;
  const map = document.querySelector('#kl-ripple feDisplacementMap');
  if (!map) return;
  if (active && active !== el) active.style.filter = '';
  cancelAnimationFrame(raf);
  active = el;
  el.style.filter = 'url(#kl-ripple)';
  const start = performance.now();
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    // a swell that settles: rises fast, decays with a little overshoot
    const v = Math.sin(Math.PI * p) * (1 - 0.35 * p) * peak;
    map.setAttribute('scale', v.toFixed(2));
    if (p < 1) {
      raf = requestAnimationFrame(tick);
    } else {
      map.setAttribute('scale', '0');
      el.style.filter = '';
      active = null;
    }
  };
  raf = requestAnimationFrame(tick);
}

/**
 * True once the page has scrolled past `px`. Uses an IntersectionObserver on a
 * sentinel, so nothing runs on every scroll frame.
 */
export function useScrolledPast(px: number): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = `position:absolute;top:${px}px;left:0;width:1px;height:1px;pointer-events:none;`;
    document.body.appendChild(sentinel);
    const io = new IntersectionObserver(([entry]) => {
      setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    io.observe(sentinel);
    return () => {
      io.disconnect();
      sentinel.remove();
    };
  }, [px]);
  return past;
}

/** Closes menus/modals on Escape. */
export function useEscape(onEscape: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onEscape();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onEscape]);
}
