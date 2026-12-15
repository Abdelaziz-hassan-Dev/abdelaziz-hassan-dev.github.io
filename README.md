# Abdelaziz Hassan — Engineering Portfolio (`abdelaziz_`)

[![Deploy & Verify Portfolio](https://github.com/Abdelaziz-hassan-Dev/abdelaziz-hassan-dev.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/Abdelaziz-hassan-Dev/abdelaziz-hassan-dev.github.io/actions/workflows/deploy.yml)

Static engineering portfolio for **Abdelaziz Hassan** (*Embedded Systems & IoT Engineer*), built with **Astro**, **Tailwind CSS**, and **MDX Content Collections**, and deployed automatically to **GitHub Pages** (`https://abdelazizhassan.dev`).

---

## 1. Tech Stack & Architecture

| Layer | Choice | Notes |
| :--- | :--- | :--- |
| **Framework** | [Astro 5](https://astro.build/) (Static SSG) | Zero client JS by default; native i18n routing (`en` at `/` and `tr` at `/tr/`) |
| **Content** | MDX + Astro Content Collections | Type-checked project/case-study schema in `src/content.config.ts` |
| **Styling** | Tailwind CSS + CSS Custom Properties | Design tokens in `src/styles/global.css` (Light & Dark modes active with zero-FOUC toggle) |
| **Typography** | Self-hosted `Inter` (`latin` + `latin-ext`) & `JetBrains Mono` | Full Turkish glyph support (`ğ, ü, ş, ı, İ, ö, ç`) with zero external font requests |
| **Icons** | `@lucide/astro` | `1.75px` stroke hardware & UI icons |
| **CI/CD** | GitHub Actions (`.github/workflows/deploy.yml`) | Runs build + automated link/asset/scope verification (`npm run verify`) on push to `main` |

### Repository Map

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD pipeline
├── assets/                        # Single source of truth for all photos, diagrams, videos & CV
│   ├── cv/cv.pdf                  # Synced automatically to /cv.pdf at build time
│   ├── experience/                # Experience & education card photos / SITL screenshot
│   ├── profile/portrait.jpg       # Hero portrait
│   └── projects/<slug>/...        # Hardware photos, diagrams, and demo.mp4 clips
├── docs/                          # Engineering documentation & historical archive
│   ├── README.md                  # Documentation index
│   ├── requirements.md            # Approved Product Requirements Document (PRD)
│   ├── design-system.md           # Approved Design System & Accessibility Specification
│   ├── wireframes.md              # Desktop & 360px Mobile Low-Fidelity Wireframes
│   ├── assets-manifest.md         # Asset inventory & launch status checklist
│   ├── benchmarks.md              # Live Lighthouse, Core Web Vitals, payload & WCAG AA audit
│   └── archive/                   # Approved Week 1–2 copy specs & TR review records
├── public/                        # Static root files (favicon.svg, robots.txt) + auto-synced cv.pdf & media/
├── scripts/
│   ├── sync-public.mjs            # Copies cv.pdf & .mp4 demos from assets/ to public/ before dev/build
│   ├── verify-build.mjs           # Post-build verification of routes, links, anchors & scope rules
│   └── audit-metrics.mjs          # Enforces 0-JS/CSS payload budget & W3C WCAG 2.1 AA contrast ratios
└── src/
    ├── components/                # Navbar, Footer, AssetFrame, CaseStudyPage, and Home sections
    ├── content/projects/{en,tr}/  # Localized MDX case studies (EN & TR)
    ├── content.config.ts          # Zod schema for MDX projects collection
    ├── data/site.ts               # Home page copy (EN & TR: Hero, Highlights, Earlier Work, Experience, Skills, Contact)
    ├── i18n/ui.ts                 # UI string dictionary & routing helpers (EN & TR active)
    ├── layouts/BaseLayout.astro   # HTML shell, SEO/OpenGraph metadata, hreflang, zero-FOUC theme init
    ├── pages/                     # Routes: /, /projects/[slug], /tr/, /tr/projects/[slug], 404.astro
    └── styles/global.css          # CSS custom property color tokens & prose styles
```

> **Local workspace note:** Personal study notes, private checklists, and unused image backups live in `notes/` (gitignored — never pushed to GitHub).

---

## 2. Engineering Workflow (SDLC, CI/CD & AI-Assisted Development)

As an Embedded Systems & IoT Engineer (not a dedicated frontend developer), I built this portfolio using a **spec-driven Software Development Life Cycle (SDLC)** paired with **Antigravity** as an AI coding agent — keeping strict engineering ownership over requirements, architecture, technical accuracy, and automated verification gates:

1. **Requirements & Scope Definition ([`docs/requirements.md`](./docs/requirements.md)):** Locked the target audience, information architecture, explicit scope exclusions, and measurable Definition of Done (Lighthouse ≥ 95, zero broken links, 100% CV alignment) before writing code.
2. **Design System & Low-Fidelity Wireframes ([`docs/design-system.md`](./docs/design-system.md), [`docs/wireframes.md`](./docs/wireframes.md)):** Defined accessible WCAG AA Light/Dark CSS custom property tokens, typography scale, and desktop/360px mobile layouts upfront.
3. **Asset Governance ([`docs/assets-manifest.md`](./docs/assets-manifest.md)):** Tracked every hardware photo, diagram, demo video, and CV export under a single source of truth with non-blocking development placeholders and a `--strict-launch` gate *(see [`docs/README.md`](./docs/README.md) for the full documentation index)*.
4. **Automated CI/CD & Post-Build Verification ([`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)):** Every push to `main` runs `sync-public.mjs`, builds the static Astro bundle, executes `scripts/verify-build.mjs` (validating routes, internal links, hash anchors, assets, and scope rules), and deploys automatically to GitHub Pages.
5. **Iterative Releases:** Shipped `V1` (English, Light Mode, Lighthouse `99–100 / 100 / 100 / 100`), followed by `V1.1` (default Dark Mode with zero-FOUC Light toggle, emerald visual refresh, native-reviewed Turkish `/tr/` localization, and full live production verification in [`docs/benchmarks.md`](./docs/benchmarks.md)).

### Quality & Performance Benchmarks (`V1.1` Live Production)

This portfolio is benchmarked against recognized industry standards (**Google Lighthouse / W3C Core Web Vitals** and **W3C WCAG 2.1 Level AA**) with automated CI gates rather than unverified claims. Full per-route metrics (`EN` + `TR`, Mobile & Desktop), payload budgets, and step-by-step independent verification instructions live in **[`docs/benchmarks.md`](./docs/benchmarks.md)** — or verify immediately via **[Google PageSpeed Insights ↗](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fabdelazizhassan.dev%2F)** and the **[public GitHub Actions CI logs ↗](https://github.com/Abdelaziz-hassan-Dev/abdelaziz-hassan-dev.github.io/actions/workflows/deploy.yml)**:

| Metric / Gate | Measured Result | Target / Standard |
| :--- | :--- | :--- |
| **Lighthouse Mobile (`6` routes)** | `98–100` Perf · `100` A11y · `100` Best Practices · `100` SEO | `>= 95` (`Lighthouse 13.8.0`) |
| **Lighthouse Desktop (`6` routes)** | `100` Perf · `100` A11y · `100` Best Practices · `100` SEO (`CLS <= 0.033`, `TBT = 0 ms`) | `>= 95` (`Lighthouse 13.8.0`) |
| **Client JS & CSS Budget** | `0 B` external JS bundles (`4.8–6.3 KB` minimal inline scripts); `8.62 KB` gzipped CSS | `npm run audit:metrics` |
| **WCAG 2.1 AA Contrast** | Dark Mode `6.91:1–19.06:1` · Light Mode `5.38:1–19.90:1` across all `28` token pairs | W3C WCAG 2.1 `SC 1.4.3` / `1.4.11` |
| **CI/CD Strict Gate** | `7` HTML pages, internal links/anchors, `0` placeholders, privacy/scope rules verified on push | `verify-build.mjs --strict-launch` |

---

## 3. Local Development

**Prerequisites:** Node.js `>= 20` and `npm`.

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://localhost:4321)
npm run dev

# 3. Build static production bundle into dist/
npm run build

# 4. Run automated route, link, anchor & scope verification
npm run verify

# 5. Audit static payload budget & W3C WCAG 2.1 AA contrast tokens
npm run audit:metrics

# (CI Launch Gate) Fail verification if any missing-asset placeholder remains active:
node scripts/verify-build.mjs --strict-launch
```

---

## 4. Maintenance Guide

### A. Editing Home Page Text (Bio, Timeline, Skills, Earlier Work, Contact)
Open **`src/data/site.ts`** and edit the typed `en` and `tr` locale objects directly:
- `heroContent` — Headline, role subtitle, 3-sentence bio, and portrait path.
- `highlights` — The 3 cards in the Highlights Strip.
- `earlierWork` — The compact Earlier Work card (Color Sensor).
- `featuredExperience` — The featured Teknofest UAV Leadership & Systems card.
- `timelineEntries` — Experience & Education visual photo cards.
- `skillCategories` — The 3 Technical Skills cards.
- `siteMeta` — Shared owner links (email, LinkedIn, GitHub, CV URL) and localized metadata description.

### B. Updating Your CV (`cv.pdf`)
1. Export your updated PDF to **`assets/cv/cv.pdf`** (overwriting the existing file).
2. Commit and push to `main`.
   *(Do **not** manually copy `cv.pdf` or `.mp4` videos into `public/` — `scripts/sync-public.mjs` automatically syncs them from `assets/` into gitignored `public/cv.pdf` and `public/media/` on every `dev` and `build` run.)*

### C. Replacing a Pending Hardware Photo (e.g., `fire-monitoring/hero.jpg`)
1. Drop the real camera photo at **`assets/projects/fire-monitoring/hero.jpg`**.
2. Run `npm run build` (or push to `main`).
   *`<AssetFrame />` automatically detects the file, optimizes it to responsive WebP via `astro:assets`, and replaces the dashed development placeholder — zero code edits needed.*

### D. Adding a New Featured Project & Case Study
Adding a new project requires **no component or routing code changes**:

1. **Add assets:** Create `assets/projects/<new-slug>/` with `hero.jpg` (and optional diagrams or `demo.mp4`). If adding a `demo.mp4`, register it in `scripts/sync-public.mjs`.
2. **Create localized MDX files:** Add **`src/content/projects/en/<new-slug>.mdx`** and **`src/content/projects/tr/<new-slug>.mdx`** using the frontmatter schema in `src/content.config.ts`:
   ```mdx
   ---
   lang: "en"
   projectSlug: "<new-slug>"
   order: 3
   title: "Project Title"
   meta: "Category · MM/YYYY – MM/YYYY"
   cardSummary: "2–3 sentence summary shown on the Home page Selected Projects card."
   cardTechPills: ["STM32", "FreeRTOS", "CAN"]
   leadSummary: "1–2 sentence technical hook shown at the top of the Case Study page."
   quickSpecs:
     role: "Sole Developer"
     hardware: "MCU & Sensors"
     coreStack: "C, FreeRTOS, Protocols"
     githubUrl: "https://github.com/Abdelaziz-hassan-Dev/Repo_Name"
     hasDemoAnchor: true
   heroVisual:
     src: "assets/projects/<new-slug>/hero.jpg"
     alt: "Descriptive alt text of the hardware setup"
     caption: "Caption underneath the hero photo."
   nextCaseStudy:
     slug: "fire-monitoring"
     label: "IoT Fire, Gas & Temperature Monitoring Module"
   ---

   import AssetFrame from '../../../components/AssetFrame.astro';

   ## 1. Problem & Scope
   ...
   ```
3. Run `npm run build && npm run verify` to confirm `/projects/<new-slug>` and `/tr/projects/<new-slug>` build cleanly with zero broken links.

---

## 5. GitHub Pages Deployment Setup

1. Push this repository to **`Abdelaziz-hassan-Dev/abdelaziz-hassan-dev.github.io`** (`main` branch).
2. On GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Every push to `main` triggers `.github/workflows/deploy.yml` and publishes to `https://abdelazizhassan.dev`.
