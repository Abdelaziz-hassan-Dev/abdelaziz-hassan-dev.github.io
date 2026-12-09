# Portfolio Design System

> **Owner:** Abdelaziz Hassan
> **Status:** Revised & aligned with [`01_requirements.md`](./01_requirements.md) (§5, §6, §7, §8, §9) and [`content/home_copy.md`](./content/home_copy.md) — 2026-12-08
> **Wireframes:** [`design/wireframes.md`](./design/wireframes.md)
> **Reference Inspiration:** `ismail9k.com` (minimalist, editorial, terminal-inspired aesthetic)
> **Scope:** V1.1 (`EN` only, Light & Dark Mode active; `TR` deferred for V1.1+)

---

## 1. Visual Identity & Aesthetic Direction

* **Vibe:** Minimalist, crisp, and hardware/firmware-oriented. Prioritizes engineering clarity, system architecture, and real hardware evidence over decorative animations.
* **Brand Signature:** Monospace terminal-inspired wordmark with a trailing underscore (`abdelaziz_`), paired with a subtle PCB/LED-inspired emerald accent (`#10B981`) on the underscore.
* **Theme Mode:**
  * **V1.1 (active):** Dark Mode is the default theme (`<html data-theme="dark">`), with a persistent `Sun`/`Moon` navbar toggle (`localStorage`) allowing visitors to switch to Light Mode and back with zero FOUC.
* **Language Support:**
  * **V1:** English (`EN`) only, `LTR` only. No language switcher UI in V1, no Arabic (`AR`) fonts or `RTL` styles.
  * **V1.1 (deferred):** Turkish (`TR`) after native-speaker review, enabled via Astro's built-in i18n routing.

---

## 2. Color Palette & Tokens

### Light Mode (`:root`)

| CSS Token | Hex | Tailwind Equivalent | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#FAFAFA` | `zinc-50` | Main page background |
| `--bg-header` | `rgb(250 250 250 / 0.88)` | `bg-header` | Translucent sticky navbar backdrop |
| `--bg-card` | `rgb(255 255 255 / 0.9)` | `bg-card` | Project cards, skill cards, Quick Specs bar |
| `--bg-surface` | `#F4F4F5` | `zinc-100` | Tech pills, secondary buttons, missing-asset placeholders |
| `--bg-surface-hover` | `#E4E4E7` | `zinc-200` | Hover state for pills and secondary buttons |
| `--text-primary` | `#09090B` | `zinc-950` | Headings, primary copy, wordmark |
| `--text-secondary` | `#3F3F46` | `zinc-700` | Body prose, project summaries, timeline descriptions |
| `--text-muted` | `#52525B` | `zinc-600` | Dates, metadata labels, captions (WCAG AA ≥ 4.5:1 on `#FAFAFA` / `#FFFFFF`) |
| `--border-subtle` | `#E4E4E7` | `zinc-200` | `1px` hairline dividers and card borders |
| `--border-hover` | `rgb(22 100 52 / 0.35)` | `border-line-hover` | Subtle emerald hover border on cards & buttons |
| `--accent-primary` | `#10B981` | `emerald-500` | Decorative accents: wordmark cursor `_`, portrait ring, bullet dots |
| `--accent-text` | `#166434` | `text-accent-text` | Accessible green text (Hero subtitle, Highlights titles, links, focus rings, `≥ 6.7:1`) |
| `--cta-primary-bg` | `#166434` | `bg-cta` | Primary forest-green CTA button background (`7.1:1` with `#FFFFFF` text) |
| `--cta-primary-hover` | `#1B7A40` | `hover:bg-cta-hover` | Primary CTA hover background |
| `--cta-primary-text` | `#FFFFFF` | `text-cta-ink` | Primary CTA button foreground text |

> **Accessibility Rule (Lighthouse ≥ 95):** Never use `#10B981` (`emerald-500`) or `#71717A` (`zinc-500`) for small text on light backgrounds; use `--accent-text` (`#047857` light / `#34D399` dark) and `--text-muted` (`#52525B` light / `#A1A1AA` dark) so every text element passes WCAG AA contrast (`≥ 4.5:1`).

