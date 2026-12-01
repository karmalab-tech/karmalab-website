# AGENTS.md: KarmaLab website

Astro + React (client-side islands) website for KarmaLab, a creative studio.
Visual identity: **"Mercury"**, liquid chrome on pure black with a pink rim light. Read `DESIGN.md` before changing anything visual.

---

## Stack

| Layer      | Tool                                                                   |
| ---------- | ---------------------------------------------------------------------- |
| Framework  | Astro 6 (static output, GitHub Pages)                                  |
| UI islands | React 19 (`client:load`)                                               |
| Content    | Astro content collection (`src/content/projects/*.md`)                 |
| Language   | TypeScript (strict)                                                    |
| Styling    | Tailwind CSS v4 (`@tailwindcss/vite`) + CSS custom properties          |
| Font       | Bricolage Grotesque (variable), self-hosted via `@fontsource-variable` |
| Icons      | `@phosphor-icons/react`, wrapped in `src/components/kl/Icons.tsx`      |

**Styling rules:** Tailwind utilities for layout and spacing. Identity classes live in `src/styles/global.css`: `kl-display`, `kl-chrome-text`, `kl-chrome-hot-text`, `kl-drop`, `kl-pour`, `kl-rim`, `kl-on-media`, `kl-prose`, `kl-floating`, `kl-parallax`, `kl-condense`. Colour tokens are available as `text-kl-bone`, `bg-kl-ink`, `text-kl-pink`, etc. Use `style` only for dynamic values. No styled-components, no CSS modules.

**Identity rules (see DESIGN.md §7):** no section numbers, no eyebrows or small uppercase labels, one accent (pink), no new chrome renders (use `MercuryCanvas` or chrome type instead), no JS scroll listeners, no em dashes in copy.

---

## Project structure

```
src/
  content.config.ts         # schema for project pages
  content/projects/*.md     # one file per project page (file name = URL)
  data/projects.ts          # categories + video grid (projects index/category pages)
  styles/global.css         # tokens, chrome materials, motion, prose
  layouts/Layout.astro      # HTML shell, meta, shared SVG filters (#kl-ripple)
  lib/
    liquid.ts               # ripple(), useScrolledPast(), useEscape()
    mercuryShader.ts        # WebGL liquid chrome shader
    projectsContent.ts      # getShowcase() for the home page
    videoQuality.ts         # network-adaptive video sources
  components/
    HomePage.tsx            # Showcase + home sections
    ProjectsPage.tsx        # /projects
    CategoryPage.tsx        # /projects/<category>
    ProjectPage.tsx         # /projects/<project>
    kl/
      KLButton, KLIconButton, KLHeading, ChromeLogo, MercuryCanvas,
      Showcase, Carousel, ParallaxImage, Icons, useSiteChrome,
      FloatingChrome, DrawerMenu, ContactModal, CategoryIntro
      section-components/   # WhatWeDo, HowItWorks, ForWho, WhoWeAre, CTA, OpenSource, ProjectsGrid
  pages/
    index.astro
    projects/index.astro
    projects/[slug].astro   # serves category pages AND project pages
public/
  assets/, uploads/         # chrome renders and logos
  projects/<slug>/          # project page images
```

---

## Primitives

```tsx
<KLButton size="lg" href="/projects">All projects</KLButton>          // chrome droplet
<KLButton variant="text" onClick={fn}>or get in touch</KLButton>     // mercury underline
<KLButton variant="text" tone="rim" href="/x">Pink link</KLButton>
<KLIconButton onClick={fn} title="Open menu"><IconMenu /></KLIconButton>
<KLHeading>How it works</KLHeading>                                   // section title in chrome
<KLHeading as="h1" size="title">Our projects</KLHeading>
<KLHeading as="h3" size="card">Brands</KLHeading>
<MercuryCanvas scale={2.6} threshold={0.55} seed={[3, 1]} className="absolute inset-0" />
```

---

## Content

### Add a project page

Create `src/content/projects/<slug>.md`. The file name is the URL (`/projects/<slug>`); it must not match a category slug (the build fails if it does).

```md
---
title: Project title
date: '2026' # optional, free text
summary: One line, used on the home page and in social cards.
link: # optional: the "Open the project" button
  href: https://...
  label: Open the project # optional, this is the default
images: # one = a still, several = a carousel
  - { src: /projects/<slug>/still-1.jpg, alt: Describe the image }
  - { src: /projects/<slug>/still-2.jpg, alt: Describe the image }
featured: 1 # optional: 1, 2 or 3 puts it in the home showcase, in that order
video: https://karmalab-cdn.s3.us-east-1.amazonaws.com/clip.mp4 # optional: showcase loop
---

The text. Use **bold**, _italic_, [links](https://...), lists and > quotes.

## A heading

Paragraphs...
```

Put images in `public/projects/<slug>/` (JPG, about 1600px wide). To pull stills from a video:

```bash
ffmpeg -ss 4 -i clip.mp4 -frames:v 1 -vf scale=1600:-2 -q:v 5 public/projects/<slug>/still-1.jpg
```

### Change what's on the home page

Set `featured: 1`, `2` or `3` in the project files (max 3 are shown). Remove `featured` to take one off.

### Link a grid video to its project page

In `src/data/projects.ts`, add `page: '<slug>'` to the project entry. Without `page`, clicking opens the video modal (`modalVideo` can point to a longer cut, as the showreel does).

### Network-adaptive video variants

Grid videos load lazily and adapt to the viewer's connection (`src/lib/videoQuality.ts`). Give `video` a `{ high, low }` pair instead of a string to serve a lighter encode on slow connections:

```ts
video: {
  high: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/project.mp4',
  low: 'https://karmalab-cdn.s3.us-east-1.amazonaws.com/project_low.mp4',
},
```

```bash
ffmpeg -i project.mp4 -vf "scale=-2:480" -c:v libx264 -b:v 800k -maxrate 900k \
  -bufsize 1600k -preset slow -an -movflags +faststart project_low.mp4
```

### Edit home page copy

- **Sections:** `src/components/kl/section-components/*` (copy is at the top of each file)
- **Contact info:** `src/components/kl/ContactModal.tsx` → `CONTACTS`
- **Menu:** `src/components/kl/DrawerMenu.tsx` → `DRAWER_LINKS`

---

## Pages & routing

| URL                         | Page                         | Data source                              |
| --------------------------- | ---------------------------- | ---------------------------------------- |
| `/`                         | Home (showcase + sections)   | `HomePage.tsx`, featured project files   |
| `/projects`                 | All categories + video grids | `src/data/projects.ts`                   |
| `/projects/<category-slug>` | One category                 | `categories[]` in `projects.ts`          |
| `/projects/<project-slug>`  | One project                  | `src/content/projects/<project-slug>.md` |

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

1. Write it in `src/components/kl/section-components/`, give the `<section>` an `id`, title it with `<KLHeading>`.
2. Export it from `section-components/index.ts` and add it to `HomePage.tsx`.
3. Add a `DRAWER_LINKS` entry in `DrawerMenu.tsx` if it should be in the menu.
