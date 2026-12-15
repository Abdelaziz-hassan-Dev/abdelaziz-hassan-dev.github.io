# Engineering Documentation (`docs/`)

> **Important:** Live website code, localized UI strings, and published copy live exclusively in [`src/`](../src/). Everything in `docs/` documents the engineering specifications, design tokens, asset governance, and historical copy/review records.

## Core Specifications

| Document | Purpose |
| :--- | :--- |
| [`requirements.md`](./requirements.md) | Product Requirements Document (PRD): target audience, positioning, scope exclusions, tech decisions, and Definition of Done. |
| [`design-system.md`](./design-system.md) | Visual identity, Light/Dark CSS custom property tokens, WCAG AA contrast rules, typography, and component anatomy. |
| [`wireframes.md`](./wireframes.md) | Low-fidelity desktop (`>= 1024px`) and mobile (`360px`) layouts for the Home page and Case Study pages. |
| [`assets-manifest.md`](./assets-manifest.md) | Media & CV inventory under [`assets/`](../assets/), status checklist, and launch readiness notes. |
| [`benchmarks.md`](./benchmarks.md) | Live `V1.1` Lighthouse (`13.8.0`) & Core Web Vitals audit (with PageSpeed Insights verification links), static payload budget, and W3C WCAG 2.1 AA contrast matrix enforced in CI. |

## Historical Archive (`docs/archive/`)

| Document | Purpose | Live Source of Truth |
| :--- | :--- | :--- |
| [`archive/home-copy.md`](./archive/home-copy.md) | Approved Week 1–2 Home page copy specification | [`src/data/site.ts`](../src/data/site.ts) |
| [`archive/tr-review.md`](./archive/tr-review.md) | Native-reviewed V1.1 Turkish (`TR`) localization review sheet | [`src/data/site.ts`](../src/data/site.ts), [`src/i18n/ui.ts`](../src/i18n/ui.ts) |
| [`archive/case-studies/fire-monitoring.md`](./archive/case-studies/fire-monitoring.md) | Week 2 draft for IoT Fire, Gas & Temperature Monitoring | [`src/content/projects/en/fire-monitoring.mdx`](../src/content/projects/en/fire-monitoring.mdx) & [`tr/`](../src/content/projects/tr/fire-monitoring.mdx) |
| [`archive/case-studies/ball-balancing.md`](./archive/case-studies/ball-balancing.md) | Week 2 draft for Ball Balancing Robot | [`src/content/projects/en/ball-balancing.mdx`](../src/content/projects/en/ball-balancing.mdx) & [`tr/`](../src/content/projects/tr/ball-balancing.mdx) |
