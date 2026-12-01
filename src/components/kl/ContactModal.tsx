import { KLIconButton } from './KLIconButton';
import { IconClose, IconArrowUpRight } from './Icons';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const CONTACTS = [
  { label: 'Email', value: 'start@karmalab.tech', href: 'mailto:start@karmalab.tech' },
  { label: 'Instagram', value: '@karmalab.tech', href: 'https://instagram.com/karmalab.tech' },
];

export const ContactModal = ({ open, onClose }: ContactModalProps) => {
  if (!open) return null;
  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-90"
        style={{
          background: 'rgba(5,5,6,.82)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
        }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Contact"
        className="fixed top-1/2 left-1/2 z-91 bg-kl-ink p-8 pb-9 md:p-11"
        style={{
          transform: 'translate(-50%, -50%)',
          width: 'min(580px, 92vw)',
          borderRadius: 36,
          boxShadow:
            '0 40px 120px rgba(0,0,0,.8), inset 0 1px 0 rgba(255,255,255,.08), 0 0 0 1px rgba(255,255,255,.06)',
        }}
      >
        <div className="mb-10 flex items-start justify-between">
          <div className="kl-display kl-chrome-text text-[clamp(56px,8vw,84px)]">Say hi.</div>
          <KLIconButton onClick={onClose} size={44} title="Close">
            <IconClose size={18} stroke={2.2} />
          </KLIconButton>
        </div>

        <div className="flex flex-col gap-3">
          {CONTACTS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (c.label === 'Instagram' && typeof (window as any).gtag === 'function') {
                  (window as any).gtag('event', 'click_instagram');
                }
              }}
              className="group flex items-center justify-between gap-3 rounded-full bg-white/[0.04] px-6 py-4 text-kl-bone no-underline transition-colors duration-300 hover:bg-white/[0.08]"
            >
              <span className="text-[22px] font-[450] tracking-[-0.01em] transition-colors duration-300 group-hover:text-kl-pink">
                {c.value}
              </span>
              <span className="flex items-center gap-2 text-sm text-kl-ash">
                {c.label} <IconArrowUpRight size={15} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
};
