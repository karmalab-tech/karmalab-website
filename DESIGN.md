# DESIGN.md: KarmaLab "Mercury" identity

The site's visual language, and the rules for extending it. The previous version of the site (Space Grotesk, neon pink + lime, numbered small-caps labels) is archived in [`docs/design/before/`](docs/design/before/).

![Home showcase](docs/design/screenshots/home-showcase.jpg)

## The idea

KarmaLab's identity is its **floating liquid-chrome renders**: the wordmark, the blobs and knots, Karma the dog, the founders' bust. They are reflective, molten and pink-rimmed. The redesign takes that material and applies it to the _rest_ of the interface instead of adding more renders:

| The renders have…                        | …so the interface has                                                                                               |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Polished metal with a horizon reflection | **Chrome type**: display headings filled with a metal gradient (bright sky, dark horizon band, light floor)         |
| A pink rim light on every edge           | **Pink as light, not as colour**: rims on buttons, glows, the one emphasised word, focus rings                      |
| Liquid, swollen forms                    | **Droplet buttons** that swell and squish; panels that grow into each other; type that stretches wider when touched |
| Surfaces that ripple                     | **Mercury ripple** over project media on hover                                                                      |
| Objects floating in a black void         | **Pure black canvas**, renders floating, **live mercury** generated in WebGL                                        |

What was removed on purpose: section numbers (`01`, `§ 02`), small uppercase mono labels and eyebrows, the mono typeface, numbered menu items, hairline-bordered grids, lime green, and outlined neon buttons.

---

## 1. Colour

| Token                                        | Value                                         | Use                                                                                            |
| -------------------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `kl-void`                                    | `#000000`                                     | Page. Pure black on purpose: the renders sit on pure black, so they float with no visible box  |
| `kl-ink`                                     | `#0c0c0e`                                     | Raised surfaces: drawer, contact modal                                                         |
| `kl-smoke`                                   | `#141417`                                     | Media placeholders                                                                             |
| `kl-steel` / `kl-ash` / `kl-fog` / `kl-bone` | `#55555f` / `#8d8d97` / `#c3c3cb` / `#ededef` | Metal greys for text, from dim to primary                                                      |
| **`kl-pink`**                                | **`#fb48c4`**                                 | The rim light. Emphasis words in copy, glows, focus, list markers, link colour in project text |
| `--kl-chrome`                                | gradient                                      | Display type, logo                                                                             |
| `--kl-chrome-drop`                           | gradient                                      | Button surfaces                                                                                |
| `--kl-chrome-hot`                            | gradient                                      | Pink metal: button hover, the single word "ideas"                                              |

A film grain (6%, fixed, never repaints) sits over everything.

Lime is gone. One accent only: pink.

## 2. Type

**Bricolage Grotesque** (variable: weight 200–800, width 75–100%), self-hosted via `@fontsource-variable/bricolage-grotesque`. One family for everything.

| Role                              | Setting                                                        | Class                                         |
| --------------------------------- | -------------------------------------------------------------- | --------------------------------------------- |
| Display (section and page titles) | 760 weight, 75% width, −0.025em, line-height 0.92, chrome fill | `kl-display kl-chrome-text` via `<KLHeading>` |
| Card titles                       | Same, smaller (`size="card"`)                                  | `<KLHeading size="card">`                     |
| Body                              | 340–400 weight, 17–24px, line-height 1.45–1.6                  | default                                       |
| Buttons                           | 600 weight, 88% width                                          | `kl-drop`                                     |

At heavy weight and condensed width, Bricolage's ink traps look like molten droplets, which echoes the liquid wordmark without imitating it. The width axis is also used for motion: drawer links stretch from 75% to 100% width on hover (`kl-stretch`).

The chrome gradient repeats every line (`background-size: 100% 1lh`), so multi-line titles reflect line by line like separate pieces of metal.

**Headings name things in one or two words** ("How it works", "For whom"). No numbers, no eyebrows above them, no small labels.

## 3. Shape

- **Pills** for everything you press (`kl-drop`), and round droplets for icons.
- **Soft 22–40px radii** for media and surfaces: showcase panels 30px, grid cells 22px, carousel 30px, cards 32px, modal 36px, drawer 40px (right side only).
- No hairline borders. Surfaces are separated by space and a faint radial sheen, plus an inner top highlight.

## 4. Components

