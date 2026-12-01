import type { ReactNode } from 'react';
import { SectionCTA } from './kl/section-components';
import { KLHeading } from './kl/KLHeading';
import { KLButton } from './kl/KLButton';
import { Carousel, type CarouselImage } from './kl/Carousel';
import { MercuryCanvas } from './kl/MercuryCanvas';
import { IconArrowLeft, IconArrowUpRight } from './kl/Icons';
import { useSiteChrome } from './kl/useSiteChrome';

interface ProjectPageProps {
  slug: string;
  title: string;
  date?: string;
  link?: { href: string; label: string };
  images: CarouselImage[];
  /** The rendered Markdown body */
  children?: ReactNode;
}

/** Stable per-project seed, so each page gets its own pool of mercury. */
function seedFor(slug: string): [number, number] {
  let h = 7;
  for (let i = 0; i < slug.length; i++) h = (h * 33 + slug.charCodeAt(i)) % 100000;
  return [(h % 97) / 9.7, ((h / 97) % 89) / 8.9];
}

export default function ProjectPage({
  slug,
  title,
  date,
  link,
  images,
  children,
}: ProjectPageProps) {
  const { chrome, openContact } = useSiteChrome();
  const external = link && /^https?:\/\//.test(link.href);

  return (
    <>
      {chrome}
      <main className="relative z-2">
        <header className="relative overflow-hidden px-[clamp(20px,4vw,56px)] pt-32 pb-10 md:pt-40 md:pb-14">
          <MercuryCanvas
            scale={3.2}
            threshold={0.56}
            seed={seedFor(slug)}
            className="pointer-events-none absolute top-0 right-0 h-full w-[60%] opacity-50 max-md:w-full max-md:opacity-30"
            style={{
              WebkitMaskImage: 'radial-gradient(80% 90% at 85% 20%, #000 30%, transparent)',
              maskImage: 'radial-gradient(80% 90% at 85% 20%, #000 30%, transparent)',
            }}
          />
          <div className="relative">
            <KLButton variant="text" size="md" href="/projects">
              <IconArrowLeft size={14} /> All projects
            </KLButton>
            <KLHeading as="h1" size="title" className="mt-8 max-w-[16ch] [text-wrap:balance]">
              {title}
            </KLHeading>
            {(date || link) && (
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                {date && (
                  <span className="text-[clamp(22px,2vw,30px)] font-[650] tracking-[-0.01em] text-kl-bone [font-stretch:80%]">
                    {date}
                  </span>
                )}
                {link && (
                  <KLButton size="lg" href={link.href} target={external ? '_blank' : undefined}>
                    {link.label} <IconArrowUpRight size={17} />
                  </KLButton>
                )}
              </div>
            )}
          </div>
        </header>

        <div className="px-[clamp(10px,2vw,28px)]">
          <Carousel images={images} />
        </div>

        {children && (
          <article className="grid grid-cols-12 gap-6 px-[clamp(20px,4vw,56px)] pt-20 pb-28 md:pt-28">
            <div className="kl-prose col-span-7 col-start-5 max-lg:col-span-9 max-lg:col-start-3 max-md:col-span-12 max-md:col-start-1">
              {children}
            </div>
          </article>
        )}
      </main>

      <SectionCTA onContact={openContact} />
    </>
  );
}
