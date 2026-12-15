# Portfolio — Product Requirements Document (PRD)

> **Owner:** Abdelaziz Hassan
> **Status:** Launched V1 (2026-12-08) — https://abdelazizhassan.dev (from requirements interview, 2026-12-07)
> **Version scope:** V1 (launch) + V1.1 (deferred items)
> **Related:** [`design-system.md`](./design-system.md) (revised & approved 2026-12-08), [`wireframes.md`](./wireframes.md), [`archive/home-copy.md`](./archive/home-copy.md), `notes/cv-copy.md` (local-only)

---

## 1. Goal

Land a **full-time Embedded Systems / IoT role in Turkey** as a 2026 Computer Engineering graduate.

**Success criterion (manual):** replies and interview invitations from the companies the link is sent to.
**Ten-second test:** a visitor knows the role (Embedded/IoT firmware), the strongest project, and how to make contact within 10 seconds.

## 2. Target Audience

| Attribute | Decision |
| :--- | :--- |
| Market | Turkey |
| Company size | **Small (5–10) and medium (11–50)** companies |
| Excluded | Large or defense companies (Baykar, ASELSAN, TUSAŞ, etc.) |
| Primary reader | **Founder / CTO / senior engineer**, a technical reader who decides directly (no HR keyword filter) |
| What they value | End-to-end ownership (hardware → firmware → cloud), shipping working products, honesty about scope |

## 3. Candidate Positioning

* **Title:** Embedded Systems & IoT Engineer
* **Career stage:** New graduate (B.Sc. Computer Engineering, Altınbaş University, Istanbul, 2022–2026)
* **Differentiators:**
  * Turkish degree, located in Turkey
  * Languages: Arabic (native), English (advanced), Turkish (B2 certified, currently ~B1)
  * End-to-end IoT project with FreeRTOS + OTA
  * Real-time control firmware on bare-metal STM32
  * Team leadership (Teknofest)
* **Tone:** Confident, evidence-based, no inflated titles or buzzwords. Projects come before credentials.

## 4. Scope

### In V1
* English only, with an **i18n-ready** code structure
* Light mode only, with color **tokens** ready for dark mode
* Home page + 2 case study pages
* Downloadable CV (PDF) that matches the site exactly
* Deployment on GitHub Pages with CI/CD (GitHub Actions)

### Deferred to V1.1+
* ~~Turkish version (after review by a native speaker; unreviewed Turkish is never published)~~ *(Shipped 2026-12-09 after native-speaker review: `/tr/`, `/tr/projects/fire-monitoring/`, `/tr/projects/ball-balancing/`, and `TR / EN` switcher)*
* ~~Dark mode toggle~~ *(Shipped 2026-12-09: Dark Mode default for all visitors, zero-FOUC inline init, and persistent Dark/Light toggle in Navbar)*
* Custom domain (e.g., `abdelazizhassan.dev`)
* Physical camera photo of the assembled Fire/Gas/Temp ESP32 hardware (`assets/projects/fire-monitoring/hero.jpg`; V1 uses `architecture.png` per owner decision on 2026-12-08)
* Relay or actuation upgrade to the heater module (would allow renaming it a "Safety" system)

### Explicitly Out
* Arabic version / RTL
* Analytics
* Contact form
* Phone number on the site
* "Open to work" / availability status badge in the Hero (decided 2026-12-08: readers are people already contacted directly, so the badge adds nothing and can read as over-eager)
* Blog
* Separate `/projects` index page
* Generic online courses (Excel, Well-Being, etc.)
* `Certifications` section (decided 2026-12-08: no current certificate is relevant to Embedded/IoT; inventory kept locally in `notes/certifications-inventory.md` for future updates)
* GPA (kept in the CV only)

## 5. Information Architecture

```text
/                               Home (single scrolling page)
/projects/fire-monitoring       Case study: IoT Fire, Gas & Temperature Monitoring
/projects/ball-balancing        Case study: Ball Balancing Robot firmware
/cv.pdf                         Downloadable CV
```

