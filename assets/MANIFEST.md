# Assets Manifest

> **Reference:** [`01_requirements.md`](../01_requirements.md) (§8 Assets Policy)
> **Rule:** Missing assets render as design-consistent placeholders during development and must never break the build. All **Required** assets must be in place (`✅`) before V1 launch.
> **Last audit:** 2026-12-08

---

## Folder Structure

```text
assets/
├── MANIFEST.md
├── profile/
│   └── portrait.jpg
├── projects/
│   ├── fire-monitoring/
│   │   ├── hero.jpg              # ⏳ pending real camera photo of physical hardware
│   │   ├── architecture.png      # ✅ system block diagram (renamed from hero.png)
│   │   ├── code-structure.png    # ✅ PlatformIO directory tree (renamed from architecture.png)
│   │   ├── dashboard.png
│   │   ├── wiring.jpg
│   │   └── demo.mp4              # ✅ H.264/AAC optimized web MP4 (~5.5 MB)
│   ├── ball-balancing/
│   │   ├── hero.jpg
│   │   ├── code-logic.jpg        # firmware control-flow diagram
│   │   ├── demo.mp4
│   │   ├── with_project.jpeg     # team photo, robot in hand (consent confirmed)
│   │   └── certificate.jpeg      # team photo, certificate ceremony (consent confirmed)
│   └── color-sensor/
│       ├── hero.jpg
│       └── Circuit_Diagram.jpg
├── experience/
│   ├── teknofest-sitl.jpg
│   ├── nwat-alnahda.jpg
│   ├── award.jpg
│   ├── graduation.jpg
│   └── upwork.jpg
└── cv/
    └── cv.pdf
```

---

## Status Legend
- `✅` Present in `assets/` and accepted
- `🔍` Present in `assets/`, needs review before use
- `⏳` Pending collection / export

---

## 1. Profile (`assets/profile/`)

| File | Priority | Recommended Format / Notes | Status |
| :--- | :--- | :--- | :---: |
| `assets/profile/portrait.jpg` | **Required** | Sharp professional portrait in navy suit on neutral mid-gray studio backdrop (4:5 crop; light & dark mode compatible) | ✅ |

---

## 2. Projects (`assets/projects/`)

### 2.1 IoT Fire, Gas & Temperature Monitoring Module (`assets/projects/fire-monitoring/`)
Matches route `/projects/fire-monitoring`.

| File | Priority | Recommended Format / Notes | Status |
| :--- | :--- | :--- | :---: |
| `assets/projects/fire-monitoring/architecture.png` | **Required (V1 Hero)** | System block diagram (DHT22 + IR Flame + MQ-2 → ESP32 → Telegram / Firebase / Sheets → Dashboard). _(Approved 2026-12-08 as V1 card & hero visual while physical camera photo `hero.jpg` is deferred to V1.1.)_ | ✅ |
| `assets/projects/fire-monitoring/hero.jpg` | Deferred (`V1.1`) | Real camera photo of the physical ESP32 + sensors hardware setup (deferred to future update per owner decision 2026-12-08) | ⏳ |
| `assets/projects/fire-monitoring/code-structure.png` | Optional | PlatformIO project directory tree screenshot (`CE492-Project/`). _(Renamed from `architecture.png` on 2026-12-08.)_ | ✅ |
| `assets/projects/fire-monitoring/dashboard.png` | Recommended | Live web dashboard screenshot (Temperature, Humidity, Fire Status, Gas Status) | ✅ |
| `assets/projects/fire-monitoring/wiring.jpg` | Recommended | Breadboard wiring diagram (copied from repo `assets/wiring_diagram.jpg`) | ✅ |
| `assets/projects/fire-monitoring/demo.mp4` | Recommended | Live demo re-encoded to universal H.264/AAC MP4 (`~5.5 MB`, `+faststart`; also hosted on YouTube Shorts `https://youtube.com/shorts/E3eaTCnOFkE`) | ✅ |

### 2.2 Ball Balancing Robot (`assets/projects/ball-balancing/`)
Matches route `/projects/ball-balancing`.