### Dark Mode (`[data-theme='dark']`, Default in V1.1)

| CSS Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#09090B` | Main obsidian background (with subtle blurred emerald ambient orbs at `opacity: 0.16`) |
| `--bg-header` | `rgb(9 9 11 / 0.80)` | Translucent sticky navbar & footer backdrop |
| `--bg-card` | `rgb(18 18 22 / 0.86)` | Elevated translucent cards floating over ambient glow |
| `--bg-surface` | `#18181B` | Pills & secondary buttons |
| `--bg-surface-hover` | `#242429` | Hover states |
| `--text-primary` | `#FAFAFA` | Headings & primary copy |
| `--text-secondary` | `#D4D4D8` | Body prose |
| `--text-muted` | `#A1A1AA` | Dates & metadata |
| `--border-subtle` | `#27272A` | Hairline borders |
| `--border-hover` | `rgb(52 211 153 / 0.42)` | Subtle emerald hover border on cards & buttons |
| `--accent-primary` | `#10B981` | Decorative accents (`_` cursor, portrait ring, bullet dots) |
| `--accent-text` | `#34D399` | Accessible emerald text (Hero subtitle, Highlights titles, hover links, focus rings, `≥ 9.5:1`) |
| `--cta-primary-bg` | `#166434` | Primary forest-green CTA background (`7.1:1` with `#FFFFFF` text) |
| `--cta-primary-hover` | `#1B7A40` | Primary CTA hover background |
| `--cta-primary-text` | `#FFFFFF` | Primary CTA foreground text |

---

## 3. Typography

* **Primary Sans (`EN`, and `TR` in V1.1):** `Inter` (with full Latin + Latin-Extended subset so Turkish characters `ğ, ü, ş, ı, İ, ö, ç` render natively in V1 and V1.1; e.g., *Altınbaş*, *İlim Talebesi Vakfı*).
* **Monospace (Wordmark, Hardware Specs, Protocols, Dates):** `JetBrains Mono`.
* *(Removed from V1: Arabic fonts `IBM Plex Sans Arabic` / `Cairo`.)*

### Type Scale

| Role | Size | Weight | Tracking / Line Height | Font |
| :--- | :--- | :--- | :--- | :--- |
| **Hero / Case Study H1** | `2.25rem–3rem` (`36px–48px`) | `700` | `-0.03em` / `1.15` | Sans |
| **Section H2** | `1.5rem–1.75rem` (`24px–28px`) | `600` | `-0.02em` / `1.25` | Sans |
| **Card / Subsection H3** | `1.125rem–1.25rem` (`18px–20px`) | `600` | `-0.01em` / `1.35` | Sans |
| **Body Copy** | `1rem–1.0625rem` (`16px–17px`) | `400` | `0` / `1.65` (max `65ch`) | Sans |
| **Meta / Tech Pills / Dates** | `0.75rem–0.875rem` (`12px–14px`) | `500` | `0` / `1.4` | Monospace |

---

## 4. Layout, Grid & Spacing

* **Page Container:** `max-w-5xl` (`1024px`) centered, `px-5` (`20px`) on mobile (`≥ 360px`), `px-8` (`32px`) on tablet/desktop.
* **Case Study Prose Measure:** `max-w-3xl` (`768px` / `~65ch`) for text paragraphs; diagrams and media blocks can span up to `max-w-4xl` (`896px`).
* **Vertical Section Rhythm:** `py-14` (`56px`) on mobile, `py-20` (`80px`) on desktop, separated by `1px solid var(--border-subtle)` where appropriate.
* **Border Radius:**
  * Project cards, portrait, diagrams, media frames: `rounded-2xl` (`16px`)
  * Buttons & Quick Specs bar: `rounded-lg` (`8px`)
  * Tech stack pills: `rounded-md` (`6px`)

---

## 5. Page & Component Architecture

> Full visual layouts for desktop and mobile are in [`design/wireframes.md`](./design/wireframes.md).
> Approved copy for every home component is in [`content/home_copy.md`](./content/home_copy.md).

