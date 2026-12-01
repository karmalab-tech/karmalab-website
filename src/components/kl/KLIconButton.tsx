import type { CSSProperties, ReactNode } from 'react';

interface KLIconButtonProps {
  children: ReactNode;
  onClick?: () => void;
  size?: number;
  title?: string;
  style?: CSSProperties;
}

/** A round chrome droplet holding an icon (menu, close, carousel arrows). */
export const KLIconButton = ({ children, onClick, size = 48, title, style }: KLIconButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    aria-label={title}
    className="kl-drop"
    data-shape="round"
    style={{ width: size, height: size, ...style }}
  >
    {children}
  </button>
);
