# DESIGN.md: KarmaLab website, current state

This document describes the KarmaLab website as of November 2026 (commit `13fafdb`): its visual language, components, information architecture, and the work it presents. Its job is to give anyone redesigning the site (human or agent) an accurate starting point. It is descriptive, not prescriptive. See §0 for the changes applied since.

Sources: a full read of `src/`, renders of every page with Playwright (1440×900 desktop, 390×844 mobile), a contact sheet of every image in `public/`, and frames pulled from every project video on the CDN.

---

## 0. Changes since the audit (December 2026)

The live visual language below is kept as-is, with these rules applied everywhere:

- **No numbering and no small titles above titles.** Section labels (`THE PROBLEM`, `HOW IT WORKS`, `FOR WHOM`, `WHO WE ARE`, `OPEN SOURCE`), the `Our clients` eyebrow, the `01/02/03` numbers on cards, categories and drawer links, and the `Email`/`Instagram` labels in the contact modal are gone. `KLSectionNumber`, `KLEyebrow` and `KLMeta` were deleted.
- **No cards around elements.** The bordered "For whom" grid, the bordered "How it works" cards and the outlined tag pills on category pages are now plain content on black. `KLBorderedGrid` and `KLTag` were deleted.
- **No rounded corners and no oversized shadows.** Removed from the contact modal, video modal, CTA image and drawer, and the hover glows on buttons are gone. Buttons keep their pill shape.

Structure changes:

- **Home:** the hero and the pinned showreel are replaced by a showcase of 2 or 3 featured projects (side by side; the hovered one widens) with an "All projects" button. The rest of the home page is unchanged.
- **Project pages:** `/projects/<slug>`, one Markdown file per project in `src/content/projects/`: title, optional date, "Open the project" button, image slider, formatted text. Grid cells with a page link to it.
- **Showreel:** now an older project in Films & Commercials; its grid cell opens the full cut.

---

## 1. Who the site is for, and what it says

**KarmaLab** is a Paris-based hybrid production and technology studio founded by **Rony Efrat** (filmmaker) and **Pierre de Milly** (software engineer). It sells a **pipeline**: it designs how a film, campaign, exhibition or digital product gets made (people, tools, AI, budget logic), then optionally produces it.

|                                      |                                                                                                                                                                                                                                           |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Audiences** (from `SectionForWho`) | Production companies, cultural institutions, brands, artists and creators                                                                                                                                                                 |
| **Named clients**                    | ARTE, France Télévisions, Cinétévé, Primordial Soup, Atlas V, Ville de Paris, Journées du Patrimoine, ADAGP, Inrō, LVMH, Nona Source, Kenzo, L'Oréal                                                                                      |
| **Positioning line**                 | "There are many ways to create something. / Most of them almost work."                                                                                                                                                                    |
| **Core argument**                    | Most projects start from tools instead of structure. We design the structure. The pipeline stays yours.                                                                                                                                   |
| **Mascot**                           | **Karma**, the founders' black Labrador. The studio is named after her. She appears in the showreel ("This is Karma"), inside the chrome logo's "b", as the chrome dog in the CTA, next to the Octocat, and in the founders' chrome bust. |

### Voice

- Short, declarative, slightly dry. Sentences rarely go past 15 words.
- A setup line in bone, a payoff in pink ("Most projects start from tools **instead of structure.**").
- Honest and anti-hype about technology: "Technology is not neutral, and neither is what you build with it."
- English only. The work and clients are mostly French; French titles are kept as-is (_Une vie en France_, _Coup de cœur_).

---

## 2. Visual language

### 2.1 Summary

> Black void, liquid chrome, two neon accents. Light type, pill shapes, slow floating objects.

![Hero](docs/design/screenshots/home-desktop-01-hero.jpg)

The identity has three layers:

1. **Canvas**: true black (`#000`), with no visible grid or texture except an optional film grain over the hero video.
2. **Material**: 3D liquid-chrome renders with a pink rim light. These include the wordmark, abstract blobs and knots, the dog, and the founders' bust.
3. **Signal**: neon pink (`#FB48C4`) for content emphasis, and lime (`#85FF00`) for anything you can click.

### 2.2 Color

Defined twice: once as Tailwind `@theme` tokens (`--color-kl-*`) and once as raw CSS variables (`--kl-*`) in `src/styles/global.css`.

