# Home Page Copy

> **Archive Notice:** Historical Week 1–2 copy specification. Live Home page copy is maintained in [`src/data/site.ts`](../../src/data/site.ts).
> **Reference:** [`requirements.md`](../requirements.md) §3 (Positioning), §5 (Home sections), §6 (Content)
> **Rules:** Author's own voice; no generic AI phrasing; honest about role and scope; passes the 10-second test.

---

## 1. Hero

### Headline — Status: ✅ Approved (2026-12-08)
> **Hi, I'm Abdelaziz Hassan.**
> Embedded Systems & IoT Engineer.

_Considered and rejected: name only (without "Hi, I'm")._

### CTAs — Status: ✅ Approved (from `docs/requirements.md` §5)
- Primary: `View Projects`
- Secondary: `Download CV`

### Status badge — Status: ❌ Excluded (2026-12-08)
No "Open to work" badge. See `docs/requirements.md` §4.

### Bio — Status: ✅ Approved (updated 2026-12-09)

> I like working where software meets hardware: writing code and watching it move something real. From solo prototypes to competition-tested team builds, I design real-time firmware and connected systems across STM32 and ESP32. Computer Engineering graduate (2026), based in Istanbul.

_Revision (2026-12-08): removed "looking to join a small team that ships real products" for the same reason the status badge was excluded._

#### Drafts considered

