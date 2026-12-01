import { getCollection, type CollectionEntry } from 'astro:content';
import type { ShowcaseItem } from '../components/kl/Showcase';

export type ProjectEntry = CollectionEntry<'projects'>;

/** Featured projects for the home showcase, in `featured` order (max 3). */
export async function getShowcase(): Promise<ShowcaseItem[]> {
  const all = await getCollection('projects');
  return all
    .filter((p) => p.data.featured !== undefined)
    .sort((a, b) => (a.data.featured ?? 0) - (b.data.featured ?? 0))
    .slice(0, 3)
    .map((p) => ({
      slug: p.id,
      title: p.data.title,
      date: p.data.date,
      summary: p.data.summary,
      poster: p.data.images[0].src,
      video: p.data.video,
      hasPage: p.data.page,
      posterPosition: p.data.posterPosition,
      modalVideo: p.data.modalVideo,
    }));
}
