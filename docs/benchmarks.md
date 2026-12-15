# Engineering Benchmarks & Quality Audit (`V1.1`)

> **Audit Date:** 2026-12-15 (12:41–12:44 UTC)
> **Audited Target:** Live Production (`https://abdelazizhassan.dev` — GitHub Pages + Cloudflare DNS)
> **Release Scope:** `V1.1` (Dark Mode default with zero-FOUC Light toggle, Emerald contrast theme, Experience photo cards, and `EN` + `TR` i18n routing)
> **Governing Standards:** **Google Lighthouse `13.8.0`** / **Core Web Vitals** · **W3C WCAG 2.1 Level AA (`SC 1.4.3` & `SC 1.4.11`)**
> **Verification Tooling:** [`scripts/verify-build.mjs`](../scripts/verify-build.mjs) (`--strict-launch`) + [`scripts/audit-metrics.mjs`](../scripts/audit-metrics.mjs)
> **Release Gate:** Lighthouse `>= 95` across all 4 categories on every route, WCAG 2.1 AA contrast compliance, `0` broken links, and `0` missing-asset placeholders.

---

## Standards Compliance & Independent Verification

All benchmarks in this report are measured against **recognized industry standards** — **Google Lighthouse `13.8.0` / W3C Core Web Vitals** (standard simulated Mobile Moto G4 + 4G throttling & Desktop presets) and **W3C WCAG 2.1 Level AA** (`SC 1.4.3` & `SC 1.4.11`). Any visitor can independently verify every metric using **any of the three methods below**:

