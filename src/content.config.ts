import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const video = z.union([z.string(), z.object({ high: z.string(), low: z.string() })]);

/**
 * Project pages: one Markdown file per project in src/content/projects/.
 * The file name is the URL: une-vie-en-france.md -> /projects/une-vie-en-france
 * The Markdown body is the project text (## headings, paragraphs, **bold**,
 * *italic*, links, lists, > quotes).
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Free text, shown next to the title. e.g. "2026" or "Spring 2026" */
    date: z.string().optional(),
    /** Short line used for SEO / social cards and under the title on the home page */
    summary: z.string().optional(),
    /** The "open the project" button. Omit to hide it. */
    link: z
      .object({
        href: z.string(),
        label: z.string().default('Open the project'),
      })
      .optional(),
    /** One image = a still, several = a carousel */
    images: z.array(z.object({ src: z.string(), alt: z.string().default('') })).min(1),
    /** Home showcase: 1, 2 or 3 sets the order. Omit to keep it off the home page. */
    featured: z.number().int().min(1).max(3).optional(),
    /** Looping video for the home showcase (falls back to the first image) */
    video: video.optional(),
    /**
     * Set to false for a home showcase entry with no page of its own (e.g. the
     * showreel). Clicking it then plays `modalVideo` (or `video`) in a modal.
     */
    page: z.boolean().default(true),
    /** Focal point of the first image on the home showcase (CSS object-position), e.g. 'left center' */
    posterPosition: z.string().optional(),
    /** Longer cut played in the modal when `page` is false */
    modalVideo: video.optional(),
  }),
});

export const collections = { projects };
