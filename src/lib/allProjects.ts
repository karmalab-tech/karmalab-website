import { categories, type Project, type VideoSources } from '../data/projects';

/** One project as listed on the projects page, whatever its category. */
export interface ListedProject {
  name: string;
  /** Short line about the project */
  line: string;
  year?: number;
  category: string;
  categorySlug: string;
  video?: string | VideoSources;
  image?: string;
  /** Project page, when it has one */
  href?: string;
  /** Video played in a modal when there is no page */
  modalVideo?: string | VideoSources;
  pinned: boolean;
}

const YEAR_SUFFIX = /\s*-\s*(\d{4})\s*$/;

function toListed(p: Project, category: string, categorySlug: string): ListedProject {
  const match = p.title?.match(YEAR_SUFFIX);
  return {
    name: p.client ?? p.title ?? '',
    line: (p.title ?? '').replace(YEAR_SUFFIX, ''),
    year: match ? Number(match[1]) : undefined,
    category,
    categorySlug,
    video: p.video,
    image: p.image,
    href: p.page ? `/projects/${p.page}` : undefined,
    modalVideo: p.modal ? (p.modalVideo ?? p.video) : undefined,
    pinned: Boolean(p.pinned),
  };
}

/** Every project: pinned first, then most recent (undated last, in their original order). */
export const allProjects: ListedProject[] = categories
  .flatMap((c) => c.projects.map((p) => toListed(p, c.label, c.slug)))
  .map((p, i) => ({ p, i }))
  .sort(
    (a, b) =>
      Number(b.p.pinned) - Number(a.p.pinned) || (b.p.year ?? 0) - (a.p.year ?? 0) || a.i - b.i,
  )
  .map(({ p }) => p);

export const projectCategories = categories.map((c) => ({
  slug: c.slug,
  label: c.label,
  copy: c.copy,
  tags: c.tags,
}));
