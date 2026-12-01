/*
 * Icon set: Phosphor (bold weight, matches the weight of the droplet buttons).
 * Kept behind KarmaLab names so call sites don't depend on the library.
 */
import type { CSSProperties } from 'react';
import {
  ListIcon,
  XIcon,
  PlayIcon,
  PauseIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  ArrowUpRightIcon,
  ArrowDownIcon,
  CaretLeftIcon,
  CaretRightIcon,
  type Icon,
} from '@phosphor-icons/react';

interface IconProps {
  size?: number;
  /** Accepted for compatibility; Phosphor uses fixed weights. */
  stroke?: number;
  style?: CSSProperties;
  className?: string;
}

const wrap =
  (I: Icon) =>
  ({ size = 20, style, className }: IconProps) => (
    <I size={size} weight="bold" style={style} className={className} aria-hidden />
  );

export const IconMenu = wrap(ListIcon);
export const IconClose = wrap(XIcon);
export const IconPlay = wrap(PlayIcon);
export const IconPause = wrap(PauseIcon);
export const IconArrowRight = wrap(ArrowRightIcon);
export const IconArrowLeft = wrap(ArrowLeftIcon);
export const IconArrowUpRight = wrap(ArrowUpRightIcon);
export const IconArrowDown = wrap(ArrowDownIcon);
export const IconCaretLeft = wrap(CaretLeftIcon);
export const IconCaretRight = wrap(CaretRightIcon);
