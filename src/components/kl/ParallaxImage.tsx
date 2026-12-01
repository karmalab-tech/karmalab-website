import type { CSSProperties } from 'react';

interface ParallaxImageProps {
  src: string;
  alt?: string;
  /** Parallax intensity: 0 = static, 0.1 = subtle, 0.3 = strong (scroll-driven CSS) */
  speed?: number;
  style?: CSSProperties;
  className?: string;
  /** Slow floating (up/down) loop instead of scroll parallax */
  float?: boolean;
}

/** Deterministic pseudo-random per image so floats drift out of sync. */
function seeded(src: string) {
  let h = 0;
  for (let i = 0; i < src.length; i++) h = (h * 31 + src.charCodeAt(i)) | 0;
  const r = (Math.abs(h) % 1000) / 1000;
  return { dur: 8 + r * 9, delay: -r * 10 };
}

/**
 * Chrome render that floats or drifts with scroll. Pure CSS (scroll-driven
 * animations / keyframes), so nothing runs on scroll in JS. Blended with
 * `lighten` because several renders are RGB on a black background.
 */
export const ParallaxImage = ({
  src,
  alt = '',
  speed = 0.15,
  style,
  className,
  float = false,
}: ParallaxImageProps) => {
  const f = seeded(src);
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={[float ? 'kl-floating' : 'kl-parallax', 'mix-blend-lighten', className]
        .filter(Boolean)
        .join(' ')}
      style={
        {
          ...style,
          '--kl-speed': speed,
          '--kl-float-dur': `${f.dur.toFixed(1)}s`,
          '--kl-float-delay': `${f.delay.toFixed(1)}s`,
        } as CSSProperties
      }
    />
  );
};
