# CV Copy Specification (100% Aligned with Site)

> **Reference:** [`01_requirements.md`](../01_requirements.md) (§6, §9 CV checklist) and [`home_copy.md`](./home_copy.md)
> **Editor:** FlowCV (`flowcv.com`) → export to `assets/cv/cv.pdf`
> **Status:** ✅ Approved (2026-12-08) — ready to paste into FlowCV after GitHub repo rename

---

## Checklist Against `01_requirements.md` §9

- [ ] Title matches positioning: `Embedded Systems & IoT Engineer` (replaces `Computer Engineering | Embedded Systems`)
- [ ] Portfolio link added to header: `abdelaziz-hassan-dev.github.io` _(Note: do not send this CV externally until Week 3/4 deploy is live, or keep a temporary copy without the link if applying before launch)_
- [ ] LinkedIn & GitHub are working hyperlinks
- [ ] Skills match the 3 approved categories on the site (`Embedded Systems`, `IoT & Cloud`, `Tools`)
- [ ] Heater project renamed to `IoT Fire, Gas & Temperature Monitoring Module`; `"safety system"` removed; repo link updated to `IoT_Fire_Gas_Temperature_Monitor`
- [ ] Ball Balancing project removes `"with camera-vision feedback"` and states firmware ownership + team split
- [ ] Teknofest appears **only** under `EXPERIENCE` with dates `02/2026 – 05/2026`
- [ ] Education dates formatted `2022 – 2026` (GPA `3.14` kept in CV)
- [ ] Unrelated courses (`Microsoft 365`, `Learning How to Learn`) removed; `Excel Skills for Business Specialization` kept temporarily in CV only (with Coursera verification link) to support the Upwork entry

---

## Ready-to-Paste Text Blocks (for FlowCV)

### Header
- **Name:** `Abdelaziz Hassan`
- **Title:** `Embedded Systems & IoT Engineer`
- **Links / Contact:**
  - **Portfolio:** `abdelaziz-hassan-dev.github.io` → `https://abdelaziz-hassan-dev.github.io`
  - **LinkedIn:** `LinkedIn` → `https://www.linkedin.com/in/abdelaziz-hassan-5b58b0216/`
  - **GitHub:** `GitHub` → `https://github.com/Abdelaziz-hassan-Dev`
  - **Email:** `abdelaziz.hassan.846@gmail.com`
  - **Phone:** `+90 552 861 52 80` _(kept in CV; excluded from website per §4)_
  - **Location:** `Istanbul, Turkey`

---

### SKILLS

- **Embedded Systems:** `C · C++ · FreeRTOS · STM32 (HAL) · ESP32 · UART · I2C · PWM · USB CDC · OTA`
- **IoT & Cloud:** `Firebase RTDB · Telegram Bot API · Google Sheets / Apps Script · Web Dashboards`
- **Tools:** `Git / GitHub · PlatformIO · STM32CubeIDE · VS Code · Linux`

---

### EXPERIENCE

**Team Leader & Software Lead**, Teknofest Rotary-Wing UAV Competition | `02/2026 – 05/2026`
Led a 6-member team and its software sub-team through the Preliminary Design Report (PDR) phase, scoring 8/10 on software (algorithm selection & hardware–software trade-offs) and near-full marks on project planning.

**Embedded Systems Trainee**, Nwat-Alnahda | `08/2025 – 10/2025`
Completed intensive STM32 firmware training covering interrupts, hardware timers, PWM, UART, and USB CDC communication.

**Freelance Data Analyst**, Upwork | `06/2023 – 09/2023`
Delivered client spreadsheets, dashboards, and forecasting models in Excel.

---

### PROJECTS

**IoT Fire, Gas & Temperature Monitoring Module (Graduation Project)** | `11/2025 – 06/2026`
_Link:_ `https://github.com/Abdelaziz-hassan-Dev/IoT_Fire_Gas_Temperature_Monitor`
Built an ESP32 module that monitors temperature, flame, and gas/smoke (DHT22, IR flame, MQ-2) and sends Telegram alerts on fire, gas leak, or overheating. Used FreeRTOS tasks and queues to keep sensing, alerts, and dual cloud logging (Firebase RTDB, Google Sheets) non-blocking, with a live Firebase-synced web dashboard and OTA firmware updates.

**Ball Balancing Robot** | `09/2025 – 10/2025`
_Link:_ `https://github.com/Abdelaziz-hassan-Dev/Ball_Balancing_Robot`
Wrote the STM32 (C/HAL) real-time control firmware for a three-servo balancing platform: received ball coordinates over USB CDC, ran PID control and inverse kinematics, and drove the servos via PWM. _(Team project; control modeling, computer vision, and mechanics built by teammates.)_

**Real-Time Color Recognition** | `10/2024 – 01/2025`
_Link:_ `https://github.com/Abdelaziz-hassan-Dev/Color_Sensor_Project`
Built an Arduino Uno color detector using a TCS3200 sensor with a calibration mode, I2C LCD output, and RGB LED color reproduction.

---

### EDUCATION

**B.Sc. in Computer Engineering**, Altınbaş University — Istanbul | `2022 – 2026`
GPA: 3.14

---

### AWARDS

**Academic Excellence Recognition**, İlim Talebesi Vakfı | `08/2025`
Recognized for academic performance among university students in Istanbul.

---

### LANGUAGES

`Arabic — Native` · `English — Advanced` · `Turkish — Intermediate (B2 Certified)`

---

### COURSES

**Introduction to Git and GitHub**, Google (Coursera) | `11/2026`
_Verify:_ `https://www.coursera.org/account/accomplishments/verify/29WVD7QP8GT2`
Training in version control, Git workflows, and collaboration using GitHub.

**Excel Skills for Business Specialization**, Macquarie University (Coursera) | `06/2023`
_Verify:_ `https://www.coursera.org/account/accomplishments/specialization/72DDXMPU7DJY`
Advanced Excel: spreadsheets, dashboards, and data management.
_(Kept temporarily in CV only per 2026-12-08 decision to corroborate the 2023 Upwork experience; replace once the second Embedded/IoT certificate in progress is completed.)_
