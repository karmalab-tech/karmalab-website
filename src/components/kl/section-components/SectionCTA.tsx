import { KLButton } from '../KLButton';
import { IconArrowUpRight } from '../Icons';
import { sectionWrapClass } from './shared';

interface SectionCTAProps {
  onContact: () => void;
}

export const SectionCTA = ({ onContact }: SectionCTAProps) => (
  <section id="cta" className={sectionWrapClass}>
    <div className="flex items-center gap-[clamp(32px,5vw,80px)] max-md:flex-col max-md:gap-8">
      <div className="max-w-[40%] flex-none basis-[40%] max-md:mx-auto max-md:w-full max-md:max-w-[min(280px,72vw)]">
        <img src="/assets/dog.png" alt="" className="kl-floating block h-auto w-full" />
      </div>

      <div className="flex-1 max-md:max-w-full">
        <h2 className="kl-display kl-condense m-0 text-[clamp(64px,10vw,150px)] max-md:text-center">
          <span className="kl-chrome-text">Bring your </span>
          <span className="kl-chrome-hot-text">ideas</span>
        </h2>

        <div className="mt-12 flex flex-wrap items-center gap-6 max-md:flex-col max-md:gap-3">
          <KLButton size="lg" onClick={onContact}>
            Contact us <IconArrowUpRight size={16} />
          </KLButton>
          <KLButton
            variant="text"
            size="lg"
            onClick={() => {
              if (typeof (window as any).gtag === 'function') {
                (window as any).gtag('event', 'click_instagram');
              }
              window.open('https://instagram.com/karmalab.tech', '_blank');
            }}
          >
            or follow us on Instagram
          </KLButton>
        </div>
      </div>
    </div>
  </section>
);