### Home Page Section Order
1. **Hero:** name, title, short bio, CTAs (`View Projects`, `Download CV`), professional portrait
2. **Highlights strip (3):**
   * Education: B.Sc. Computer Engineering — Altınbaş University
   * Core Focus: Real-Time Firmware — STM32, ESP32 & FreeRTOS
   * Leadership: Team & Software Lead — Teknofest UAV (6 members)
   * _(Updated 2026-12-09: removed `Recognition` card from the Highlights strip; Academic Excellence is showcased with its ceremony photo in Experience & Education.)_
3. **Projects:** 2 featured cards (link to case studies) + "Earlier Work" (Color Sensor, links to GitHub)
4. **Experience & Education timeline**
5. **Skills:** compact categorized summary
6. **Contact:** Email (`mailto:` + Copy button), LinkedIn, GitHub, Download CV

## 6. Content Inventory

### 6.1 Projects

| # | Project | Placement | Role | Key facts |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **IoT Fire, Gas & Temperature Monitoring Module** (graduation project) | Flagship, case study | Sole developer | ESP32, FreeRTOS tasks + queues, DHT22 + IR flame + MQ-2 gas/smoke sensors, OTA updates, Firebase RTDB, Telegram alerts, Google Sheets logging, live web dashboard (synced via Firebase), demo video. **Monitors and alerts only; no power cut-off.** _(Updated 2026-12-08: added MQ-2 gas/smoke monitoring; clarified that the web dashboard is synced via Firebase rather than served from the MCU.)_ |
| 2 | **Ball Balancing Robot** | Featured, case study | **Firmware engineer** (team project) | STM32F103 (Blue Pill), C/HAL, PID & 3-RPS inverse kinematics (C implementation), 3× servo PWM (`TIM2`, `50 Hz`), USB CDC input of ball coordinates, `500 ms` ball-loss failsafe. Placed **2nd overall** in the Nwat-Alnahda capstone competition. _(Updated 2026-12-08: documented full 5-member team split — STM32 C/HAL firmware by Abdelaziz; MATLAB control/kinematics modeling by 2 teammates; OpenCV vision and mechanical assembly by 2 teammates.)_ |
| 3 | **Real-Time Color Recognition** | Earlier Work card | Sole developer | Arduino Uno, TCS3200, calibration mode, I2C LCD, RGB LED. Beginner project, shown as part of the growth story. |
| — | **Teknofest Rotary-Wing UAV** | **Featured card** at top of Experience & Education section (not a hardware project) | **Team Leader & Software Lead** | ~4 months (`02/2026 – 05/2026`); submitted Preliminary Design Report (PDR) — eliminated before flight finals, but scored **8/10** on Software and near-full marks on 3–4 month project timetable, equipment plan, and team org structure; contributed to algorithm selection, hardware–software compatibility trade-offs, and PX4 / Gazebo / QGroundControl SITL validation (`assets/experience/teknofest-sitl.jpg`). _(Updated 2026-12-09: tightened to 3 scannable bullets with leadership first.)_ |

Repos:
* https://github.com/Abdelaziz-hassan-Dev/IoT_Fire_Gas_Temperature_Monitor _(target rename from `Electric_Heaters_Seafty_device`)_
* https://github.com/Abdelaziz-hassan-Dev/Ball_Balancing_Robot
* https://github.com/Abdelaziz-hassan-Dev/Color_Sensor_Project

### 6.2 Timeline

