import type { CSSProperties, ReactNode } from 'react';

interface KLHeadingProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'div';
  /** section = home section titles, title = page titles, card = smaller blocks */
  size?: 'title' | 'section' | 'card';
  className?: string;
  style?: CSSProperties;
}

const SIZES = {
  title: 'text-[clamp(56px,9.5vw,152px)]',
  section: 'text-[clamp(48px,7.2vw,116px)]',
  card: 'text-[clamp(30px,2.7vw,42px)]',
};

/**
 * Display heading cast in chrome. Replaces the old numbered small-caps labels:
 * sections are named by one big liquid-metal word, nothing else.
 */
export const KLHeading = ({
  children,
  as: Tag = 'h2',
  size = 'section',
  className,
  style,
}: KLHeadingProps) => (
  <Tag
    className={['kl-display kl-chrome-text kl-condense m-0', SIZES[size], className]
      .filter(Boolean)
      .join(' ')}
    style={style}
  >
    {children}
  </Tag>
);
