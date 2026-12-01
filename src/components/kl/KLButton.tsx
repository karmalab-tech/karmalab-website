import type { CSSProperties, ReactNode } from 'react';

interface KLButtonProps {
  children: ReactNode;
  /** primary = chrome droplet, text = link with a mercury underline */
  variant?: 'primary' | 'text';
  size?: 'sm' | 'md' | 'lg';
  /** text variant only: 'rim' tints the label pink */
  tone?: 'bone' | 'rim';
  onClick?: () => void;
  href?: string;
  target?: string;
  className?: string;
  style?: CSSProperties;
  [key: string]: unknown;
}

export const KLButton = ({
  children,
  variant = 'primary',
  size = 'md',
  tone = 'bone',
  onClick,
  href,
  target,
  className,
  style,
  ...rest
}: KLButtonProps) => {
  const cls = [variant === 'primary' ? 'kl-drop' : 'kl-pour', className].filter(Boolean).join(' ');
  const shared = {
    className: cls,
    'data-size': size,
    style: tone === 'rim' && variant === 'text' ? { color: 'var(--kl-pink)', ...style } : style,
  };
  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        {...shared}
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      {...shared}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
};