| Period | Entry |
| :--- | :--- |
| 02/2026 – 05/2026 | **Team Leader & Software Lead** *(Featured Experience Card)*, Teknofest Rotary-Wing UAV: led a 6-member multidisciplinary team through the PDR phase (**8/10** Software; near-full marks on 3–4 month timetable, equipment plan, and team structure); contributed to algorithm selection, hardware–software trade-offs, and PX4 / Gazebo / QGroundControl SITL validation |
| 08/2025 – 10/2025 | **Embedded Systems Trainee**, Nwat-Alnahda: STM32 interrupts, timers, PWM, UART, USB CDC |
| 08/2025 | **Academic Excellence Recognition**, İlim Talebesi Vakfı |
| 2022 – 2026 | **B.Sc. Computer Engineering**, Altınbaş University, Istanbul |
| 06/2023 – 09/2023 | **Freelance Data Analyst**, Upwork: delivered client dashboards and forecasting models in Excel; links to verified Upwork profile (`https://www.upwork.com/freelancers/~0107ac785ac0292b5d`) |

### 6.3 Skills (compact)
* **Embedded:** C, C++, FreeRTOS, STM32 (HAL), ESP32, UART, I2C, PWM, USB CDC, OTA
* **IoT & Cloud:** Firebase RTDB, Telegram Bot API, Google Sheets / Apps Script, web dashboards
* **Tools & Workflow:** Git / GitHub, GitHub Actions (CI/CD), PlatformIO, STM32CubeIDE, VS Code, Linux, AI Coding Agents
* _(Updated 2026-12-08: removed the `Robotics & Autonomy` category from V1 Skills to match the CV and keep listed skills strictly within core Embedded/IoT interview readiness; PID and inverse kinematics remain documented on the Ball Balancing project.)_

### 6.4 Contact
* Email: abdelaziz.hassan.dev@gmail.com
* LinkedIn: https://www.linkedin.com/in/abdelaziz-hassan-dev/
* GitHub: https://github.com/Abdelaziz-hassan-Dev

## 7. Technical Decisions

| Area | Decision | Rationale |
| :--- | :--- | :--- |
| Framework | **Astro** | Static, zero JS by default, built-in i18n for V1.1, easy for a non-web developer to maintain |
| Styling | **Tailwind CSS** | Matches the design system tokens |
| Content | **MDX + Content Collections** | Each case study and project is a Markdown file; adding a project requires no code changes |
| Icons | Lucide | Per the design system |
| Hosting | **GitHub Pages**, repo `abdelaziz-hassan-dev.github.io` | Free, served at the root path |
| CI/CD | **GitHub Actions** | Build and deploy on every push |
| Domain | Custom domain `abdelazizhassan.dev` (via Cloudflare DNS) | Upgraded from `*.github.io` with zero rebuild impact |
| Analytics | None | Out of scope for V1 |

## 8. Assets Policy

* The exact asset folder structure was defined and approved in the **Content phase** (phase 2); see [`assets-manifest.md`](./assets-manifest.md) for the finalized directory tree, expected filenames, and status (`✅` / `⏳`).
* Missing assets render as **design-consistent placeholders** during development and never break the build.

| Asset | Required before launch? |
| :--- | :--- |
| Professional portrait | **Yes** |
| ≥1 real photo per featured project | **Yes** |
| Ball balancing demo video | Strongly recommended |
| Heater: architecture diagram, dashboard, wiring, demo video | Already exist in repo |
| Teknofest SITL screenshots / team photo | Optional |

## 9. Required Changes to Other Artifacts

### Design system (`docs/design-system.md`)
* Remove `AR` / RTL / Arabic fonts and the language toggle from V1.
* Replace `EN / AR` with i18n-ready `EN` (TR in V1.1).
* Reorder home sections per §5.
* Replace the `/projects` page with 2 case study page templates and an "Earlier Work" card.
* Replace placeholder highlights, skills, and projects with real content (§6).
* Lock the stack to Astro + Tailwind + MDX; hosting on GitHub Pages.
* Mark dark mode as V1.1.

### CV (must match the site 100%)
* Ball Balancing: remove the implication of computer vision work; state firmware ownership.
* Heater: "safety system" → "monitoring & alert system"; remove `Present`.
* Teknofest: fix dates (no `Present`); move from Projects to Experience only.
* Education: `2022 – 2026`.
* Remove unrelated courses (`Microsoft 365`, `Learning How to Learn`, `Science of Well-Being`). _(Exception logged 2026-12-08: `Excel Skills for Business Specialization` is kept temporarily in the CV only — with its Coursera verification link — to corroborate the 2023 Upwork freelance entry, and will be replaced once the second Embedded/IoT certificate in progress is completed.)_
* Make LinkedIn and GitHub working hyperlinks; add the portfolio URL.

