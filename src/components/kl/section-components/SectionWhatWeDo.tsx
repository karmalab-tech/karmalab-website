import type { ReactNode } from 'react';
import { KLHeading } from '../KLHeading';
import { ParallaxImage } from '../ParallaxImage';

const COPY: {
  label: string;
  paragraphs: { className?: string; content: ReactNode }[];
}[] = [
  {
    label: 'The problem',
    paragraphs: [
      {
        className: 'text-kl-bone pr-28 sm:pr-0',
        content: (
          <>
            Most projects start from tools <span className="kl-rim">instead of structure.</span>
          </>
        ),
      },
      {
        className: 'text-kl-fog pr-16 sm:pr-0',
        content: <>So production moves fast, but the pipeline breaks halfway through.</>,
      },
      {
        className: 'text-kl-fog',
        content: (
          <>Budget, quality, timeline, team: everything depends on how the system is built.</>
        ),
      },
    ],
  },
  {
    label: 'What we do',
    paragraphs: [
      {
        className: 'text-kl-bone',
        content: (
          <>
            <span className="kl-rim">You come to us with an idea.</span>
            <br />A film, a campaign, an exhibition, or a digital product.
          </>
        ),
      },
      {
        className: 'text-kl-fog',
        content: (
          <>
            We design the production pipeline around your goals using our expertise in film, CGI,
            AI, code, and post-production.
          </>
        ),
      },
      {
        className: 'text-kl-fog',
        content: (
          <>We give you different ways to build it depending on scale, complexity, and budget.</>
        ),
      },
      {
        className: 'text-kl-fog',
        content: <>The pipeline stays yours whether or not you produce it with us.</>,
      },
    ],
  },
];

export const SectionWhatWeDo = () => (
  <section
    id="what-we-do"
    className="relative z-5 grid w-full grid-cols-[3fr_2fr] overflow-hidden max-md:grid-cols-1"
  >
    {/* Left: two statements */}
    <div className="relative px-6 pt-16 sm:px-16 sm:pt-28 sm:pb-24 md:px-24">
      <div className="pointer-events-none absolute top-4 right-0 z-0 min-h-[100vw] w-[30%] sm:hidden">
        <ParallaxImage
          src={`${import.meta.env.BASE_URL}assets/shape_1.png`}
          float
          className="absolute top-5 right-0 h-full w-full object-contain object-[right_top]"
        />
      </div>

      {COPY.map(({ label, paragraphs }) => (
        <div key={label} className="mb-14 sm:mb-24">
          <KLHeading className="relative z-1 mb-6 sm:mb-10">{label}</KLHeading>
          <div className="relative z-1 max-w-[34ch] space-y-3 text-[clamp(19px,1.7vw,24px)] leading-[1.45] font-[350] sm:max-w-[40ch]">
            {paragraphs.map(({ className, content }, i) => (
              <p key={i} className={className}>
                {content}
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>

    {/* Right: floating chrome knot, edge to edge */}
    <div className="relative max-sm:hidden">
      <ParallaxImage
        src={`${import.meta.env.BASE_URL}assets/shape_1.png`}
        float
        className="absolute top-5 right-0 h-full w-full object-contain object-[right_top]"
      />
    </div>
  </section>
);