| Component       | File                                            | Notes                                                                                                                                                                |
| --------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `KLButton`      | `kl/KLButton.tsx`                               | `primary` = chrome droplet (swells, pink rim on hover, squishes on press). `text` = link with a mercury underline that pours in. `tone="rim"` makes a text link pink |
| `KLIconButton`  | `kl/KLIconButton.tsx`                           | Round chrome droplet                                                                                                                                                 |
| `KLHeading`     | `kl/KLHeading.tsx`                              | Chrome display heading; condenses out of a blur on scroll                                                                                                            |
| `ChromeLogo`    | `kl/ChromeLogo.tsx`                             | The flat logo used as a CSS mask over the chrome gradient                                                                                                            |
| `MercuryCanvas` | `kl/MercuryCanvas.tsx` + `lib/mercuryShader.ts` | Live WebGL liquid chrome. Props: `scale`, `threshold`, `seed`, `speed`                                                                                               |
| `Showcase`      | `kl/Showcase.tsx`                               | Home hero: 2–3 featured projects as liquid panels                                                                                                                    |
| `Carousel`      | `kl/Carousel.tsx`                               | Scroll-snap slider with droplet arrows and a stretching indicator                                                                                                    |
| `ParallaxImage` | `kl/ParallaxImage.tsx`                          | Floating / scroll-drifting renders (CSS only)                                                                                                                        |
| `useSiteChrome` | `kl/useSiteChrome.tsx`                          | Top bar + drawer + contact modal for every page                                                                                                                      |

![Drawer](docs/design/screenshots/ui-drawer.jpg)

## 5. Motion

Every animation has a reason.

| Motion                                                                              | Why                                           | How                                                                                                                                  |
| ----------------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Showcase panels swell on hover, the others give way; the title grows with its panel | Focus on one project                          | `flex-grow` with an overshoot curve; title in container units (`cqi`)                                                                |
| Mercury ripple over media                                                           | Feedback that the media is live and clickable | Shared SVG `feDisplacementMap` (`#kl-ripple` in `Layout.astro`), driven by `lib/liquid.ts`. Skipped on Safari and for reduced motion |
| Droplet buttons swell, squish on press                                              | Tactile feedback                              | CSS transforms, `--ease-liquid`                                                                                                      |
| Headings condense out of a blur                                                     | Section arrival                               | CSS `animation-timeline: view()`                                                                                                     |
| Renders float                                                                       | They're objects in space, like in the renders | CSS keyframes                                                                                                                        |
| Live mercury                                                                        | Brand material, alive                         | WebGL, pauses off-screen, a single still frame for reduced motion                                                                    |

There are no JS scroll listeners. Scroll effects use CSS scroll-driven animations; "has scrolled" uses an IntersectionObserver sentinel (`useScrolledPast`). Everything respects `prefers-reduced-motion`.

Curves: `--ease-liquid: cubic-bezier(.34,1.56,.64,1)` for swelling, `--ease-out: cubic-bezier(.22,1,.36,1)` for settling.

## 6. Pages

### Home

The **showcase replaced the hero**. It shows 2–3 featured projects as full-height panels with looping video, then an "All projects" droplet and "or get in touch". Every section below kept its layout; only the identity changed.

![Hover](docs/design/screenshots/home-showcase-hover.jpg)
![What we do](docs/design/screenshots/home-what-we-do.jpg)
![How it works](docs/design/screenshots/home-how-it-works.jpg)
![For whom](docs/design/screenshots/home-for-whom.jpg)
![CTA](docs/design/screenshots/home-cta.jpg)
![Open source](docs/design/screenshots/home-open-source.jpg)

### Project page (`/projects/<slug>`)

Back link, chrome title, optional date, an "Open the project" droplet, then the image carousel (or a single still), then the Markdown text in a readable column. A pool of live mercury sits behind the header; each project gets its own seed, so each pool has a different shape.

![Project header](docs/design/screenshots/project-header.jpg)
![Carousel](docs/design/screenshots/project-carousel.jpg)
![Text](docs/design/screenshots/project-text.jpg)

### Projects index and category pages

Same layout as before. Cells are rounded; the project name appears in chrome on hover (always visible on mobile); projects with a page link to it, the others open the video modal (now with controls).

![Projects grid](docs/design/screenshots/projects-grid-hover.jpg)

### Mobile

![Mobile home](docs/design/screenshots/mobile-home.jpg) ![Mobile project](docs/design/screenshots/mobile-project.jpg) ![Mobile category](docs/design/screenshots/mobile-category.jpg)

## 7. Rules for new work

1. No numbering, no eyebrows, no small uppercase labels. Name a section with one `KLHeading`.
2. Pink is light: use it sparingly, as emphasis or as a rim. Never a second accent colour.
3. Don't add new chrome renders. If a space needs the material, use `MercuryCanvas` or chrome type.
4. Interactive = droplet (`KLButton`) or pour link. No outlined buttons.
5. Media gets rounded corners and the ripple; titles over media get `kl-on-media` for legibility.
6. No em dashes in visible copy.
