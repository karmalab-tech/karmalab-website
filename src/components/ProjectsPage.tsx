import { SectionCTA, SectionProjectsGrid } from './kl/section-components';
import { CategoryIntro } from './kl/CategoryIntro';
import { KLHeading } from './kl/KLHeading';
import { MercuryCanvas } from './kl/MercuryCanvas';
import { useSiteChrome } from './kl/useSiteChrome';
import { categories } from '../data/projects';
import type { Category } from '../data/projects';

function CategorySection({ category, index }: { category: Category; index: number }) {
  const reversed = index % 2 === 1;
  return (
    <section
      id={category.slug}
      className={`relative md:flex md:min-h-screen${reversed ? ' md:flex-row-reverse' : ''}`}
    >
      <div className="box-border flex flex-col justify-center px-6 py-10 md:w-1/2 md:px-12 md:py-12">
        <CategoryIntro category={category} />
      </div>
      <div className="shrink-0 md:w-1/2">
        <SectionProjectsGrid projects={category.projects} />
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  const { chrome, openContact } = useSiteChrome();
  return (
    <>
      {chrome}
      <main className="relative z-2">
        <header className="relative overflow-hidden px-6 pt-32 pb-10 md:px-12 md:pt-40 md:pb-16">
          <MercuryCanvas
            scale={3}
            threshold={0.55}
            seed={[1.3, 5.8]}
            className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, #000 30%, transparent)',
              maskImage: 'linear-gradient(to bottom, #000 30%, transparent)',
            }}
          />
          <KLHeading as="h1" size="title" className="relative">
            Our projects
          </KLHeading>
        </header>

        {categories.map((cat, i) => (
          <CategorySection key={cat.slug} category={cat} index={i} />
        ))}
      </main>

      <SectionCTA onContact={openContact} />
    </>
  );
}
