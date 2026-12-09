# Abdelaziz Hassan — Engineering Portfolio (`abdelaziz_`)

Static engineering portfolio for **Abdelaziz Hassan** (*Embedded Systems & IoT Engineer*), built with **Astro**, **Tailwind CSS**, and **MDX Content Collections**, and deployed automatically to **GitHub Pages** (`https://abdelaziz-hassan-dev.github.io`).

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
│   ├── MANIFEST.md                # Asset inventory & launch status checklist
│   ├── cv/cv.pdf                  # Synced automatically to /cv.pdf at build time
│   ├── profile/portrait.jpg
│   └── projects/<slug>/...
├── src/
│   ├── components/                # Navbar, Footer, AssetFrame, and Home section components
│   ├── content/projects/*.mdx     # Featured projects & full engineering case studies
│   ├── content.config.ts          # Zod schema for MDX projects collection
│   ├── data/site.ts               # Home page copy (Hero, Highlights, Earlier Work, Timeline, Skills, Contact)
│   ├── i18n/ui.ts                 # UI string dictionary (EN active; TR ready for V1.1)
│   ├── layouts/BaseLayout.astro   # HTML shell, SEO/OpenGraph metadata, landmarks
│   ├── pages/                     # Routes: / (index.astro), /projects/[slug].astro, 404.astro
│   └── styles/global.css          # CSS custom property color tokens & prose styles
├── scripts/
│   ├── sync-public.mjs            # Copies cv.pdf & .mp4 demos from assets/ to public/ before dev/build
│   └── verify-build.mjs           # Post-build verification of routes, links, anchors & V1 scope rules
├── 01_requirements.md             # Approved Product Requirements Document (PRD)
├── portfolio_design_system.md     # Approved Design System & Accessibility Specification
├── design/wireframes.md           # Desktop & 360px Mobile Low-Fidelity Wireframes
└── content/                       # Approved Week 1–2 source copy & case study drafts
```

---

## 2. Engineering Workflow (SDLC, CI/CD & AI-Assisted Development)

As an Embedded Systems & IoT Engineer (not a dedicated frontend developer), I built this portfolio using a **spec-driven Software Development Life Cycle (SDLC)** paired with **Antigravity** as an AI coding agent — keeping strict engineering ownership over requirements, architecture, technical accuracy, and automated verification gates:

1. **Requirements & Scope Definition ([`01_requirements.md`](./01_requirements.md)):** Locked the target audience, information architecture, explicit scope exclusions, and measurable Definition of Done (Lighthouse ≥ 95, zero broken links, 100% CV alignment) before writing code.
2. **Design System & Low-Fidelity Wireframes ([`portfolio_design_system.md`](./portfolio_design_system.md), [`design/wireframes.md`](./design/wireframes.md)):** Defined accessible WCAG AA Light/Dark CSS custom property tokens, typography scale, and desktop/360px mobile layouts upfront.
3. **Asset Governance ([`assets/MANIFEST.md`](./assets/MANIFEST.md)):** Tracked every hardware photo, diagram, demo video, and CV export under a single source of truth with non-blocking development placeholders and a `--strict-launch` gate.
4. **Automated CI/CD & Post-Build Verification ([`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)):** Every push to `main` runs `sync-public.mjs`, builds the static Astro bundle, executes `scripts/verify-build.mjs` (validating routes, internal links, hash anchors, assets, and scope rules), and deploys automatically to GitHub Pages.
5. **Iterative Releases:** Shipped `V1` (English, Light Mode, Lighthouse `99–100 / 100 / 100 / 100`), followed by `V1.1` (default Dark Mode with zero-FOUC Light toggle, emerald visual refresh, and native-reviewed Turkish `/tr/` localization).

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

# (Week 4 Launch Gate) Fail verification if any missing-asset placeholder remains active:
node scripts/verify-build.mjs --strict-launch
```

---

## 4. Maintenance Guide

### A. Editing Home Page Text (Bio, Timeline, Skills, Earlier Work, Contact)
Open **`src/data/site.ts`** and edit the typed objects directly:
- `heroContent` — Headline, role subtitle, 3-sentence bio, and portrait path.
- `highlights` — The 4 cards in the Highlights Strip.
- `earlierWork` — The compact Earlier Work card (Color Sensor).
- `timelineEntries` — Experience & Education rows.
- `skillCategories` — The 3 Technical Skills cards.
- `siteMeta` — Email, LinkedIn, GitHub, and metadata description.

### B. Updating Your CV (`cv.pdf`)
1. Export your updated PDF to **`assets/cv/cv.pdf`** (overwriting the existing file).
2. Commit and push to `main`.
   *(Do **not** manually copy `cv.pdf` into `public/` — `scripts/sync-public.mjs` automatically syncs `assets/cv/cv.pdf` → `/cv.pdf` on every `dev` and `build` run.)*

### C. Replacing a Pending Hardware Photo (e.g., `fire-monitoring/hero.jpg`)
1. Drop the real camera photo at **`assets/projects/fire-monitoring/hero.jpg`**.
2. Run `npm run build` (or push to `main`).
   *`<AssetFrame />` automatically detects the file, optimizes it to responsive WebP via `astro:assets`, and replaces the dashed development placeholder — zero code edits needed.*

### D. Adding a New Featured Project & Case Study
Adding a new project requires **no component or routing code changes**:

1. **Add assets:** Create `assets/projects/<new-slug>/` with `hero.jpg` (and optional diagrams or `demo.mp4`). If adding a `demo.mp4`, register it in `scripts/sync-public.mjs`.
2. **Create MDX file:** Add **`src/content/projects/<new-slug>.mdx`** using the frontmatter schema in `src/content.config.ts`:
   ```mdx
   ---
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

   import AssetFrame from '../../components/AssetFrame.astro';

   ## 1. Problem & Scope
   ...
   ```
3. Run `npm run build && npm run verify` to confirm `/projects/<new-slug>` builds cleanly with zero broken links.

---

## 5. GitHub Pages Deployment Setup

1. Push this repository to **`Abdelaziz-hassan-Dev/abdelaziz-hassan-dev.github.io`** (`main` branch).
2. On GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Every push to `main` triggers `.github/workflows/deploy.yml` and publishes to `https://abdelaziz-hassan-dev.github.io`.