| Token                                  | Hex                                     | Role in practice                                                            |
| -------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------- |
| `kl-black`                             | `#000000`                               | Page background everywhere                                                  |
| `kl-ink`                               | `#0A0A0B`                               | Elevated surfaces: drawer, contact modal                                    |
| `kl-smoke` / `kl-coal` / `kl-graphite` | `#141417` / `#1C1C20` / `#2A2A30`       | Defined, rarely used                                                        |
| `kl-steel`                             | `#4A4A55`                               | Separators (`·` in client list)                                             |
| `kl-ash`                               | `#8A8A94`                               | Meta text, drawer numbers                                                   |
| `kl-fog`                               | `#C6C6CE`                               | Secondary body copy, section labels                                         |
| `kl-bone`                              | `#EDEDEF`                               | Primary text                                                                |
| **`kl-pink`**                          | **`#FB48C4`**                           | Emphasis words, the second tagline line, names, numbers, menu/close buttons |
| `kl-pink-hot` / `-deep`                | `#FD7BD8` / `#C12E9A`                   | Hover / pressed                                                             |
| **`kl-lime`**                          | **`#85FF00`**                           | Buttons, links, tags, focus outline                                         |
| `kl-lime-hot` / `-deep`                | `#AFFF56` / `#5BB300`                   | Hover / pressed                                                             |
| Semantic                               | `#5EE6A8` `#FFC857` `#FF5C7A` `#7EC8FF` | Defined, unused                                                             |
| `--border-1` / `--border-2`            | white @ 8% / 14%                        | Hairlines, bordered grids                                                   |

**The rule as built:** pink = _meaning_ (what to read), lime = _action_ (what to press). The menu and close buttons are pink because they're "identity" controls. Buttons glow on hover (`0 0 28px` accent at 50%).

**In practice** the page is ~95% black and bone. The accents occupy tiny areas but are so saturated they dominate the eye, which is why the screenshots read as "pink and lime".

### 2.3 Typography

| Family                           | Use                                                         | Weights used                                                |
| -------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| **Space Grotesk** (Google Fonts) | Everything: display, body, buttons                          | 300 (most display + body), 400 (card titles), 500 (buttons) |
| **JetBrains Mono**               | Tags, numbers (`01`), eyebrow "OUR CLIENTS", drawer indices | 400–500                                                     |

Characteristics:

- **Light (300) at large sizes** is the signature: hero tagline `clamp(28px, 5vw, 54px)` / 300 / `-2px` tracking; "Bring your ideas" CTA `clamp(48px, 8vw, 96px)` / 300.
- Body copy is also large and light: 18–20px / 300 / 1.5–1.55 line-height. Long passages read as "set", not "paragraphs".
- Section labels (`KLSectionNumber`) are small uppercase Space Grotesk in fog, _not_ mono. The `n` prop is accepted but ignored, so the numbering system is vestigial.
- Mono is used sparingly, mostly in lime pill tags and pink indices.
- Space Grotesk's quirky `y`, `g` and `j` and its geometric "techno" flavour carry much of the personality.

There is a defined type scale (`--fs-12` … `--fs-128`), but components mostly use inline `clamp()` values or Tailwind arbitrary sizes.

### 2.4 Shape

- **Pill (999px)** for every interactive element: buttons, icon buttons, tags. This is the signature shape.
- **Square / sharp** for media: project video cells, "How it works" cards.
- **24px radius** (`rounded-3xl`) only on the "For whom" bordered grid. **16px** on the video modal and the CTA dog image. **12px** on the contact modal.
- Outline style: buttons are **2px outlined, transparent fill**, and fill solid with accent on hover (text goes black). Never filled at rest.

### 2.5 Imagery

![Brand assets](docs/design/reference/brand-assets-sheet.jpg)

Two completely different families of imagery coexist.

**A. Brand renders (in `public/assets/`, 8.4 MB)**: 3D liquid chrome on black with pink rim light. Liquid wordmark, abstract blobs and knots (`shape_1`, `pipeline`, `technology*`, `production*`, `menu_shape`), an egg, a "C", the dog (Karma) standing, the dog with Octocat, and the founders + dog chrome bust. All 512–1600px PNGs, several with alpha. They are used as **decorative floating objects** (CSS `kl-float` 6–16s loop, random per instance) or with JS parallax.

**B. Project footage (on the S3 CDN, 1920×1080 H.264, 5–27s loops)**: this is the actual work, and it looks nothing like the brand.

![Project footage](docs/design/reference/project-footage-sheet.jpg)