### A. Sticky Navigation Bar
* **Height & Layout:** `h-16` (`64px`), `flex justify-between items-center`, subtle bottom border (`1px solid var(--border-subtle)`), translucent backdrop blur on scroll.
* **Left:** Animated terminal wordmark `abdelaziz_` in bold monospace (`_` cursor in `--accent-primary`), periodically deleting and retyping smoothly with zero layout shift (`inline-grid` reservation; respects `prefers-reduced-motion`), links to `/`.
* **Right (Desktop):** Anchor links `Projects` (`/#projects`), `Experience` (`/#experience`), `Skills` (`/#skills`), `Contact` (`/#contact`), hairline divider, and `Sun`/`Moon` Dark Mode toggle button (`36×36px`).
* **Right (Mobile `< 640px`):** `Sun`/`Moon` Dark Mode toggle button (`44×44px`) paired beside the compact menu button (`44×44px`) toggling a clean vertical dropdown.
* **Omissions:** No language switcher in V1/V1.1 (`TR` deferred until native-speaker review).

### B. Home Page (`/`) — Exact Section Order (`01_requirements.md` §5)

1. **Hero Section**
   * **Desktop:** 2-column grid (`60%` text left, `40%` portrait right). **Mobile:** Stacked (text first, portrait second so the 10-second test passes above the fold on 360px screens).
   * **No Status Badge:** `"Open to work"` badge is explicitly excluded (`01_requirements.md` §4).
   * **Text Column:**
     * `H1`: `"Hi, I'm Abdelaziz Hassan."`
     * Role subtitle: `"Embedded Systems & IoT Engineer."`
     * Bio paragraph (`max-w-xl`): Approved 3-sentence bio from `content/home_copy.md`.
     * CTA row: Primary solid dark button `View Projects` (`#projects`) + Secondary bordered surface button `Download CV` (`/cv.pdf`, with download icon).
   * **Portrait Column:** `assets/profile/portrait.jpg` (`4:5` or `1:1` aspect ratio, `rounded-2xl`, `1px` border).

2. **Highlights Strip**
   * **Grid:** 3 columns on tablet/desktop (`sm:grid-cols-3`), 1-column stack on mobile (`grid-cols-1`), `gap-4`.
   * **3 Items:**
     1. `Education` → `B.Sc. Computer Engineering` · `Altınbaş University`
     2. `Core Focus` → `Real-Time Firmware` · `STM32, ESP32 & FreeRTOS`
     3. `Leadership` → `Team & Software Lead` · `Teknofest UAV (6 members)`
   * _(Updated 2026-12-09: removed 4th `Recognition` banner; Academic Excellence is showcased with its ceremony photo in Experience & Education.)_

3. **Projects Section (`#projects`)**
   * **Header:** `H2` `"Selected Projects"` *(no `"All projects →"` link; `/projects` index page is excluded in V1)*.
   * **Featured Project Cards (2 vertical stacked editorial cards):**
     * Card 1 (Flagship): **IoT Fire, Gas & Temperature Monitoring Module** → `/projects/fire-monitoring`
     * Card 2 (Featured): **Ball Balancing Robot** → `/projects/ball-balancing`
     * **Card Layout:** 2-column horizontal split on desktop (`55%` content left, `45%` hardware photo right); stacked on mobile (photo top, content bottom).
     * **Card Anatomy:** Monospace meta line (`Category · [Role] · Dates`) → `H3` Title → Approved concise 2-sentence summary → Monospace tech pills → Action row (`Full Project Details →` subtle emerald-accent CTA button + `GitHub ↗` bordered secondary button).
   * **Earlier Work Subsection:**
     * Compact bordered card below the 2 featured cards under muted monospace label `Earlier Work`.
     * Single-column or compact split row (optional small thumbnail `assets/projects/color-sensor/hero.jpg` if reviewed/accepted, otherwise text-only compact card so it stays visually subordinate to the 2 flagship cards).
     * Content: `10/2024 – 01/2025` · **Real-Time Color Recognition** · Approved 1-sentence summary · Tech pills · `GitHub ↗` link only.