### GitHub repos (visitors land here directly)
* Rename `Electric_Heaters_Seafty_device` (typo); GitHub redirects old links.
* Fix the broken Markdown in the Ball Balancing README; add photos and video when available; state the team and role split.
* Align repo titles and descriptions with site naming.

## 10. Plan (4-Week Timeline)

| Week | Phase | Deliverables |
| :--- | :--- | :--- |
| **1** | **Foundation & home content** | Updated `docs/design-system.md`, low-fidelity wireframes (home + case study), updated CV, repo cleanup (§9), home page copy, `docs/assets-manifest.md` |
| **2** | **Case studies** (largest phase) | 2 full case studies: problem, architecture, engineering decisions, challenges, results, role. The author writes; AI assists with interview questions and editing. |
| **3** | **Build & staging deploy** | Astro project, components, MDX content, GitHub Actions pipeline, staging deploy, maintenance README |
| **4** | **Test, assets & launch** | Real photos/video in place, Lighthouse ≥ 95, accessibility (keyboard + contrast), mobile, broken-link check, CV/site consistency check, final review, publish, link added to CV and LinkedIn |

> Content (weeks 1–2) is the critical path; build starts only after the content for each page is approved.

## 11. Definition of Done (V1)

- [x] All content in §6 is published and matches the CV exactly *(verified 2026-12-08 against live `/cv.pdf`)*
- [x] Both case studies cover: problem, architecture, key engineering decisions, challenges, results, and role
- [x] Portrait and ≥1 real visual per featured project are in place (no placeholders on featured content — `--strict-launch` verified; `fire-monitoring/hero.jpg` camera photo deferred to V1.1 with `architecture.png` active in V1)
- [x] Lighthouse Performance / Accessibility / Best Practices / SEO ≥ 95 *(Mobile scores verified 2026-12-08 for V1: `/` = `100 / 100 / 100 / 100`, `/projects/fire-monitoring/` = `99 / 100 / 100 / 100`, `/projects/ball-balancing/` = `100 / 100 / 100 / 100`; full V1.1 production audit across all 6 EN+TR routes recorded in [`benchmarks.md`](./benchmarks.md))*
- [x] Works on mobile (≥ 360px) and desktop *(responsive layouts, 44px touch targets, and mobile menu verified)*
- [x] No broken links; all repos are cleaned up per §9 *(all internal routes, anchors, external GitHub repos, YouTube demo, and CV hyperlinks verified HTTP 200)*
- [x] Auto-deploys from `main` via GitHub Actions *(verified live on `.github/workflows/deploy.yml`)*
- [x] README explains how to add a project or edit content *(see [`README.md`](../README.md))*

## 12. Open Items

- [x] Exact Teknofest dates: Feb 2026 – May 2026
- [x] LinkedIn URL
- [x] Portrait photo (`assets/profile/portrait.jpg`, reviewed & accepted 2026-12-08)
- [x] Ball balancing photos / video (`hero.jpg` & `demo.mp4` accepted; teammate consent confirmed 2026-12-08 for `with-project.jpeg` & `certificate.jpeg`)
- [x] Real camera photo of physical Fire/Gas/Temp ESP32 hardware (`assets/projects/fire-monitoring/hero.jpg`) — *Deferred to V1.1 on 2026-12-08; `architecture.png` approved as V1 hero & card visual.*
- [x] Manual GitHub UI settings & CV update (`IoT_Fire_Gas_Temperature_Monitor` renamed & configured; `assets/cv/cv.pdf` verified & accepted 2026-12-08; at Week 4 launch re-export `cv.pdf` with live portfolio URL + `"control modeling,"` wording in Ball Balancing bullet)

