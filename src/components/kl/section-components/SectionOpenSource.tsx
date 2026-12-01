import { KLButton } from '../KLButton';
import { KLHeading } from '../KLHeading';
import { MercuryCanvas } from '../MercuryCanvas';
import { IconArrowUpRight } from '../Icons';
import { sectionWrapClass } from './shared';

export const SectionOpenSource = () => (
  <section id="open-source" className={`${sectionWrapClass} overflow-hidden`}>
    {/* live liquid chrome pooling along the bottom of the page */}
    <MercuryCanvas
      scale={2.4}
      threshold={0.6}
      seed={[8.4, 2.2]}
      speed={0.7}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] w-full opacity-35"
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 60%)',
        maskImage: 'linear-gradient(to bottom, transparent, #000 60%)',
      }}
    />

    <KLHeading className="relative mb-12">Open source</KLHeading>

    <div className="relative grid grid-cols-[1fr_460px] items-center gap-16 max-md:grid-cols-1 max-md:gap-10">
      <div>
        <p className="m-0 mb-9 max-w-[560px] text-[clamp(19px,1.6vw,23px)] leading-[1.5] font-[350] text-kl-bone">
          We open source some of our projects and pipelines, so anyone can learn from them, reuse
          them, and build on them.
        </p>
        <KLButton size="md" href="https://github.com/karmalab-tech" target="_blank">
          github.com/karmalab-tech <IconArrowUpRight size={15} />
        </KLButton>
      </div>

      <div className="w-full max-md:mx-auto max-md:w-[min(320px,80vw)]">
        <img
          src="/assets/dog_octocat_transparent.png"
          alt=""
          className="kl-floating block h-auto w-full"
        />
      </div>
    </div>
  </section>
);
