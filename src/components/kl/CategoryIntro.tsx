import type { Category } from '../../data/projects';
import { KLHeading } from './KLHeading';

/** Category title, copy and disciplines (used on /projects and category pages). */
export const CategoryIntro = ({
  category,
  as = 'h2',
}: {
  category: Category;
  as?: 'h1' | 'h2';
}) => (
  <>
    <KLHeading as={as} className="text-[clamp(48px,6vw,96px)]!">
      {category.label}
    </KLHeading>
    <p className="mt-6 max-w-[34ch] text-[clamp(19px,1.8vw,24px)] leading-[1.45] font-[350] text-kl-fog">
      {category.copy}
    </p>
    <p className="mt-6 text-[clamp(16px,1.3vw,18px)] font-[500] text-kl-bone">
      {category.tags.join(', ')}
    </p>
  </>
);
