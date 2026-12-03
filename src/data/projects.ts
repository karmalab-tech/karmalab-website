/**
 * Multiple encodes of the same clip, so playback can adapt to the viewer's network.
 * `high` is the existing full-quality master; `low` should be a heavily compressed,
 * lower-resolution encode (e.g. 480p, ~800kbps) of the same clip for slow connections
 * or Data Saver mode. See AGENTS.md for the ffmpeg command used to generate `low`.
 */
export interface VideoSources {
  high: string;
  low: string;
}

export interface Project {
  client?: string;
  title?: string;
  /**
   * Path or URL to an MP4 for the projects grid, or a `{ high, low }` pair for
   * network-adaptive loading. Projects without a clip use `image` instead.
   */
  video?: string | VideoSources;
  /** Still image for projects without a video clip (and poster frame for those with one). */
  image?: string;
  /** When true, clicking the cell opens the video in a fullscreen modal. */
  modal?: boolean;
  /** Longer cut to play in the modal instead of the grid loop (e.g. the showreel). */
  modalVideo?: string | VideoSources;
  /**
   * Slug of the project's own page (a file in src/content/projects/).
   * When set, clicking the cell opens /projects/<page> instead of the modal.
   */
  page?: string;
  /** Listed first on the new projects page (most recent work) */
  pinned?: boolean;
  /** Only on the new pages (/new_projects) for now; the live /projects grid skips it */
  preview?: boolean;
}

export interface Category {
  slug: string;
  n: string;
  label: string;
  copy: string;
  tags: string[];
  projects: Project[];
}

export const categories: Category[] = [
  {
    slug: 'films-and-commercials',
    n: '01',
    label: 'Films & Commercials',
    copy: 'Narrative and documentary projects for cinema, television, web, and social platforms.',
    tags: ['Concept', 'Production', 'CGI', 'Post-production'],
    projects: [
      {
        client: 'Failing Forward',
        title: 'Narrative short film distributed by ARTE - 2024',
        video: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/Failing_2.mp4',
        page: 'failing-forward',
        modal: true,
      },
      {
        client: 'Moustache',
        title: 'Spec commercial comedy sketch - 2026',
        video: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/Moustache_1.mp4',
        modal: true,
      },
      {
        client: 'Women in AI',
        title: 'AI musical short film - 2026',
        video: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/Women_1.mp4',
        page: 'women-in-ai',
        modal: true,
      },
      {
        client: 'Une vie en France',
        title: 'Short form biopic series produced by Cinétévé for France Télévisions - 2026',
        video: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/Kenzo_1.mp4',
        page: 'une-vie-en-france',
        modal: true,
      },
      {
        client: 'This is Karma',
        preview: true,
        title: 'Introducing KarmaLab with our favourite mascot - 2026',
        video: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/karmalab_video_start.mp4',
        modalVideo: {
          high: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/karmalab_video_desktop.mp4',
          low: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/karmalab_video_mobile.mp4',
        },
        modal: true,
      },
    ],
  },
  {
    slug: 'interactive-experiences',
    n: '02',
    label: 'Interactive Experiences',
    copy: 'For exhibitions, public spaces, and events combining visuals, interaction, and spatial design.',
    tags: ['Projection mapping', 'Realtime visuals', 'Design'],
    projects: [
      {
        client: 'Mayer Relles',
        title:
          'What if you could have a conversation with someone you loved, decades after they were gone? - 2026',
        image: '/projects/mayer-relles/frame-portrait.jpg',
        page: 'mayer-relles',
        pinned: true,
        preview: true,
      },
      {
        client: 'Default Settings',
        title:
          'Everyday, we create more images with generative AI. These images are not neutral. - 2026',
        image: '/projects/default-settings/grid-person.jpg',
        page: 'default-settings',
        pinned: true,
        preview: true,
      },
      {
        client: 'Strike Against the Archive',
        title: 'Exhibition at ADAGP - 2025',
        video: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/strike.mp4',
        page: 'strike-against-the-archive',
        modal: true,
      },
      {
        client: 'Coup de cœur',
        title:
          'Interactive film commission for Bibliothèque Historique de la Ville de Paris - 2018',
        video: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/iglou_1.mp4',
        modal: true,
      },
      {
        client: 'Sanofi',
        title: 'Installation for Diabetes Awareness - 2017',
        video: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/sanofi.mp4',
        modal: true,
      },
    ],
  },
  {
    slug: 'digital-interfaces',
    n: '03',
    label: 'Digital Interfaces',
    copy: 'Online experiences designed to be accessible and playful.',
    tags: ['Websites', 'Mobile apps', 'Workflow automation'],
    projects: [
      {
        client: 'Peter Lindbergh',
        title: 'Website - Design by David Polonia',
        video: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/peter_lindbergh.mp4',
        modal: true,
      },
      {
        client: 'Kenzo',
        title: 'Website - Design by Kim Boutin',
        video: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/kenzo.mp4',
        modal: true,
      },
      {
        client: 'Madame C',
        title: 'Website - Design by Caroline Ritzler',
        video: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/madame_c.mp4',
        modal: true,
      },
    ],
  },
];
