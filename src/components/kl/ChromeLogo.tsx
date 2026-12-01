interface ChromeLogoProps {
  height?: number;
  className?: string;
}

/**
 * The flat horizontal wordmark, cast in chrome with CSS: the existing white
 * logo is used only as a mask, and the metal is the same gradient as the
 * display type. No extra render needed.
 */
export const ChromeLogo = ({ height = 34, className }: ChromeLogoProps) => (
  <span
    role="img"
    aria-label="KarmaLab"
    className={['block', className].filter(Boolean).join(' ')}
    style={{
      height,
      aspectRatio: '2437 / 781',
      background: 'var(--kl-chrome)',
      backgroundSize: '100% 100%',
      WebkitMaskImage: `url(${import.meta.env.BASE_URL}uploads/horizontal_logo.png)`,
      maskImage: `url(${import.meta.env.BASE_URL}uploads/horizontal_logo.png)`,
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
    }}
  />
);
