import type { CSSProperties, ReactNode } from 'react';
import { KLHeading } from '../KLHeading';
import { IconArrowRight } from '../Icons';
import { ParallaxImage } from '../ParallaxImage';
import { sectionWrapClass } from './shared';
import { KLButton } from '../KLButton';

/** Drifts with scroll via CSS scroll-driven animation (no JS). */
const Drift = ({
  children,
  speed = 0,
  className,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) => (
  <div
    className={[speed ? 'kl-parallax' : '', className].filter(Boolean).join(' ')}
    style={{ '--kl-speed': speed } as CSSProperties}
  >
    {children}
  </div>
);

const phases = [
  {
    label: 'Pipeline design',
    lead: 'You come with an idea, we design the hybrid pipeline behind it.',
    lines: [
      'The right structure, tools, and budget logic.',
      'You leave with clarity, or build it with us.',
    ],
    link: undefined as { label: string; href: string } | undefined,
  },
  {
    label: 'Production',
    lead: 'If you stay, we build it together.',
    lines: ['We assemble the team, direct the process, and keep the whole thing coherent.'],
    link: { label: 'Our projects', href: '/projects' },
  },
  {
    label: 'Technology',
    lead: 'We work across emerging technologies. Including AI.',
    lines: [
      'We explain how it works, what it produces, and what it removes.',
      'Technology is not neutral, and neither is what you build with it.',
    ],
    link: undefined as { label: string; href: string } | undefined,
  },
];

type Phase = (typeof phases)[number];

const PhaseCard = ({ phase }: { phase: Phase }) => (
  <div
    className="rounded-[32px] p-8 pb-10 max-sm:rounded-none max-sm:px-6"
    style={{
      background:
        'radial-gradient(120% 90% at 0% 0%, rgba(255,255,255,.07), rgba(255,255,255,.015) 60%)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,.08)',
    }}
  >
    <KLHeading as="h3" size="card">
      {phase.label}
    </KLHeading>
    <p className="mt-5 text-[19px] leading-normal font-[400] text-kl-bone">{phase.lead}</p>
    {phase.lines.map((line, li) => (
      <p
        key={li}
        className={`mb-1 text-[16px] leading-[1.55] text-kl-fog ${li === 0 ? 'mt-4' : 'mt-1'}`}
      >
        {line}
      </p>
    ))}
    {phase.link && (
      <div className="mt-5">
        <KLButton variant="text" size="md" tone="rim" href={phase.link.href}>
          {phase.link.label} <IconArrowRight size={14} />
        </KLButton>
      </div>
    )}
  </div>
);

const Shape = ({
  src,
  aspectRatio = '4/3',
  className,
}: {
  src: string;
  aspectRatio?: string;
  className?: string;
}) => (
  <div className={['relative', className].filter(Boolean).join(' ')} style={{ aspectRatio }}>
    <ParallaxImage
      src={src}
      float
      className="absolute inset-0 h-full w-full object-contain opacity-80"
    />
  </div>
);

export const SectionHowItWorks = () => (
  <section id="how-it-works" className={`${sectionWrapClass} max-md:px-0!`}>
    <div className="mb-8 md:mb-16 max-md:px-6">
      <KLHeading>How it works</KLHeading>
    </div>

    {/* Stair layout */}
    <div className="flex gap-3 max-md:flex-col md:items-start">
      <div className="flex flex-1 flex-col">
        <Drift className="md:mt-22">
          <PhaseCard phase={phases[0]} />
        </Drift>
        <Shape src={`${import.meta.env.BASE_URL}assets/pipeline.png`} className="md:mt-10" />
      </div>

      <div className="flex flex-1 flex-col">
        <Shape
          src={`${import.meta.env.BASE_URL}assets/production_1.png`}
          aspectRatio="16/9"
          className="max-md:hidden md:mb-2.5"
        />
        <Drift speed={0.04} className="md:mt-5">
          <PhaseCard phase={phases[1]} />
        </Drift>
        <Shape
          src={`${import.meta.env.BASE_URL}assets/production_2.png`}
          className="mt-2.5 max-md:hidden"
        />
      </div>

      <div className="flex flex-1 flex-col">
        <Shape src={`${import.meta.env.BASE_URL}assets/technology_2.png`} className="md:mt-10" />
        <Drift speed={0.1} className="md:mt-15">
          <PhaseCard phase={phases[2]} />
        </Drift>
      </div>
    </div>
  </section>
);
