import { KLButton } from '../KLButton';
import { KLHeading } from '../KLHeading';
import { IconArrowUpRight } from '../Icons';
import { sectionWrapClass } from './shared';

export const SectionWhoWeAre = () => (
  <section id="who-we-are" className={sectionWrapClass}>
    <KLHeading className="mb-12 md:mb-16">Who we are</KLHeading>

    <div className="grid grid-cols-[540px_1fr] items-center gap-16 max-lg:grid-cols-[400px_1fr] max-md:grid-cols-1 max-md:gap-10">
      <div className="relative aspect-square w-full overflow-hidden max-md:mx-auto max-md:w-[min(300px,72vw)]">
        <img
          src="/assets/pierrony_alpha.png"
          alt="Rony Efrat and Pierre de Milly with Karma, cast in chrome"
          className="kl-floating h-full w-full object-contain"
          style={{ ['--kl-float-dur' as string]: '13s' }}
        />
      </div>

      <div className="text-[clamp(19px,1.6vw,23px)] leading-[1.5] font-[350] text-kl-bone">
        <p className="m-0 mb-7 max-w-[640px]">
          KarmaLab was founded by <span className="kl-rim">Rony Efrat</span>, a filmmaker working
          across film, code, and hybrid production, with parallel work in policy and in teaching how
          technology is built and shapes systems.
        </p>
        <p className="m-0 mb-7 max-w-[640px]">
          She joined forces with <span className="kl-rim">Pierre de Milly</span>, a software
          engineer and a serial entrepreneur with a knack for building meaningful digital
          experiences.
        </p>
        <p className="m-0 mb-7 max-w-[640px]">
          <span className="kl-rim">KarmaLab</span> turns our ideas into a working structure.
        </p>
        <p className="max-w-[560px] text-[17px] leading-[1.55] text-kl-fog">
          We work with a multi-cultural network of 20+ professionals across disciplines and
          languages.
        </p>
        <div className="mt-9">
          <KLButton
            size="md"
            href="https://www.arte.tv/fr/videos/133035-000-A/rencontre-avec-rony-efrat/"
            target="_blank"
          >
            Watch an interview <IconArrowUpRight size={15} />
          </KLButton>
        </div>
      </div>
    </div>
  </section>
);