| File | Priority | Recommended Format / Notes | Status |
| :--- | :--- | :--- | :---: |
| `assets/projects/ball-balancing/hero.jpg` | **Required** | Real hardware photo of the 3-servo balancing platform + laptop vision feed (no faces shown) | ✅ |
| `assets/projects/ball-balancing/code-logic.jpg` | Optional | Firmware control-flow diagram (copied from repo `Image/Code_logic.jpg` for System Architecture section) | ✅ |
| `assets/projects/ball-balancing/demo.mp4` | Strongly recommended | Real-time balancing demo (`1.5 MB`, within budget; also pushed to GitHub repo) | ✅ |
| `assets/projects/ball-balancing/with_project.jpeg` | Optional | Team photo (5 members), finished robot held with the ball on the platform. Teammate consent confirmed 2026-12-08. | ✅ |
| `assets/projects/ball-balancing/certificate.jpeg` | Optional | Team photo receiving Nwat-Alnahda capstone competition certificates (2nd Place overall). Teammate consent confirmed 2026-12-08. | ✅ |

> [!IMPORTANT]
> Teammate consent for `with_project.jpeg` and `certificate.jpeg` was confirmed on 2026-12-08.
>
> Captions must match the 5-member role split in `01_requirements.md` §6.1: STM32 C/HAL firmware by Abdelaziz; MATLAB control/kinematics modeling, computer vision, and mechanics by teammates.

### 2.3 Real-Time Color Recognition (`assets/projects/color-sensor/`)
Earlier Work card on the home page (links to GitHub).

| File | Priority | Recommended Format / Notes | Status |
| :--- | :--- | :--- | :---: |
| `assets/projects/color-sensor/hero.jpg` | Optional | Real hardware photo of Arduino Uno + TCS3200 + `"Color Sensor Ready"` I2C LCD setup | ✅ |
| `assets/projects/color-sensor/Circuit_Diagram.jpg` | Optional | Circuit diagram (kept for reference / GitHub) | ✅ |

---

## 3. Experience (`assets/experience/`)

| File | Priority | Recommended Format / Notes | Status |
| :--- | :--- | :--- | :---: |
| `assets/experience/teknofest-sitl.jpg` | Recommended (Active in Featured Experience Card) | Ubuntu Linux screenshot running PX4 SITL (`commander takeoff`), Gazebo Sim (`x500_0`), and QGroundControl | ✅ |
| `assets/experience/nwat-alnahda.jpg` | Recommended (Active in Experience Grid) | Nwat-Alnahda Embedded Systems cohort holding completion certificates | ✅ |
| `assets/experience/award.jpg` | Recommended (Active in Experience Grid) | Abdelaziz receiving Academic Excellence certificate from İlim Talebesi Vakfı (2025) | ✅ |
| `assets/experience/graduation.jpg` | Recommended (Active in Experience Grid) | Abdelaziz in Altınbaş University graduation gown holding diploma | ✅ |
| `assets/experience/upwork.jpg` | Recommended (Active in Experience Grid) | Verified Upwork freelancer profile screenshot (5 jobs, 5/5 feedback, Excel portfolio) | ✅ |

---

## 4. Documents (`assets/cv/`)

| File | Priority | Recommended Format / Notes | Status |
| :--- | :--- | :--- | :---: |
| `assets/cv/cv.pdf` | **Required** | Final updated CV aligned with the website (`IoT_Fire_Gas_Temperature_Monitor`, `Ball_Balancing_Robot`, `Color_Sensor_Project`, Coursera verification links). _(Add live portfolio URL in Week 4 launch.)_ | ✅ |

---

## Launch Readiness Summary
- **Required V1 assets accepted (`✅`):** 4 / 4 (`portrait.jpg`, `fire-monitoring/architecture.png`, `ball-balancing/hero.jpg`, `cv.pdf`)
- **Deferred to V1.1 (`⏳`):**
  1. `assets/projects/fire-monitoring/hero.jpg` — physical camera photo of ESP32 + sensors hardware (deferred 2026-12-08; `architecture.png` active in V1)
- **Before Week 4 launch:**
  - Update live portfolio URL (`abdelazizhassan.dev`) and custom LinkedIn URL (`linkedin.com/in/abdelaziz-hassan-dev`) in FlowCV header and re-export `cv.pdf`
