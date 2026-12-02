# AGENTS.md — KarmaLab website

Astro + React (client-side islands) website for KarmaLab, a creative studio.  
Built with the KarmaLab design system: black canvas, neon pink (#FB48C4) for content emphasis, lime (#85FF00) for interactive elements.

---

## Stack

| Layer      | Tool                                                                  |
| ---------- | --------------------------------------------------------------------- |
| Framework  | Astro 6 (static output)                                               |
| UI islands | React 19 (`client:load`)                                              |
| Language   | TypeScript (strict)                                                   |
| Styling    | Tailwind CSS v4 (`@tailwindcss/vite`) + CSS custom properties         |
| Fonts      | Space Grotesk (display/body) + JetBrains Mono (mono) via Google Fonts |

**Styling rules:** Use Tailwind utility classes for all styling. Design system color tokens are available as `text-kl-pink`, `bg-kl-lime`, `border-kl-bone`, etc. (mapped via `@theme` in `global.css`). Use `style` props only for truly dynamic/runtime values (e.g. `transform`, `aspectRatio` from props). Do NOT use styled-components or CSS modules.

---

## Project structure

```
src/
  content.config.ts         # schema for project pages
  content/projects/*.md     # one Markdown file per project page
  styles/global.css         # CSS variables, base reset, animations, project text styles
  layouts/Layout.astro      # Base HTML shell with fonts & global CSS
  components/
    kl/
      Primitives.tsx        # KLButton, KLIconButton, ParallaxImage
      Icons.tsx             # Inline SVG icon set (Lucide-style)
      Showcase.tsx          # Home hero: featured projects
      Carousel.tsx          # Image slider for project pages
      Chrome.tsx            # FloatingChrome (nav), DrawerMenu, ContactModal
      Sections.tsx          # Home sections: WhatWeDo, HowItWorks, ForWho, WhoWeAre, CTA, OpenSource
    HomePage.tsx            # Home page React app
    ProjectsPage.tsx        # /projects
    CategoryPage.tsx        # /projects/<category>
    ProjectPage.tsx         # /projects/<project>
  data/
    projects.ts             # Categories + video grid
  lib/
    projectsContent.ts      # getShowcase() for the home page
    videoQuality.ts         # network-adaptive video sources
  pages/
    index.astro             # Home
    projects/
      index.astro           # /projects
      [slug].astro          # category pages and project pages
public/
  assets/                   # Chrome renders, logo images
  uploads/                  # Horizontal logo
  projects/<slug>/          # Project page images
```

---

## Design system tokens (key vars)

```css
--kl-pink: #fb48c4 /* content emphasis, section markers, tags */ --kl-lime: #85ff00
  /* interactive: buttons, links, focus */ --kl-bone: #ededef /* primary text */ --kl-fog: #c6c6ce
  /* secondary text */ --kl-ash: #8a8a94 /* tertiary / meta text */ --kl-ink: #0a0a0b
  /* elevated surfaces (drawer, modal) */ --border-1: rgba(255, 255, 255, 0.08)
  --border-2: rgba(255, 255, 255, 0.14);
```

Buttons use `accent="lime"` for interactive CTAs and `accent="pink"` for contact/identity actions.
Everything has square corners, buttons included.

**Hard rules:**

- No numbering (`01`, `§ 02`) and no small titles or eyebrows above titles.
- No cards or bordered boxes around content; group with spacing.
- No rounded corners anywhere, no glow or large drop shadows.

---

## Primitive components

### `KLButton`

```tsx
<KLButton variant="primary" size="lg" accent="lime" onClick={fn}>
  Label
</KLButton>
// variants: 'primary' | 'ghost' | 'text'
// sizes: 'sm' | 'md' | 'lg'
// accent: 'lime' (default, interactive) | 'pink' (identity/contact)
```

### `KLIconButton`

Square button for icons (burger, close, slider arrows).

```tsx
<KLIconButton onClick={fn} accent="pink" size={48} title="Open menu">
  <IconMenu size={20} />
</KLIconButton>
```

---

## Data: adding/editing content

### Add a project page

Create `src/content/projects/<slug>.md`. The file name is the URL (`/projects/<slug>`) and must not match a category slug (the build fails if it does).

```md
---
title: Project title
summary: One short line about the project, shown under the title (home showcase and project page).
link: # optional: the "Open the project" button
  href: https://...
  label: Open the project
images: # shown as a grid on the right: rows of 1, 2, 1, 2… (16:9, cropped to fit)
  - { src: /projects/<slug>/still-1.jpg, alt: Describe the image }
featured: 1 # optional: 1, 2 or 3 puts it on the home page, in that order
video: https://karmalab-cdn.s3.us-east-1.amazonaws.com/clip.mp4 # optional: home showcase loop
posterPosition: 'left center' # optional: focal point of the first image on the home showcase
---

Text with **bold**, _italic_, [links](https://...), lists.

## A heading

Paragraphs...
```

For a home showcase entry **without a page** (like the "This is Karma" showreel), set `page: false` and give it a `modalVideo`: clicking it plays that video in a modal, and no `/projects/<slug>` page is built. See `src/content/projects/this-is-karma.md`.

The project page puts the text on the left and the image grid on the right. The split between them is measured on load so both columns end up about the same height; whichever is shorter stays sticky while the other scrolls.

Images go in `public/projects/<slug>/`. To link a grid video to its page, add `page: '<slug>'` to its entry in `src/data/projects.ts`.

### Add a project to a category

Edit `src/data/projects.ts`. Find the right category in `categories[]` and add to its `projects` array:

```ts
{
  client: 'Client Name',
  title: 'Project title',
  description: 'Short description (2–3 sentences).',
  keywords: ['keyword1', 'keyword2'],
  // optional external link:
  link: { label: 'Watch on Platform', href: 'https://...' },
  images: [
    // For real images:
    { src: '/projects/my-project/still-1.jpg', caption: 'still 1' },
    // For color placeholders:
    { color: 'linear-gradient(135deg, hsl(280 30% 15%), hsl(280 20% 6%))', caption: 'still 1 / placeholder' },
  ],
}
```

Put real project images in `public/projects/<project-slug>/`.

### Projects without a video clip

In `src/data/projects.ts`, `video` is optional: give `image` instead (a still in `public/projects/…`). Set `pinned: true` to list a project first on the projects page.

### Header

`HeaderBar` is a fixed black bar (`HEADER_HEIGHT`, 72px) with the logo centred, used on the new pages and project pages, which offset their content by `HEADER_HEIGHT`. `FloatingChrome` is the live floating header.

### Edit home page copy

- **Showcase:** set `featured` in the project files (see above). `/?home=grid` previews the featured projects as a grid (rows of 1, 2) instead of the default hover panels (`layout` prop of `Showcase`)
- **Sections copy:** `src/components/kl/Sections.tsx` — each section has its data at the top of its function
- **Contact info:** `src/components/kl/Chrome.tsx` → `CONTACTS` array (email, Instagram)

### Add network-adaptive video variants to the projects grid

Grid videos in `src/data/projects.ts` load lazily (nothing is fetched until a cell
scrolls near the viewport — see `LazyGridVideo` in `SectionProjectsGrid.tsx`) and
adapt to the viewer's connection via the Network Information API
(`src/lib/videoQuality.ts`). By default `video` is just a URL string, which is used
for every connection speed. To serve a lighter encode on slow/metered connections,
give it a `{ high, low }` pair instead:

```ts
{
  client: 'Client Name',
  title: 'Project title',
  video: {
    high: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/project.mp4',
    low: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/project_low.mp4',
  },
  modal: true,
}
```

`low` is selected when the browser reports Data Saver mode, a `2g`/`3g`/`slow-2g`
`effectiveType`, or a measured downlink under ~1.5 Mbps; it falls back to `high`
when the API is unsupported (notably Safari/iOS), since lazy-loading already keeps
those viewers from downloading videos they never scroll to.

To generate a `low` encode from an existing master with `ffmpeg` (480p, ~800kbps,
no audio track since grid videos are muted anyway):

```bash
ffmpeg -i project.mp4 -vf "scale=-2:480" -c:v libx264 -b:v 800k -maxrate 900k \
  -bufsize 1600k -preset slow -an -movflags +faststart project_low.mp4
```

Upload the result next to the original in the CDN bucket and reference both URLs
as shown above.

---

## Pages & routing

**Preview pages (temporary).** The redesign lives on `/new_home` (`NewHomePage.tsx`) and `/new_projects` (`NewProjectsPage.tsx`, plus `/new_projects/<category>`), both `noindex`. `/` and `/projects` keep the live layout (`HomePage.tsx` with the showreel hero, `ProjectsPage.tsx` / `CategoryPage.tsx`, floating `FloatingChrome` header). New pages and project pages use the black `HeaderBar`. Entries marked `preview: true` in `src/data/projects.ts` only appear on the new pages. To go live: point `src/pages/index.astro` and `src/pages/projects/` at the new components, change the `/new_projects` links back to `/projects`, then delete the old components and the `new_*` pages.

| URL                         | Page          | Data source                        |
| --------------------------- | ------------- | ---------------------------------- |
| `/`                         | Home          | `HomePage.tsx` + featured projects |
| `/projects`                 | All projects  | `src/data/projects.ts`             |
| `/projects/<category-slug>` | Filtered list | `categories[]` in `projects.ts`    |
| `/projects/<project-slug>`  | One project   | `src/content/projects/<slug>.md`   |

---

## Dev commands

```bash
npm run dev      # start dev server (http://localhost:4321)
npm run build    # production build → dist/
npm run preview  # preview production build locally
```

---

## Common tasks

### Add a new section to the home page

1. Write the section component in `src/components/kl/Sections.tsx` — give it an `id` prop so scroll-nav works.
2. Export it and import it in `src/components/HomePage.tsx`.
3. Add a `DRAWER_LINKS` entry in `src/components/kl/Chrome.tsx` with the matching `id`.

### Replace placeholder logos/images

Drop files in `public/assets/` or `public/uploads/` and update the `src` path in:

- `src/components/kl/Chrome.tsx` — horizontal logo in drawer

### Add real project images

Place images in `public/projects/<category-slug>/<project>/` and reference them in `projects.ts`:

```ts
images: [{ src: '/projects/films-and-commercials/arte/still-1.jpg', caption: 'still 1' }];
```

### Style consistency rules

- Always use CSS variables from `global.css`, never raw hex values (except in `Primitives.tsx` where tokens are composed)
- Spacing: use `clamp()` for responsive padding — follow the existing `clamp(24px, 5vw, 72px)` pattern
- Borders: `1px solid var(--border-1)` for subtle dividers, `var(--border-2)` for slightly more visible
- Hover states: use the `--kl-pink` or `--kl-lime` glow pattern already established in `KLButton`/`KLIconButton`
- All interactive elements must have clear hover + active states