| Project                                        | Visual character of the footage                                                                       |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Failing Forward (ARTE, 2024)                   | AI-generated, warm amber/orange, crowds, lanterns, insects. Painterly, cinematic                      |
| Moustache (spec, 2026)                         | Bright fast-food interior, live action, then a pastel product shot. Comedy                            |
| Women in AI (2026)                             | Pale clinical white, blue sky, helicopter stunt. Glossy AI-musical                                    |
| Une vie en France (Cinétévé / France TV, 2026) | Deep teal/cobalt, painterly fashion atelier (Kenzo's life story). Saturated                           |
| Strike Against the Archive (ADAGP, 2025)       | Documentary of an install: monitor with a green UI in a white gallery                                 |
| Coup de cœur (BHVP, 2018)                      | Wood-panelled historic library, performers. Warm, natural light                                       |
| Sanofi (2017)                                  | Installation build: white workshop, kiosk, warm lounge                                                |
| Peter Lindbergh / Kenzo / Madame C (websites)  | Screen captures: B&W editorial; white + cobalt bag; white with red/yellow/blue dots                   |
| Showreel ("This is Karma", 60s)                | Live action: Rony + Karma in Paris, workshop, studio, a chrome-black dog sculpture in a white gallery |

**Key observation:** the footage spans every palette (amber, cobalt, white, B&W, green UI). None of it is chrome, pink or lime. Today the brand layer and the work layer barely touch: home is almost all brand renders, and /projects is almost all footage with no text on it.

### 2.6 Motion

| Pattern              | Where                                                                                                    | Implementation                                                                     |
| -------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Pinned showreel      | Home: hero (100vh) then reel pinned 160vh                                                                | `ReelFixed`: fixed `<video>`, opacity/blur driven by `window.scroll` → React state |
| Click-to-unlock reel | "Watch video" swaps the 5s muted teaser for the 60s desktop/mobile cut with sound, volume follows scroll | `ReelFixed`                                                                        |
| Hero fade + lift     | Hero text fades and moves −40px on scroll                                                                | `HeroBlock` scroll listener                                                        |
| Logo "breathe"       | Chrome wordmark scales 1.03 and rotates 1.2° over 9s                                                     | `kl-breathe`                                                                       |
| Floating objects     | Chrome shapes bob ±18px, random 6–16s                                                                    | `kl-float` via `ParallaxImage float`                                               |
| Scroll parallax      | "How it works" cards/images                                                                              | `ParallaxDiv` / `ParallaxImage` scroll listeners                                   |
| Section entrance     | Every `section[id]` fades up 12px on view                                                                | CSS `animation-timeline: view()` (no JS)                                           |
| Grid hover           | Video cells brighten 0.8 → 1.2                                                                           | inline `onMouseEnter`                                                              |
| Drawer / modals      | 420ms slide, 320ms fade, `cubic-bezier(.22,1,.36,1)`                                                     | inline transitions                                                                 |

Easing tokens: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` is the house curve. Durations are 120 / 220 / 420 / 680ms.

---

## 3. Components

| Component                 | File                                            | Notes                                                                                                                                                 |
| ------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `KLButton`                | `kl/KLButton.tsx`                               | primary (outlined pill → filled on hover with glow), ghost, text. sm/md/lg. lime or pink. Hover/press via `useState`, colors are hard-coded hex       |
| `KLIconButton`            | `kl/KLIconButton.tsx`                           | Circular outlined button, 2px stroke, glow on hover                                                                                                   |
| `KLSectionNumber`         | `kl/KLSectionNumber.tsx`                        | Small uppercase label. Ignores its `n` prop                                                                                                           |
| `KLEyebrow`               | `kl/KLEyebrow.tsx`                              | Pink mono uppercase, used once ("Our clients")                                                                                                        |
| `KLMeta`, `KLTag`         |                                                 | Mono labels / grey pill tags (KLTag unused)                                                                                                           |
| `KLBorderedGrid` / `Cell` | `kl/KLBorderedGrid.tsx`                         | Hairline grid with 24px outer radius                                                                                                                  |
| `ParallaxImage`           | `kl/ParallaxImage.tsx`                          | Scroll parallax or CSS float                                                                                                                          |
| `FloatingChrome`          | `kl/FloatingChrome.tsx`                         | Fixed top bar: pink burger (left), lime "Contact us" (right). Hidden on home until scroll or hover                                                    |
| `DrawerMenu`              | `kl/DrawerMenu.tsx`                             | Left drawer, 520px, numbered links (What we do, Who we are, Projects, Clients, Contact), GitHub button, chrome shape                                  |
| `ContactModal`            | `kl/ContactModal.tsx`                           | "Say hi." with email + Instagram rows in lime                                                                                                         |
| `SectionProjectsGrid`     | `kl/section-components/SectionProjectsGrid.tsx` | 2-col 16:9 video grid with checkerboard blanks for 3–6 items, lazy `LazyGridVideo`, network-adaptive (`lib/videoQuality.ts`), fullscreen `VideoModal` |
| `Icons`                   | `kl/Icons.tsx`                                  | Hand-rolled Lucide-style SVGs                                                                                                                         |

![Drawer](docs/design/screenshots/ui-drawer-menu.jpg)
![Video modal](docs/design/screenshots/ui-video-modal.jpg)

---

## 4. Information architecture (today)

```
/                         Home: brand + studio pitch (no projects shown)
/projects                 All categories stacked, each = text half + video grid half
/projects/[category]      films-and-commercials | interactive-experiences | digital-interfaces
                          (built, but not linked from anywhere)
```

### 4.1 Home, section by section

| #   | Section (`id`) | Layout                                                                             | Content                                   |
| --- | -------------- | ---------------------------------------------------------------------------------- | ----------------------------------------- |
| 1   | Hero           | 2-col: chrome wordmark / tagline + "Watch video" + "or get in touch"               | Brand                                     |
| 2   | Pinned reel    | Full-bleed 60s showreel, unlockable with sound                                     | "This is Karma"                           |
| 3   | `what-we-do`   | 3fr/2fr: two text blocks ("The problem", "What we do") / huge floating chrome knot | Pitch                                     |
| 4   | `how-it-works` | Staggered 3-column "stair" of cards + floating chrome shapes                       | Pipeline design → Production → Technology |
| 5   | `clients`      | 2×2 bordered grid with chrome icons + client name list                             | For whom                                  |
| 6   | `who-we-are`   | Chrome bust / bio                                                                  | Founders                                  |
| 7   | `cta`          | Chrome dog / "Bring your ideas"                                                    | Contact + Instagram                       |
| 8   | `open-source`  | Blueprint grid bg, text / dog + Octocat                                            | GitHub                                    |

(`SectionValues` exists but is commented out.)

![What we do](docs/design/screenshots/home-desktop-what-we-do.jpg)
![How it works](docs/design/screenshots/home-desktop-how-it-works.jpg)
![For whom](docs/design/screenshots/home-desktop-clients.jpg)
![Who we are](docs/design/screenshots/home-desktop-who-we-are.jpg)

**The home page shows zero projects.** The only link to work is a small lime "Our projects →" inside the Production card and the "Projects" drawer item.

### 4.2 Projects page

![Projects](docs/design/screenshots/projects-desktop-01-top.jpg)

- Title "Our projects" (96px light), then one row per category alternating text-left/grid-right and reversed.
- Grid cells are **bare muted video loops with no title, client or year visible**. You only learn what a project is by clicking, which opens a modal that shows client + title over the video.
- Checkerboard blank cells (black) are intentional "editorial" rhythm but read as missing content.
- No per-project page, text, credits, stills or external link. The data model doesn't support them (see §5).

### 4.3 Mobile

![Mobile](docs/design/screenshots/home-mobile-strip.jpg)

Home collapses reasonably to one column, though section labels collide with the fixed burger. **Category pages are broken on mobile**: a fixed 50/50 split with inline `width: 50%` means the title overflows ("Films & Commercia…") and text wraps one word per line.

![Category mobile](docs/design/screenshots/category-mobile.jpg)

---

## 5. Content model (today)

`src/data/projects.ts`:

```ts
interface Project {
  client?: string;           // e.g. 'Failing Forward' (often actually the project title)
  title?: string;            // e.g. 'Narrative short film distributed by ARTE - 2024' (description + year mixed)
  video: string | { high: string; low: string };
  modal?: boolean;
}
interface Category { slug; n; label; copy; tags[]; projects[] }
```

10 projects in 3 categories:

| Year | Project                    | Category    | Partner                                      |
| ---- | -------------------------- | ----------- | -------------------------------------------- |
| 2026 | Une vie en France          | Films       | Cinétévé / France Télévisions                |
| 2026 | Women in AI                | Films       |                                              |
| 2026 | Moustache                  | Films       | spec                                         |
| 2025 | Strike Against the Archive | Interactive | ADAGP                                        |
| 2024 | Failing Forward            | Films       | ARTE                                         |
| 2018 | Coup de cœur               | Interactive | Bibliothèque historique de la Ville de Paris |
| 2017 | Sanofi                     | Interactive | Sanofi                                       |
| n/a  | Peter Lindbergh            | Digital     | design: David Polonia                        |
| n/a  | Kenzo                      | Digital     | design: Kim Boutin                           |
| n/a  | Madame C                   | Digital     | design: Caroline Ritzler                     |
| n/a  | Showreel "This is Karma"   | (home hero) |                                              |

Gaps for a project-first site: no slug, structured year, status, description, credits, stills, poster frames, external links, or multiple videos per project. `client` and `title` are used inconsistently. **AGENTS.md is out of date**: it documents `description`, `keywords`, `images`, `link` fields and 5 categories that no longer exist.

---

## 6. Audit

### 6.1 Keep (brand equity)

- **Black canvas + bone light type.** It suits video, because footage pops on black.
- **The liquid wordmark** (chrome and flat white/black versions exist) and **Karma the dog** as a recurring character. These are the most ownable assets.
- **Pink = meaning, lime = action** as a rule, even if the dosage changes.
- **Pill-shaped interactive elements** with outlined-to-filled hover.
- **Voice**: short, honest, setup/payoff lines.
- **The video pipeline**: lazy-mounted grid videos and network-adaptive `{high, low}` sources (`lib/videoQuality.ts`). This is good engineering and directly reusable.
- Section-entrance via CSS `animation-timeline: view()` (cheap, no JS).

### 6.2 Retire or rethink

- **Work is hidden.** The home page has no projects, and grid cells carry no labels.
- **Brand renders vs. work.** The chrome objects fill space that the work could fill. On a projects-first site they should become punctuation, not wallpaper.
- **Two saturated accents everywhere.** Next to colourful footage, pink + lime glow buttons compete with the work.
- **Showreel pinned at the top** with a complex unlock/volume-on-scroll mechanic (~300 lines). It becomes an archive project.
- **Blank checkerboard cells** in the grid.
- Vestigial numbering (`KLSectionNumber n`, drawer `01–05`, category `01–03`).

### 6.3 Technical debt worth fixing during the redesign

- 9 `window.addEventListener('scroll')` handlers that `setState` on every frame (hero, reel, parallax ×3, chrome ×3). Replace with CSS scroll-driven animations or IntersectionObserver.
- Pure `#000` everywhere. Fine on a video site, but `kl-ink` exists if softer is wanted.
- Colors hard-coded in `KLButton` / `KLIconButton` instead of tokens. Tokens are also defined twice (`@theme` + `:root`).
- Google Fonts via `<link>`. Self-host for performance and privacy.
- No poster frames on any `<video>`, so cells are black until the video loads.
- Video modal: no controls and no mute toggle, and it auto-plays with sound.
- Category pages: no mobile layout, orphaned (not linked), and the back link points to `/#what-we-do`.
- Unused assets: `technology.png`, `karmalab-logo-*`, `new_logo_monogram.png` (actually a Nona Source logo), `pierrony.png`, `horizontal_logo.svg`, `karmalab_monogram.svg`, `draw-*.png`.
- Page titles use an em dash (`KarmaLab — Projects`) while the home page uses a hyphen.
- Hosting: GitHub Pages via `.github/workflows/deploy.yml` on `master`, `CNAME` → `www.karmalab.tech`. The site is fully static, so any redirects must be meta-refresh pages.

### 6.4 Dial reading (taste-skill scale)

| Dial             | Current | Why                                                                                     |
| ---------------- | ------- | --------------------------------------------------------------------------------------- |
| DESIGN_VARIANCE  | ~6      | Asymmetric splits, stair layout, but every section is "text one side, object the other" |
| MOTION_INTENSITY | ~6      | Pinned reel, parallax, perpetual float; motion is mostly decorative                     |
| VISUAL_DENSITY   | ~3      | Very airy, lots of black                                                                |

---

## 7. File map

```
src/styles/global.css                     tokens (@theme + :root), keyframes, view() entrance
src/layouts/Layout.astro                  head, OG/Twitter, fonts, GA (G-S9LGQTLQG1)
src/components/HomePage.tsx               home composition + TWEAKS
src/components/ProjectsPage.tsx           /projects
src/components/CategoryPage.tsx           /projects/[category]
src/components/kl/Hero.tsx                ReelFixed, HeroBlock, ReelPinnedSpacer
src/components/kl/section-components/*    home sections + SectionProjectsGrid
src/data/projects.ts                      categories + projects
src/lib/videoQuality.ts                   Network Information API → high/low
public/assets, public/uploads             brand renders, logos
CDN: karmalab-cdn.s3.us-east-1.amazonaws.com   all project videos
```

Screenshots: `docs/design/screenshots/`. Reference sheets: `docs/design/reference/`.
