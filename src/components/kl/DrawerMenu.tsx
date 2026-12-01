import { KLIconButton } from './KLIconButton';
import { KLButton } from './KLButton';
import { ChromeLogo } from './ChromeLogo';
import { IconClose, IconArrowUpRight } from './Icons';

interface DrawerMenuLink {
  href: string;
  id?: string;
  label: string;
}

interface DrawerMenuProps {
  open: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

const DRAWER_LINKS: DrawerMenuLink[] = [
  { href: '/projects', label: 'Projects' },
  { href: '/', id: 'what-we-do', label: 'What we do' },
  { href: '/', id: 'who-we-are', label: 'Who we are' },
  { href: '/', id: 'clients', label: 'Clients' },
  { href: '/', id: 'cta', label: 'Contact' },
];

function handleNavClick(e: React.MouseEvent, link: DrawerMenuLink, onClose: () => void) {
  e.preventDefault();
  onClose();
  const anchor = link.id ? `#${link.id}` : '';
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const targetPath = base + link.href;
  if (window.location.pathname === targetPath || window.location.pathname === link.href) {
    if (link.id) {
      const el = document.getElementById(link.id);
      if (el) {
        window.scrollTo({
          top: el.getBoundingClientRect().top + window.scrollY - 48,
          behavior: 'smooth',
        });
        return;
      }
    }
  }
  window.location.href = targetPath + anchor;
}

export const DrawerMenu = ({ open, onClose }: DrawerMenuProps) => (
  <>
    <div
      onClick={onClose}
      className="fixed inset-0 z-80"
      style={{
        background: 'rgba(5,5,6,.72)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity 320ms cubic-bezier(.22,1,.36,1)',
      }}
    />

    <aside
      aria-hidden={!open}
      className="fixed inset-y-0 left-0 z-81 flex flex-col overflow-hidden bg-kl-ink px-8 py-6 max-sm:px-6"
      style={{
        width: 'min(560px, 94vw)',
        borderTopRightRadius: 40,
        borderBottomRightRadius: 40,
        transform: open ? 'translateX(0)' : 'translateX(-104%)',
        transition: 'transform 640ms cubic-bezier(.34,1.3,.64,1)',
        boxShadow: '30px 0 80px rgba(0,0,0,.6), inset -1px 0 0 rgba(255,255,255,.08)',
      }}
    >
      <div className="flex shrink-0 items-center justify-between">
        <a href={import.meta.env.BASE_URL} onClick={onClose} aria-label="KarmaLab home">
          <ChromeLogo height={36} />
        </a>
        <KLIconButton onClick={onClose} size={44} title="Close menu">
          <IconClose size={18} stroke={2.2} />
        </KLIconButton>
      </div>

      <nav className="relative z-1 mt-14 flex flex-1 flex-col gap-1 max-sm:mt-10">
        {DRAWER_LINKS.map((l) => (
          <a
            key={l.id ?? l.href}
            href={l.href + (l.id ? `#${l.id}` : '')}
            onClick={(e) => handleNavClick(e, l, onClose)}
            className="kl-stretch-host block w-fit py-1.5 no-underline"
          >
            <span className="kl-display kl-chrome-text kl-stretch block text-[clamp(44px,6.4vw,68px)]">
              {l.label}
            </span>
          </a>
        ))}
      </nav>

      <div className="relative z-1 shrink-0 pt-6">
        <KLButton variant="text" size="md" href="https://github.com/karmalab-tech" target="_blank">
          github.com/karmalab-tech <IconArrowUpRight size={15} />
        </KLButton>
      </div>

      <img
        src={`${import.meta.env.BASE_URL}assets/menu_shape.png`}
        alt=""
        className="kl-floating pointer-events-none absolute right-[-30px] bottom-[-20px] block h-auto max-sm:hidden"
        style={{ width: 'clamp(140px, 52%, 280px)', opacity: 0.9 }}
      />
    </aside>
  </>
);
