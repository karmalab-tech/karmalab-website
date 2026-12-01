import { KLIconButton } from './KLIconButton';
import { KLButton } from './KLButton';
import { ChromeLogo } from './ChromeLogo';
import { IconMenu } from './Icons';

interface FloatingChromeProps {
  onOpenMenu: () => void;
  onOpenContact: () => void;
  scrolled: boolean;
}

/** Fixed top bar: menu droplet, chrome wordmark, contact droplet. */
export const FloatingChrome = ({ onOpenMenu, onOpenContact, scrolled }: FloatingChromeProps) => (
  <header
    className="fixed inset-x-0 top-0 z-40 grid grid-cols-[1fr_auto_1fr] items-center px-[clamp(16px,3vw,36px)] py-5 max-md:py-4"
    style={{
      transition: 'background 400ms ease',
      background: scrolled
        ? 'linear-gradient(to bottom, rgba(5,5,6,.82), rgba(5,5,6,0))'
        : 'linear-gradient(to bottom, rgba(5,5,6,.45), rgba(5,5,6,0))',
    }}
  >
    <div className="justify-self-start">
      <KLIconButton onClick={onOpenMenu} title="Open menu" size={48}>
        <IconMenu size={20} stroke={2.2} />
      </KLIconButton>
    </div>
    <a href={import.meta.env.BASE_URL} aria-label="KarmaLab home" className="block">
      <ChromeLogo height={34} className="max-md:h-[26px]!" />
    </a>
    <div className="justify-self-end">
      <KLButton size="sm" onClick={onOpenContact}>
        Contact us
      </KLButton>
    </div>
  </header>
);
