# Design directions: a projects-first KarmaLab

Companion to [`/DESIGN.md`](../../DESIGN.md), which documents the current site. This doc proposes where to go next.

**Brief (from the team):** retire the current home. Lead with current and recent projects, with older ones below. Each project gets its own page with several videos, images, explanatory text and, usually, an external link. The current home showreel becomes one of the older projects.

**Design read:** a studio portfolio for commissioners (producers, broadcasters, curators, brand leads) who need to see the work fast and understand what KarmaLab actually did on it. It is a _redesign that overhauls the structure but preserves the brand_: keep the black canvas, Space Grotesk, the liquid wordmark, Karma the dog, pink = meaning and lime = action. Change what leads the page.

The mockups below are static HTML built with real stills pulled from the CDN videos (`docs/design/directions/*.html`). They show composition, not final copy. Grey italic text in square brackets marks content that doesn't exist yet.

---

## 0. What all three directions share

These are the decisions I'd make whichever direction you pick.

### 0.1 The footage leads, the brand frames

The audit's main finding is that KarmaLab's work spans every palette: amber AI cinema, cobalt painterly film, white minimal web, green-screen installation UI. Today the chrome renders and two neon accents take the stage, and the work is hidden. In every direction:

- **Video and stills take most of the pixels.** The chrome renders move to the edges: footer, studio page, 404, loading.
- **Pink is rationed** to one job: status or emphasis ("New", a payoff line). **Lime** is only for things you press.
- Glow on hover stays, but only on the pill buttons.
- Every project has a **title, client and year visible without clicking**. Today's grid cells are anonymous.

### 0.2 Information architecture

```
/                       Home: current + recent projects, then archive
/projects               Full index with filters (Film / Installation / Interface / AI)
/projects/[slug]        One page per project
/studio                 Pitch (problem → pipeline → production → technology),
                        founders, for whom, clients, open source
```

- The current home sections (What we do, How it works, For whom, Who we are, Open source) consolidate into **/studio**. The copy is good, it's just in the wrong place.
- The three existing category URLs (`/projects/films-and-commercials`, `/interactive-experiences`, `/digital-interfaces`) become static redirect pages to `/projects?f=…`, since GitHub Pages can't do server redirects. Project slugs must avoid those three names.
- **The showreel becomes a project:** `/projects/this-is-karma`, filed in the archive, with the 60s cut as its main video.
- Nav goes from a hidden burger drawer to a **visible one-line nav**: Work, Studio, Contact. With only three items there's no need to hide them on desktop. The drawer stays on mobile.

### 0.3 Content model

Move from one `projects.ts` file to an **Astro content collection**: one Markdown file per project with a typed (zod) frontmatter. Each project becomes something you can edit on its own, the text lives in Markdown, and the build validates it.

```yaml
# src/content/projects/une-vie-en-france.md
title: Une vie en France
client: Cinétévé
partners: [France Télévisions]
year: 2026
status: current # current | recent | archive  (drives home placement)
featured: true # candidate for the home hero
disciplines: [film, ai, post-production]
summary: Short-form biopic series produced by Cinétévé for France Télévisions.
cover:
  {
    video: { high: …/Kenzo_1.mp4, low: …/Kenzo_1_low.mp4 },
    poster: /projects/une-vie-en-france/poster.jpg,
  }
media:
  - { type: video, src: …, poster: …, caption: … }
  - { type: image, src: …, alt: … }
  - { type: gallery, items: […] }
links: [{ label: Watch on france.tv, href: … }]
credits: [{ role: Production, name: Cinétévé }, { role: Pipeline & production, name: KarmaLab }]
pipeline: # optional, see Direction B
  - { step: Script & storyboard, tools: [] }
---
2 to 3 short paragraphs. The brief, what we built, how the pipeline worked.
```

### 0.4 Technical foundations

- **Poster frames for every video** (generated with ffmpeg at build or upload time). This fixes the black-until-loaded cells and gives a fast LCP.
- Keep `LazyGridVideo` and `lib/videoQuality.ts` (lazy mount + network-adaptive `{high, low}`). They are exactly right for a video-heavy index.
- Project pages are **static Astro pages**, with React islands only for the video player and filters. Most of the site no longer needs `client:load`.
- Replace the 9 `window.scroll` → `setState` handlers with CSS scroll-driven animations or IntersectionObserver. Honour `prefers-reduced-motion`.
- A real video player for project pages: controls, mute toggle, fullscreen, captions-ready. No autoplay with sound.
- Self-host Space Grotesk + JetBrains Mono. Unify tokens (one source in `@theme`) and stop hard-coding hex values in `KLButton`.
- Mobile layouts defined for every page (the current category pages are broken at 390px).

