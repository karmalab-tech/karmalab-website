import { KLIconButton } from './KLIconButton';
import { KLButton } from './KLButton';
import { IconMenu } from './Icons';

/** Height of the fixed header bar, in px. Pages offset their content by it. */
export const HEADER_HEIGHT = 72;

interface FloatingChromeProps {
  onOpenMenu: () => void;
  onOpenContact: () => void;
}

/** Fixed black header: menu on the left, logo in the centre (home link), contact on the right. */
export const FloatingChrome = ({ onOpenMenu, onOpenContact }: FloatingChromeProps) => (
  <header
    className="fixed inset-x-0 top-0 z-40 grid grid-cols-[1fr_auto_1fr] items-center bg-kl-black border-b border-white/8 px-[clamp(16px,3vw,36px)]"
    style={{ height: HEADER_HEIGHT }}
  >
    <div className="justify-self-start">
      <KLIconButton onClick={onOpenMenu} accent="pink" title="Open menu" size={44}>
        <IconMenu size={20} stroke={2.2} />
      </KLIconButton>
    </div>
    <a href={import.meta.env.BASE_URL} aria-label="KarmaLab, home" className="block">
      <img
        src={`${import.meta.env.BASE_URL}uploads/horizontal_logo.png`}
        alt="KarmaLab"
        className="block h-8 w-auto max-sm:h-6"
      />
    </a>
    <div className="justify-self-end">
      <KLButton size="sm" accent="lime" onClick={onOpenContact}>
        Contact us
      </KLButton>
    </div>
  </header>
);