**Source (author's own words, 2026-12-08):** enjoys the overlap of hardware and software; writing code and seeing it move in the real world; building real projects that leave a mark; staying with a hard problem until a good solution comes out; working in teams with people who care about the field.

**Option A — Product-first**
> I write firmware where code meets hardware: a line of C that ends up moving a servo or sending an alert. My graduation project is an ESP32 fire and temperature monitor running FreeRTOS, with OTA updates and cloud alerts. I'm a 2026 Computer Engineering graduate based in Istanbul, looking for a full-time embedded or IoT role.

**Option B — Person-first (selected)**
> I like working where software meets hardware: writing code and watching it move something real. I built an ESP32 fire-monitoring module end to end on FreeRTOS, and wrote the real-time control firmware for a team-built ball-balancing robot on STM32. Computer Engineering graduate (2026), based in Istanbul, looking to join a small team that ships real products.

**Not used in the Bio (moved elsewhere):**
- "Staying with a problem until it's solved" → shown through the **Challenges** section of each case study, not claimed in the Bio.
- "Leaving a mark / impact" → avoided as a generic phrase; the projects themselves carry it.

---

## 2. Highlights Strip (3 items) — Status: ✅ Approved (updated 2026-12-09)

1. **Education:** B.Sc. Computer Engineering — Altınbaş University
2. **Core Focus:** Real-Time Firmware — STM32, ESP32 & FreeRTOS
3. **Leadership:** Team & Software Lead — Teknofest UAV (6 members)
_(Removed `Recognition` banner on 2026-12-09; showcased with ceremony photo in Experience & Education.)_

---

## 3. Projects (`Selected Projects`)

**Project dates (source: `assets/cv/cv.pdf`, 2026-12-08):**

| Project | Dates |
| :--- | :--- |
| IoT Fire, Gas & Temperature Monitoring Module | 11/2025 – 06/2026 |
| Ball Balancing Robot | 09/2025 – 10/2025 |
| Real-Time Color Recognition | 10/2024 – 01/2025 |

### 3.1 Fire, Gas & Temperature Monitoring card — Status: ✅ Approved (tightened 2026-12-09)

- **Meta:** `Graduation Project · 11/2025 – 06/2026`
- **Title:** IoT Fire, Gas & Temperature Monitoring Module
- **Summary:**
  > An ESP32 hazard monitor that detects fire, gas/smoke, and overheating and sends instant Telegram alerts. Uses dual-core FreeRTOS tasks, a live Firebase dashboard, and OTA updates.
- **Tech pills:** `ESP32` `FreeRTOS` `OTA` `Firebase` `Telegram Bot API`
- **Links:** `Full Project Details →` (emerald accent CTA button) `GitHub ↗`

### 3.2 Ball Balancing card — Status: ✅ Approved (tightened 2026-12-09)

- **Meta:** `Team Project · Firmware · 09/2025 – 10/2025`
- **Title:** Ball Balancing Robot
- **Summary:**
  > A three-servo platform that balances a ball at the center. I wrote the real-time STM32 control firmware (PID, inverse kinematics, PWM); teammates built modeling, vision, and mechanics.
- **Tech pills:** `STM32` `C / HAL` `PID` `Inverse Kinematics` `PWM` `USB CDC`
- **Links:** `Full Project Details →` (emerald accent CTA button) `GitHub ↗`

### 3.3 Earlier Work card (Color Sensor) — Status: ✅ Approved (2026-12-08)

- **Section label:** `Earlier Work`
- **Meta:** `10/2024 – 01/2025`
- **Title:** Real-Time Color Recognition
- **Summary:**
  > An early Arduino Uno project using a TCS3200 sensor with a calibration mode, displaying detected colors on an I2C LCD and reproducing them on an RGB LED.
- **Tech pills:** `Arduino Uno` `C++` `TCS3200` `I2C` `PWM`
- **Links:** `GitHub ↗`

---

## 4. Experience & Education Timeline — Status: ✅ Approved (2026-12-08, updated with Featured Teknofest Card)

- **Section heading:** `Experience & Education`

### 4.1 Featured Experience Card — Teknofest Rotary-Wing UAV Competition
- **Meta:** `Preliminary Design & Simulation · Team of 6 · 02/2026 – 05/2026`
- **Role & Organization:** `Team Leader & Software Lead — Teknofest Rotary-Wing UAV Competition`
- **Structured Contributions (3 concise bullets, Leadership first):**
  - **Team Leadership:** Led a 6-member team from diverse backgrounds through the Preliminary Design Report (PDR) phase on strict deadlines.
  - **Software & Simulation (8/10 PDR):** Led the software sub-team on algorithm selection, hardware–software trade-offs, and PX4 / Gazebo / QGroundControl SITL validation.
  - **Project Planning (Near-Full Marks):** Built the 3–4 month roadmap, equipment plan, and team diagram — a habit I now apply across all projects.
- **Pills:** `Team & Software Lead` `PDR: 8/10 Software` `PX4 / Gazebo SITL` `Project Planning`
- **Visual:** `assets/experience/teknofest-sitl.jpg` — Caption: `PX4 SITL, Gazebo Sim (x500_0) & QGroundControl mission validation`

### 4.2 Visual Experience & Education Cards (Vertical Stack — Text Left, Photo Right)

1. **`08/2025 – 10/2025` · Embedded Systems Trainee — Nwat-Alnahda**
   > Completed intensive STM32 firmware training covering interrupts, hardware timers, PWM, UART, and USB CDC communication.
   - **Visual:** `assets/experience/nwat-alnahda.jpg`

2. **`08/2025` · Academic Excellence Recognition — İlim Talebesi Vakfı**
   > Recognized for academic performance among university students in Istanbul.
   - **Visual:** `assets/experience/award.jpg`

3. **`2022 – 2026` · B.Sc. in Computer Engineering — Altınbaş University, Istanbul**
   > _(Note: GPA `3.14` is kept in the CV only per `docs/requirements.md` §4.)_
   - **Visual:** `assets/experience/graduation.jpg`

4. **`06/2023 – 09/2023` · Freelance Data Analyst — Upwork**
   > Delivered client spreadsheets, dashboards, and forecasting models in Excel.
   - **Visual:** `assets/experience/upwork.jpg`
   - **Link:** `Upwork Profile ↗` (`https://www.upwork.com/freelancers/~0107ac785ac0292b5d`)

---

## 5. Skills (`Technical Skills`) — Status: ✅ Approved (2026-12-08)

3-category layout (matches CV; `Robotics & Autonomy` removed 2026-12-08 and logged in `docs/requirements.md` §6.3):
- **Embedded Systems:** `C`, `C++`, `FreeRTOS`, `STM32 (HAL)`, `ESP32`, `UART`, `I2C`, `PWM`, `USB CDC`, `OTA`
- **IoT & Cloud:** `Firebase RTDB`, `Telegram Bot API`, `Google Sheets / Apps Script`, `Web Dashboards`
- **Tools & Workflow:** `Git / GitHub`, `GitHub Actions (CI/CD)`, `PlatformIO`, `STM32CubeIDE`, `VS Code`, `Linux`, `AI Coding Agents`

---

## 6. Contact & Footer — Status: ✅ Approved (2026-12-08)

### Contact section
- **Heading:** `Get in Touch`
- **Subtext:** `Based in Istanbul — easiest to reach by email or LinkedIn.`
- **Actions:**
  - `abdelaziz.hassan.dev@gmail.com` (`mailto:` + `Copy` button)
  - `LinkedIn ↗` (`https://www.linkedin.com/in/abdelaziz-hassan-dev/`)
  - `GitHub ↗` (`https://github.com/Abdelaziz-hassan-Dev`)
  - `Download CV` (`/cv.pdf`)

### Footer & Navbar
- **Brand logo:** `abdelaziz_`
- **Navbar links:** `Projects`, `Experience`, `Skills`, `Contact`
- **Footer text:** `© 2026 Abdelaziz Hassan · Istanbul, Turkey`
- **Footer colophon:** `Spec-driven build (Antigravity) · Automated CI/CD · Source ↗` (links to portfolio GitHub repo documenting PRD, Design System, Wireframes, and GitHub Actions workflow)

