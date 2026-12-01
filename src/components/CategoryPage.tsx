import { SectionCTA, SectionProjectsGrid } from './kl/section-components';
import { CategoryIntro } from './kl/CategoryIntro';
import { KLButton } from './kl/KLButton';
import { IconArrowLeft } from './kl/Icons';
import { useSiteChrome } from './kl/useSiteChrome';
import type { Category } from '../data/projects';

interface CategoryPageProps {
  category: Category;
}

export default function CategoryPage({ category }: CategoryPageProps) {
  const { chrome, openContact } = useSiteChrome();
  return (
    <>
      {chrome}
      <main className="relative z-2 flex min-h-screen max-md:flex-col">
        <section className="box-border flex w-1/2 flex-col justify-center px-[clamp(24px,3.5vw,80px)] pt-[clamp(120px,16vh,200px)] pb-20 max-md:w-full max-md:pb-8">
          <div className="mb-10">
            <KLButton variant="text" size="md" href="/projects">
              <IconArrowLeft size={14} /> All projects
            </KLButton>
          </div>
          <CategoryIntro category={category} as="h1" />
        </section>
        <div className="w-1/2 shrink-0 max-md:w-full md:pt-[88px]">
          <SectionProjectsGrid projects={category.projects} />
        </div>
      </main>
      <SectionCTA onContact={openContact} />
    </>
  );
}