4. **Experience & Education (`#experience`)**
   * **Header:** `H2` `"Experience & Education"`.
   * **Featured Leadership & Systems Card (Top of Section):**
     * Bordered editorial card (`rounded-2xl`, `bg-card`, `1px` border) highlighting **Team Leader & Software Lead — Teknofest Rotary-Wing UAV Competition** (`02/2026 – 05/2026`).
     * Desktop: 12-column split (`7 cols` 3 concise bullets + 4 monospace pills on left; `5 cols` `assets/experience/teknofest-sitl.jpg` via `AssetFrame` with `aspect="natural"` and caption on right). Mobile: stacked.
   * **Visual Experience & Education Cards (Vertical Stack):**
     * Single-column vertical stack (`space-y-6`) matching the Teknofest card rhythm — Desktop: 12-column split (`7 cols` text left, `5 cols` `aspect="card"` `object-cover object-top` photo right); Mobile: stacked:
       1. `Embedded Systems Trainee — Nwat-Alnahda` (`assets/experience/nwat-alnahda.jpg`)
       2. `Academic Excellence Recognition — İlim Talebesi Vakfı` (`assets/experience/award.jpg`)
       3. `B.Sc. in Computer Engineering — Altınbaş University` (`assets/experience/graduation.jpg`, GPA omitted on site)
       4. `Freelance Data Analyst — Upwork` (`assets/experience/upwork.jpg` + `Upwork Profile ↗` link)

5. **Skills Section (`#skills`)**
   * **Header:** `H2` `"Technical Skills"`.
   * **Layout:** **3-column grid on desktop (`md:grid-cols-3`)**, 1-column stack on mobile, `gap-5`. *(Updated from 2×2 after removing `Robotics & Autonomy` per `01_requirements.md` §6.3.)*
   * **3 Cards:**
     1. **Embedded Systems:** `C`, `C++`, `FreeRTOS`, `STM32 (HAL)`, `ESP32`, `UART`, `I2C`, `PWM`, `USB CDC`, `OTA`
     2. **IoT & Cloud:** `Firebase RTDB`, `Telegram Bot API`, `Google Sheets / Apps Script`, `Web Dashboards`
     3. **Tools & Workflow:** `Git / GitHub`, `GitHub Actions (CI/CD)`, `PlatformIO`, `STM32CubeIDE`, `VS Code`, `Linux`, `AI Coding Agents`

6. **Contact Section (`#contact`)**
   * **Header:** `H2` `"Get in Touch"` + subtext `"Based in Istanbul — easiest to reach by email or LinkedIn."`
   * **Action Bar:** Wrapping row of interactive bordered pills/buttons with Lucide icons:
     * Email pill: `abdelaziz.hassan.846@gmail.com` (`mailto:` link) paired with an inline **`Copy` icon/button** (minimal vanilla JS island copying address to clipboard and showing `"Copied!"` in `--accent-text` for 2s).
     * `LinkedIn ↗`
     * `GitHub ↗`
     * `Download CV` (`/cv.pdf`)
   * **Omissions:** No contact form, no phone number.

### C. Case Study Page Template (`/projects/[slug]`)

Used by `/projects/fire-monitoring` and `/projects/ball-balancing`. Replaces the removed `/projects` index page.

1. **Breadcrumb / Back Link:** `← Back to Projects` (links to `/#projects`).
2. **Case Study Header:**
   * Monospace meta: e.g., `Graduation Project · 11/2025 – 06/2026` or `Team Project · Firmware · 09/2025 – 10/2025`
   * `H1`: Project Title
   * 1–2 sentence lead summary.