---

## Direction A: Screening Room

_Cinema-first. The site behaves like a festival programme: one film on the big screen, the next ones queued, the back catalogue in a ledger._

|              |                                                                       |
| ------------ | --------------------------------------------------------------------- |
| Dials        | VARIANCE 7 · MOTION 6 · DENSITY 3                                     |
| Feels like   | A film distributor or post house site, with KarmaLab's voice          |
| Brand dosage | Low. Chrome dog only in the footer CTA. Pink only on "Latest release" |

![A home](directions/a-screening-room-home.jpg)

**Home**

1. **Now:** the featured project plays full-bleed (muted loop + poster) with a big light title, one line of context and "View project". A thin 3-segment progress bar shows that it rotates through the 2 or 3 `featured` projects.
2. **Recent:** 3 to 4 large cards on an asymmetric 12-column grid with mixed aspect ratios (16:9 next to 4:5), title and year _under_ the image, never on it.
3. **Archive:** a typographic ledger (year · title · client · discipline · ↗). On hover, a still floats next to the row. This is where the showreel, 2017-2018 installations and the websites live.
4. Footer: "Bring your ideas." + chrome Karma + contact links.

![A project](directions/a-screening-room-project.jpg)

**Project page:** full-bleed hero video with an explicit "Play with sound", the title overlapping the bottom of the frame, a 4-up facts row (client, partner, year, link), a lede plus 2–3 paragraphs in a narrow column, an asymmetric stills grid, film-style credits, and a full-width "Next project" that previews its footage.

- **For:** maximum emotion. Best fit for the strongest recent work (Une vie en France, Women in AI, Failing Forward), which is cinematic. The simplest to read and to maintain.
- **Against:** less of the "we design pipelines" story, so it can read as a production company like many others. Heavy video on home, which the poster + lazy + low-quality system has to carry. Websites and installations look weaker at full bleed.
- **Effort:** medium.

---

## Direction B: Pipeline Index

_Studio-first. The home page is an index of work, and every project page explains how it was made. It sells the method, not just the result._

|              |                                                                              |
| ------------ | ---------------------------------------------------------------------------- |
| Dials        | VARIANCE 5 · MOTION 4 · DENSITY 5                                            |
| Feels like   | An editorial / research lab index                                            |
| Brand dosage | Medium. Mono gets more presence, the positioning line in pink leads the page |

![B home](directions/b-pipeline-index-home.jpg)

**Home**

1. A 3-line positioning statement ("Hybrid production for film, exhibitions and the web. _We design the pipeline, then build it._"). No hero video.
2. **Filters** as lime pills: All, Film, Installation, Interface, AI.
3. **Current projects as tall rows:** year, title, one-line summary, discipline chips, a 16:9 loop on the right, status ("New").
4. **Earlier:** the same columns collapsed to one line each, with a still that peeks on hover.
5. A compact method strip (Pipeline design → Production → Technology) linking to /studio.

![B project](directions/b-pipeline-index-project.jpg)

**Project page: the "case file".** A sticky left column holds the facts _and a pipeline timeline_ (steps, with the tools used at each), plus the external link. The right column scrolls through the hero video, text and stills.

- **For:** the most differentiating. The pipeline block turns their core pitch into evidence on every project. Scans fast for curators and producers. Works for websites and installations as well as for films. The lowest motion and video load, so the easiest to make fast.
- **Against:** cooler and more cerebral, and the first impression is type rather than image. It only works if each project gets real pipeline content (the block in the mockup is a labelled example), which is the biggest content ask of the three.
- **Effort:** medium-low to build, higher in writing.

---

## Direction C: Liquid Mosaic

_Brand-forward. The chrome world stays loud, and the work is set into it like jewels in a tray. Each project page takes on the colour of its own footage._

|              |                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------- |
| Dials        | VARIANCE 8 · MOTION 7 · DENSITY 4                                                                   |
| Feels like   | The current site's personality, now about the work                                                  |
| Brand dosage | High. Tagline kept as the opener, rounded tiles, chrome Karma as a "Studio" tile, pink "New" badges |