1. **Method 1 — Live Third-Party Audit (Google PageSpeed Insights):** Click any route link in [§1.3](#13-verify-any-route-live-on-google-pagespeed-insights) to trigger a fresh, independent Lighthouse audit directly on Google's neutral servers against `https://abdelazizhassan.dev`.
2. **Method 2 — Public GitHub Actions CI Logs:** Every push to `main` runs [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml), publicly executing both `scripts/verify-build.mjs --strict-launch` and `scripts/audit-metrics.mjs` in GitHub's cloud runner — inspect any run at [GitHub Actions (`Deploy Portfolio to GitHub Pages`)](https://github.com/Abdelaziz-hassan-Dev/abdelaziz-hassan-dev.github.io/actions/workflows/deploy.yml).
3. **Method 3 — 1-Command Deterministic Local Reproduction:** Clone the repository and run:
   ```bash
   npm ci && npm run build && node scripts/verify-build.mjs --strict-launch && npm run audit:metrics
   ```
   This deterministically recomputes every `dist/` payload size and all `28` W3C WCAG 2.1 AA contrast ratios directly from [`src/styles/global.css`](../src/styles/global.css).

---

## 1. Lighthouse & Core Web Vitals (Live Production `V1.1`)

All `6` live routes (`3` English + `3` Turkish) were audited against production on **2026-12-15 (12:41–12:44 UTC)** using **Lighthouse `13.8.0`** (`Chromium/Edge` headless) under standard **Mobile** (simulated Moto G4 + 4G throttling) and **Desktop** presets.

### 1.1 Mobile Results

| Route | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` (EN Home) | **100** | **100** | **100** | **100** | `1.1 s` | `1.2 s` | `70 ms` | `0` | `1.6 s` |
| `/projects/fire-monitoring/` | **100** | **100** | **100** | **100** | `1.1 s` | `1.5 s` | `80 ms` | `0` | `1.5 s` |
| `/projects/ball-balancing/` | **100** | **100** | **100** | **100** | `1.0 s` | `1.8 s` | `10 ms` | `0` | `1.3 s` |
| `/tr/` (TR Home) | **100** | **100** | **100** | **100** | `1.1 s` | `1.4 s` | `20 ms` | `0` | `1.2 s` |
| `/tr/projects/fire-monitoring/` | **98** | **100** | **100** | **100** | `1.0 s` | `2.3 s` | `70 ms` | `0` | `1.6 s` |
| `/tr/projects/ball-balancing/` | **100** | **100** | **100** | **100** | `1.0 s` | `1.5 s` | `30 ms` | `0` | `1.3 s` |

### 1.2 Desktop Results

| Route | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` (EN Home) | **100** | **100** | **100** | **100** | `0.3 s` | `0.4 s` | `0 ms` | `0.006` | `0.5 s` |
| `/projects/fire-monitoring/` | **100** | **100** | **100** | **100** | `0.3 s` | `0.4 s` | `0 ms` | `0.033` | `0.5 s` |
| `/projects/ball-balancing/` | **100** | **100** | **100** | **100** | `0.3 s` | `0.4 s` | `0 ms` | `0.004` | `0.4 s` |
| `/tr/` (TR Home) | **100** | **100** | **100** | **100** | `0.3 s` | `0.4 s` | `0 ms` | `0.003` | `0.4 s` |
| `/tr/projects/fire-monitoring/` | **100** | **100** | **100** | **100** | `0.3 s` | `0.5 s` | `0 ms` | `0.014` | `0.5 s` |
| `/tr/projects/ball-balancing/` | **100** | **100** | **100** | **100** | `0.3 s` | `0.5 s` | `0 ms` | `0.003` | `0.4 s` |

### 1.3 Verify Any Route Live on Google PageSpeed Insights

| Route | Live URL | Independent 3rd-Party Audit |
| :--- | :--- | :--- |
| EN Home | `https://abdelazizhassan.dev/` | [Run PageSpeed Insights ↗](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fabdelazizhassan.dev%2F) |
| EN Fire Monitoring | `https://abdelazizhassan.dev/projects/fire-monitoring/` | [Run PageSpeed Insights ↗](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fabdelazizhassan.dev%2Fprojects%2Ffire-monitoring%2F) |
| EN Ball Balancing | `https://abdelazizhassan.dev/projects/ball-balancing/` | [Run PageSpeed Insights ↗](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fabdelazizhassan.dev%2Fprojects%2Fball-balancing%2F) |
| TR Home | `https://abdelazizhassan.dev/tr/` | [Run PageSpeed Insights ↗](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fabdelazizhassan.dev%2Ftr%2F) |
| TR Fire Monitoring | `https://abdelazizhassan.dev/tr/projects/fire-monitoring/` | [Run PageSpeed Insights ↗](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fabdelazizhassan.dev%2Ftr%2Fprojects%2Ffire-monitoring%2F) |
| TR Ball Balancing | `https://abdelazizhassan.dev/tr/projects/ball-balancing/` | [Run PageSpeed Insights ↗](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fabdelazizhassan.dev%2Ftr%2Fprojects%2Fball-balancing%2F) |

### 1.4 `V1` Baseline (`2026-12-08`) vs `V1.1` (`2026-12-15`)

| Milestone | Scope | Mobile Scores Range | Desktop Scores Range | Gate (`>= 95`) |
| :--- | :--- | :--- | :--- | :---: |
| **`V1` Launch** (`2026-12-08`) | `3` EN routes, Light Mode only | `99–100 / 100 / 100 / 100` | — | **PASS** |
| **`V1.1` Production** (`2026-12-15`) | `6` EN+TR routes, Dark Mode default + Light toggle, Experience photo cards, custom domain | `98–100 / 100 / 100 / 100` | `100 / 100 / 100 / 100` | **PASS** |

---

## 2. Build Output & Payload Budget (`dist/`)

Measured deterministically from `dist/` and enforced in CI by [`scripts/audit-metrics.mjs`](../scripts/audit-metrics.mjs):

| Asset Category | Count | Raw Size | Gzipped Size | Engineering Notes |
| :--- | :---: | :---: | :---: | :--- |
| **External JavaScript (`.js`)** | **`0`** | **`0 B`** | **`0 B`** | Zero client framework/runtime bundles shipped (enforced in CI) |
| **Stylesheets (`.css`)** | `1` | `28.79 KB` | `8.62 KB` | Single purged Tailwind + custom token stylesheet (`<= 20 KB` gzip budget) |
| **HTML Pages (`.html`)** | `7` | `273.54 KB` | `71.83 KB` | `6` active routes + `404.html` (`noindex`); includes static `application/ld+json` metadata (`0 B` executable JS) |
| **Self-Hosted Fonts (`.woff2`)** | `12` | `295.63 KB` | — | Local `Inter` + `JetBrains Mono` (`latin` + `latin-ext`); `0` external font CDN requests |
| **Optimized Images (`.webp`)** | `48` | `2,434.89 KB` | — | Responsive `srcset` widths `[480, 768, 1024, 1440]` generated at build via `astro:assets` |
| **Demo Videos (`.mp4`)** | `2` | `7,276.02 KB` | — | Rendered with `preload="none"` so `0 B` of video loads until user plays (enforced in CI) |
| **Static Root / Metadata** | `5` | `100.26 KB` | — | `cv.pdf` (`97.87 KB`), `sitemap-index.xml`, `sitemap-0.xml`, `favicon.svg`, `robots.txt` |

### Per-Page HTML & Minimal Inline Script Footprint

Every page uses zero external JS files and relies only on small inline scripts for zero-FOUC theme initialization, navbar interactions, and clipboard copy:

| Built Output File | HTML Raw | HTML Gzip | Inline `<script>` Tags | Inline Script Bytes (Raw) | Demo `<video>` Preload |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `index.html` | `49.39 KB` | `9.82 KB` | `3` | `6,478 B` | — |
| `tr/index.html` | `50.32 KB` | `10.34 KB` | `3` | `6,478 B` | — |
| `projects/fire-monitoring/index.html` | `38.56 KB` | `11.73 KB` | `2` | `4,943 B` | `preload="none"` |
| `tr/projects/fire-monitoring/index.html` | `40.45 KB` | `12.43 KB` | `2` | `4,943 B` | `preload="none"` |
| `projects/ball-balancing/index.html` | `38.92 KB` | `11.38 KB` | `2` | `4,943 B` | `preload="none"` |
| `tr/projects/ball-balancing/index.html` | `40.56 KB` | `12.04 KB` | `2` | `4,943 B` | `preload="none"` |
| `404.html` | `15.34 KB` | `4.08 KB` | `2` | `4,943 B` | — |

---

## 3. W3C WCAG 2.1 AA Color Contrast Verification

Contrast ratios computed directly from the CSS custom properties in [`src/styles/global.css`](../src/styles/global.css) using the **W3C WCAG 2.1 relative luminance formula** (`(L1 + 0.05) / (L2 + 0.05)` with translucent card tokens alpha-composited over `--bg-primary`) and verified on every CI push by [`scripts/audit-metrics.mjs`](../scripts/audit-metrics.mjs). Minimum thresholds: **`>= 4.5:1`** for normal text (**SC 1.4.3**) and **`>= 3.0:1`** for UI components/focus rings (**SC 1.4.11**).

### 3.1 Dark Mode (Default — `[data-theme='dark']`)

| Foreground Token (`Hex`) | Background Token (`Value`) | Measured Ratio | Requirement | Status |
| :--- | :--- | :---: | :---: | :---: |
| `--text-primary` (`#FAFAFA`) | `--bg-primary` (`#09090B`) | **`19.06:1`** | `>= 4.5:1` | **PASS** |
| `--text-primary` (`#FAFAFA`) | `--bg-card` (`rgb(18 18 22 / 0.86)`) | **`18.06:1`** | `>= 4.5:1` | **PASS** |
| `--text-primary` (`#FAFAFA`) | `--bg-surface` (`#18181B`) | **`16.97:1`** | `>= 4.5:1` | **PASS** |
| `--text-secondary` (`#D4D4D8`) | `--bg-primary` (`#09090B`) | **`13.46:1`** | `>= 4.5:1` | **PASS** |
| `--text-secondary` (`#D4D4D8`) | `--bg-card` (`rgb(18 18 22 / 0.86)`) | **`12.75:1`** | `>= 4.5:1` | **PASS** |
| `--text-secondary` (`#D4D4D8`) | `--bg-surface` (`#18181B`) | **`11.99:1`** | `>= 4.5:1` | **PASS** |
| `--text-muted` (`#A1A1AA`) | `--bg-primary` (`#09090B`) | **`7.76:1`** | `>= 4.5:1` | **PASS** |
| `--text-muted` (`#A1A1AA`) | `--bg-card` (`rgb(18 18 22 / 0.86)`) | **`7.35:1`** | `>= 4.5:1` | **PASS** |
| `--text-muted` (`#A1A1AA`) | `--bg-surface` (`#18181B`) | **`6.91:1`** | `>= 4.5:1` | **PASS** |
| `--accent-text` (`#34D399`) | `--bg-primary` (`#09090B`) | **`10.35:1`** | `>= 4.5:1` | **PASS** |
| `--accent-text` (`#34D399`) | `--bg-card` (`rgb(18 18 22 / 0.86)`) | **`9.80:1`** | `>= 4.5:1` | **PASS** |
| `--accent-text` (`#34D399`) | `--bg-surface` (`#18181B`) | **`9.22:1`** | `>= 4.5:1` | **PASS** |
| `--cta-primary-text` (`#FFFFFF`) | `--cta-primary-bg` (`#166434`) | **`7.23:1`** | `>= 4.5:1` | **PASS** |
| `--cta-primary-text` (`#FFFFFF`) | `--cta-primary-hover` (`#1B7A40`) | **`5.38:1`** | `>= 4.5:1` | **PASS** |

### 3.2 Light Mode (`:root`)

| Foreground Token (`Hex`) | Background Token (`Value`) | Measured Ratio | Requirement | Status |
| :--- | :--- | :---: | :---: | :---: |
| `--text-primary` (`#09090B`) | `--bg-primary` (`#FAFAFA`) | **`19.06:1`** | `>= 4.5:1` | **PASS** |
| `--text-primary` (`#09090B`) | `--bg-card` (`rgb(255 255 255 / 0.9)`) | **`19.90:1`** | `>= 4.5:1` | **PASS** |
| `--text-primary` (`#09090B`) | `--bg-surface` (`#F4F4F5`) | **`18.10:1`** | `>= 4.5:1` | **PASS** |
| `--text-secondary` (`#3F3F46`) | `--bg-primary` (`#FAFAFA`) | **`10.01:1`** | `>= 4.5:1` | **PASS** |
| `--text-secondary` (`#3F3F46`) | `--bg-card` (`rgb(255 255 255 / 0.9)`) | **`10.44:1`** | `>= 4.5:1` | **PASS** |
| `--text-secondary` (`#3F3F46`) | `--bg-surface` (`#F4F4F5`) | **`9.50:1`** | `>= 4.5:1` | **PASS** |
| `--text-muted` (`#52525B`) | `--bg-primary` (`#FAFAFA`) | **`7.41:1`** | `>= 4.5:1` | **PASS** |
| `--text-muted` (`#52525B`) | `--bg-card` (`rgb(255 255 255 / 0.9)`) | **`7.73:1`** | `>= 4.5:1` | **PASS** |
| `--text-muted` (`#52525B`) | `--bg-surface` (`#F4F4F5`) | **`7.03:1`** | `>= 4.5:1` | **PASS** |
| `--accent-text` (`#166434`) | `--bg-primary` (`#FAFAFA`) | **`6.92:1`** | `>= 4.5:1` | **PASS** |
| `--accent-text` (`#166434`) | `--bg-card` (`rgb(255 255 255 / 0.9)`) | **`7.23:1`** | `>= 4.5:1` | **PASS** |
| `--accent-text` (`#166434`) | `--bg-surface` (`#F4F4F5`) | **`6.57:1`** | `>= 4.5:1` | **PASS** |
| `--cta-primary-text` (`#FFFFFF`) | `--cta-primary-bg` (`#166434`) | **`7.23:1`** | `>= 4.5:1` | **PASS** |
| `--cta-primary-text` (`#FFFFFF`) | `--cta-primary-hover` (`#1B7A40`) | **`5.38:1`** | `>= 4.5:1` | **PASS** |

> `:focus-visible` uses `--accent-text` (`#34D399` dark / `#166434` light) with a `2px` outline (`>= 6.57:1` across all surfaces, well above the W3C WCAG 2.1 SC 1.4.11 `3.0:1` threshold).

---

## 4. Automated CI/CD Verification Gates

Every push to `main` runs [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml), which builds the static bundle and blocks deployment unless **both** automated verification scripts pass:

### 4.1 [`scripts/verify-build.mjs`](../scripts/verify-build.mjs) (`--strict-launch`)
1. **Required Output Completeness:** Verifies all `6` localized HTML routes (`/` + `/tr/`), `404.html`, `cv.pdf`, `favicon.svg`, `robots.txt`, and `sitemap-index.xml` exist in `dist/`.
2. **Scope & Privacy Rules ([`requirements.md`](./requirements.md) §4):** Rejects forbidden strings on public pages (personal phone number, GPA, or `"Open to work"` badge).
3. **Zero Missing-Asset Placeholders:** Fails the build if any `<AssetFrame />` renders a pending hardware/video placeholder (`--strict-launch`).
4. **Link & Anchor Integrity:** Crawls every `href` and `src` across all built HTML pages and validates every internal path, same-page `#anchor`, and cross-page `/path#anchor` target ID exists.

### 4.2 [`scripts/audit-metrics.mjs`](../scripts/audit-metrics.mjs) (`npm run audit:metrics`)
1. **Zero-JS & CSS Budget Gate:** Asserts `0` external `.js` bundles in `dist/`, CSS gzipped size `<= 20 KB`, and `preload="none"` on every embedded `<video>`.
2. **WCAG 2.1 AA Token Contrast Gate:** Parses `:root` and `[data-theme='dark']` directly from [`src/styles/global.css`](../src/styles/global.css) and asserts all `28` foreground/background pairs pass `>= 4.5:1` (and `:focus-visible` `>= 3.0:1`).

---

## 5. How to Reproduce

### 1-Command Build, Link Gate, Payload & WCAG Audit (Local)
```bash
npm ci
npm run build
node scripts/verify-build.mjs --strict-launch
npm run audit:metrics
```

### Live Lighthouse CLI Audit (Mobile & Desktop)
```bash
for path in "/" "/projects/fire-monitoring/" "/projects/ball-balancing/" "/tr/" "/tr/projects/fire-monitoring/" "/tr/projects/ball-balancing/"; do
  npx --yes lighthouse "https://abdelazizhassan.dev${path}" --output=json --quiet
  npx --yes lighthouse "https://abdelazizhassan.dev${path}" --preset=desktop --output=json --quiet
done
```
*(Or preview locally with `npm run preview` and target `http://localhost:4321`.)*