3. **Quick Specs Bar (4-Column Grid on Desktop, `2×2` on Mobile):**
   * Bordered surface box (`--bg-card`, `rounded-lg`, `1px` border) giving technical readers a 5-second overview:
     1. **My Role** (e.g., `Sole Developer (End-to-End)` or `Firmware Engineer (Team of 5)`)
     2. **Hardware / MCU** (e.g., `ESP32, DHT22, IR Flame, MQ-2` or `STM32F103 Blue Pill, 3× Servos`)
     3. **Core Stack** (e.g., `C/C++, FreeRTOS, OTA, Firebase` or `C, STM32 HAL, PID, USB CDC`)
     4. **Links** (`GitHub Repo ↗` + `Watch Demo ↓` anchor if video is on page)
4. **Hero Visual:** Real hardware photo (`hero.png` / `hero.jpg`) or demo video player (`rounded-2xl`, `1px` border, caption underneath).
5. **Structured Engineering Body (MDX, 5 Required Sections per `01_requirements.md` §11):**
   1. `Problem & Scope` — What real problem is solved, and honest system boundaries (e.g., monitoring & alerting without relay power cut-off).
   2. `System Architecture` — Block/wiring diagram (`architecture.png`, `wiring.png`) + data flow from sensor/input to output/cloud.
   3. `Key Engineering Decisions` — Concrete trade-offs (task partitioning & queues in FreeRTOS, inverse kinematics & PWM timing on STM32, protocol choices).
   4. `Challenges & Debugging` — Real hardware/firmware issues encountered and how they were isolated and fixed.
   5. `Results & Role` — Working demo video (`demo.mp4`), dashboard screenshots, and explicit team credit / ownership split (with consented team photos where applicable).
6. **Bottom Navigation Bar:** Bordered footer card linking to the **other Case Study** (`Next Case Study: ... →`) and `Get in Touch` (`/#contact`).

### D. Footer
* **Layout:** Single clean row on desktop (stacked centered/left on mobile) above bottom padding, `1px solid var(--border-subtle)` top border.
* **Left:** `abdelaziz_` · `© 2026 Abdelaziz Hassan · Istanbul, Turkey` *(no generic slogans)*.
* **Right:** Quick links (`GitHub ↗`, `LinkedIn ↗`, `Email`, `CV`).
* **Bottom Colophon:** Subtle monospace micro-line `Spec-driven build (Antigravity) · Automated CI/CD · Source ↗` linking to the repository documenting the PRD, Design System, Wireframes, and CI/CD pipeline.

---

## 6. Missing-Asset Placeholder Component (`01_requirements.md` §8)

* During development (before launch), if an optional or pending image/video file is missing, an `<AssetFrame />` component renders a design-consistent placeholder (`--bg-surface`, `1px dashed var(--border-subtle)`, `rounded-2xl`, centered Lucide hardware/video icon + monospace caption) instead of a broken image or build error.
* **Launch Gate (§11):** No placeholder is permitted on the portrait or featured projects at V1 launch.

---

## 7. Micro-Interactions & Accessibility

* **Transitions:** Subtle `150ms ease` color/border transitions on hover; zero heavy scroll-jacking or JS animation libraries (keeps bundle near 0 KB JS).
* **Link Affordances:** External links append `↗`; internal case study links append `→`; download links include a compact download icon.
* **Keyboard & Screen Readers:** Visible `2px` focus outline (`--accent-primary`), semantic landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), descriptive `alt` text on all hardware diagrams and photos, `prefers-reduced-motion` respected.

---

## 8. Locked Tech Stack (`01_requirements.md` §7)

| Layer | Locked Choice | Notes |
| :--- | :--- | :--- |
| **Framework** | **Astro** (Static SSG) | Zero JS by default; native i18n routing ready for V1.1 (`TR`) |
| **Content** | **MDX + Content Collections** | Type-checked frontmatter schema for projects & case studies |
| **Styling** | **Tailwind CSS** | Configured with CSS custom property tokens from §2 |
| **Icons** | **Lucide** (`@lucide/astro`) | Crisp `1.75px` stroke icons |
| **Hosting** | **GitHub Pages** | Repo `abdelaziz-hassan-dev.github.io` (root path `/`) |
| **CI/CD** | **GitHub Actions** | Automated build, link/asset check, and deploy on push to `main` |