![C home](directions/c-liquid-mosaic-home.jpg)

**Home**

1. The existing tagline ("There are many ways to create something. _Most of them almost work._") opens the page, small enough that the work starts above the fold.
2. **A bento mosaic of current work:** the featured project is a 4×3 tile, the others are smaller tiles. Each tile has a soft **glow sampled from its own footage** (cobalt for Une vie en France, green for Strike, warm for Moustache). One tile is the chrome dog linking to /studio.
3. **Earlier work** as a uniform 4-column grid of rounded thumbnails with title + client + year underneath. Open source sits in the grid as a tile.
4. A rounded, pink-tinted CTA panel with the chrome dog.

![C project](directions/c-liquid-mosaic-project.jpg)

**Project page:** the whole page is tinted with the project's **ambient colour** (a radial wash plus a glow under the hero), so every project feels like its own world. The discipline chips take that colour too. Tile-to-hero shared-element transition (View Transitions API, which Astro supports natively).

- **For:** the most memorable and the closest to the current identity, so the brand isn't lost. The ambient colour idea solves the "chrome vs. footage" clash by making the brand's rim-light borrow the footage's colour.
- **Against:** the most complex to build well (mosaic rhythm with varying counts, colour extraction, page transitions). The rounded tiles soften the cinematic feel. Bento layouts need exact cell counts, so the grid has to be re-composed every time `current` projects change.
- **Effort:** high.

---

## Side by side

|                                  | A · Screening Room       | B · Pipeline Index                       | C · Liquid Mosaic           |
| -------------------------------- | ------------------------ | ---------------------------------------- | --------------------------- |
| First impression                 | One film, full screen    | A statement and a list                   | A colourful tray of work    |
| Best for                         | Films                    | Mixed portfolio, method                  | Brand recall                |
| Tells the "pipeline" story       | Weakly                   | Strongly                                 | Weakly                      |
| Current brand kept               | Partly                   | Partly                                   | Mostly                      |
| Video weight on home             | High                     | Medium                                   | Medium-high                 |
| Content needed per project       | Text, stills, credits    | Text, stills, **pipeline steps + tools** | Text, stills                |
| Build effort                     | Medium                   | Medium-low                               | High                        |
| Maintenance when projects change | Easy (toggle `featured`) | Easy                                     | Re-check mosaic composition |

## Recommendation

**Use A as the spine and borrow one idea from each of the others.**

- **A's home:** the cinematic "Now" hero and recent cards, then the archive ledger. The strongest recent projects are films, and a commissioner should feel the work in the first second.
- **B's pipeline block on project pages,** as an optional section (projects that have it show it; others don't). It's the one thing that makes KarmaLab different from a production company, and it belongs next to the evidence.
- **B's filters on `/projects`,** so websites and installations have a dignified, scannable home.
- **C's ambient colour** as a subtle accent on project pages only (hero glow + chips). It costs little and keeps the brand's "rim light" alive without the chrome taking over.

If you want the site to stay unmistakably _KarmaLab-weird_, pick C instead and accept the higher build cost. If writing pipeline content for every project is realistic, B on its own is the most strategic choice.

---

## What I need from you before building

1. **Which projects are "current", which are "recent"?** My working assumption is current = 2026 (Une vie en France, Women in AI, Moustache) and recent = 2025 (Strike), with everything else in the archive. Are there newer projects that aren't on the site yet?
2. **Per project:** 2 to 3 paragraphs of text, credits, an external link, and any extra videos or stills beyond the single loop on the CDN. Even a rough dump (Notion, Drive, a voice memo) is enough for me to draft from.
3. **Years** for Peter Lindbergh, Kenzo, Madame C and the showreel.
4. **The chrome renders:** keep as footer / studio / 404 punctuation (my suggestion), or retire them?
5. **Language:** English only, or a French version (most clients and the press are French)?
6. **Which direction** (or the recommended hybrid)? Then I'll build it on a branch with the content collection and two or three fully filled project pages first, so we can judge it with real content before migrating everything.

---

_Mockup sources: `docs/design/directions/{a-screening-room,b-pipeline-index,c-liquid-mosaic}.html` (open locally; images in `directions/img/`). References surveyed: project-first studio patterns on Awwwards / Codrops (Bittercreek, Nite Riot, Naked City Films, Rodeo Films' hover project list, Silverfish's list-with-video-hover)._
