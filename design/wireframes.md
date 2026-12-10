# Low-Fidelity Wireframes (V1)

> **References:** [`01_requirements.md`](../01_requirements.md) (§5, §10, §11), [`portfolio_design_system.md`](../portfolio_design_system.md), [`content/home_copy.md`](../content/home_copy.md)
> **Status:** ✅ Approved (2026-12-08)
> **Templates covered:**
> 1. Home Page (`/`) — Desktop (`≥ 1024px`) & Mobile (`360px`)
> 2. Case Study Page (`/projects/[slug]`) — Desktop (`≥ 1024px`) & Mobile (`360px`)

---

## 1. Home Page (`/`) — Desktop (`max-w-5xl` / `1024px`)

```text
+----------------------------------------------------------------------------------+
| abdelaziz_                               Projects   Experience   Skills  Contact |  <- Sticky h-16, no EN/AR or theme toggle in V1
+----------------------------------------------------------------------------------+
|                                                                                  |
|  Hi, I'm Abdelaziz Hassan.                             +----------------------+  |
|  Embedded Systems & IoT Engineer.                      |                      |  |
|                                                        |                      |  |
|  I like working where software meets hardware:         |     [ Portrait ]     |  |
|  writing code and watching it move something real.     |   assets/profile/    |  |
|  I built an ESP32 fire-monitoring module end to end    |     portrait.jpg     |  |
|  on FreeRTOS, and wrote the real-time control          |     (rounded-2xl)    |  |
|  firmware for a team-built ball-balancing robot on     |                      |  |
|  STM32. Computer Engineering graduate (2026),          +----------------------+  |
|  based in Istanbul.                                                              |
|                                                                                  |
|  [ View Projects ]   [ Download CV ↓ ]                                           |
|                                                                                  |
+----------------------------------------------------------------------------------+
|  HIGHLIGHTS STRIP (4-col grid)                                                   |
|  +-----------------+ +-----------------+ +-----------------+ +-----------------+ |
|  | EDUCATION       | | CORE FOCUS      | | LEADERSHIP      | | RECOGNITION     | |
|  | B.Sc. Computer  | | Real-Time       | | Team Leader     | | Academic        | |
|  | Engineering     | | Firmware        | | Teknofest UAV   | | Excellence      | |
|  | Altınbaş Univ.  | | STM32/ESP32/RTOS| | (6 members)     | | İlim Talebesi V.| |
|  +-----------------+ +-----------------+ +-----------------+ +-----------------+ |
+----------------------------------------------------------------------------------+
|  Selected Projects                                                               |
|                                                                                  |
|  +----------------------------------------------------------------------------+  |
|  | Graduation Project · 11/2025 – 06/2026          +------------------------+ |  |
|  | IoT Fire, Gas & Temperature Monitoring Module   |                        | |  |
|  |                                                 |  fire-monitoring/      | |  |
|  | An ESP32 module that monitors temperature,      |  hero.jpg              | |  |
|  | flame, and gas/smoke (DHT22, IR flame, MQ-2)    |  (Hardware Photo)      | |  |
|  | and sends a Telegram alert on fire, gas leak,   |                        | |  |
|  | or overheating. FreeRTOS tasks and queues...    +------------------------+ |  |
|  |                                                                            |  |
|  | [ESP32] [FreeRTOS] [OTA] [Firebase] [Telegram Bot API]                     |  |
|  | Case Study →     GitHub ↗                                                  |  |
|  +----------------------------------------------------------------------------+  |
|                                                                                  |
|  +----------------------------------------------------------------------------+  |
|  | Team Project · Firmware · 09/2025 – 10/2025     +------------------------+ |  |
|  | Ball Balancing Robot                            |                        | |  |
|  |                                                 |  ball-balancing/       | |  |
|  | A three-servo platform that keeps a ball        |  hero.jpg              | |  |
|  | balanced at the center. I wrote the STM32       |  (Hardware Photo)      | |  |
|  | firmware: it receives ball coordinates over     |                        | |  |
|  | USB CDC, runs PID control and inverse...        +------------------------+ |  |
|  |                                                                            |  |
|  | [STM32] [C / HAL] [PID] [Inverse Kinematics] [PWM] [USB CDC]               |  |
|  | Case Study →     GitHub ↗                                                  |  |
|  +----------------------------------------------------------------------------+  |
|                                                                                  |
|  EARLIER WORK                                                                    |
|  +----------------------------------------------------------------------------+  |
|  | 10/2024 – 01/2025 · Real-Time Color Recognition                   GitHub ↗ |  |
|  | An early Arduino Uno project using a TCS3200 sensor with a calibration     |  |
|  | mode, displaying detected colors on an I2C LCD and reproducing them...     |  |
|  | [Arduino Uno] [C++] [TCS3200] [I2C] [PWM]                                  |  |
|  +----------------------------------------------------------------------------+  |
+----------------------------------------------------------------------------------+
|  Experience & Education                                                          |
|                                                                                  |
|  02/2026 – 05/2026   Team Leader — Teknofest Rotary-Wing UAV Competition         |
|                      Led a 6-member team through the preliminary design phase... |
|  ------------------------------------------------------------------------------  |
|  08/2025 – 10/2025   Embedded Systems Trainee — Nwat-Alnahda                     |
|                      Completed intensive STM32 firmware training covering...     |
|  ------------------------------------------------------------------------------  |
|  08/2025             Academic Excellence Recognition — İlim Talebesi Vakfı       |
|                      Recognized for academic performance among university...     |
|  ------------------------------------------------------------------------------  |
|  2022 – 2026         B.Sc. in Computer Engineering — Altınbaş University         |
|                      Istanbul                                                    |
|  ------------------------------------------------------------------------------  |
|  06/2023 – 09/2023   Freelance Data Analyst — Upwork                             |
|                      Delivered client spreadsheets, dashboards, and...           |
+----------------------------------------------------------------------------------+
|  Technical Skills (3-col grid)                                                   |
|  +------------------------+ +------------------------+ +-----------------------+ |
|  | Embedded Systems       | | IoT & Cloud            | | Tools                 | |
|  | [C] [C++] [FreeRTOS]   | | [Firebase RTDB]        | | [Git / GitHub]        | |
|  | [STM32 (HAL)] [ESP32]  | | [Telegram Bot API]     | | [PlatformIO]          | |
|  | [UART] [I2C] [PWM]     | | [Google Sheets / AS]   | | [STM32CubeIDE]        | |
|  | [USB CDC] [OTA]        | | [Web Dashboards]       | | [VS Code] [Linux]     | |
|  +------------------------+ +------------------------+ +-----------------------+ |
+----------------------------------------------------------------------------------+
|  Get in Touch                                                                    |
|  Based in Istanbul — easiest to reach by email or LinkedIn.                      |
|                                                                                  |
|  [ ✉ abdelaziz.hassan.dev@gmail.com | Copy ]  [ LinkedIn ↗ ]  [ GitHub ↗ ]       |
|  [ Download CV ↓ ]                                                               |
+----------------------------------------------------------------------------------+
|  abdelaziz_ · © 2026 Abdelaziz Hassan · Istanbul, Turkey    GitHub  LinkedIn  CV |
+----------------------------------------------------------------------------------+
```

---

## 2. Home Page (`/`) — Mobile (`360px` Single-Column Flow)

```text
+------------------------------------+
| abdelaziz_                     [≡] |  <- Toggles dropdown: Projects, Experience, Skills, Contact
+------------------------------------+
| Hi, I'm Abdelaziz Hassan.          |  <- Text first so 10-second test passes above the fold!
| Embedded Systems & IoT Engineer.   |
|                                    |
| I like working where software      |
| meets hardware: writing code and   |
| watching it move something real... |
|                                    |
| [   View Projects   ]              |
| [  Download CV ↓    ]              |
|                                    |
| +--------------------------------+ |
| |         [ Portrait ]           | |
| |        portrait.jpg            | |
| +--------------------------------+ |
+------------------------------------+
| +---------------+ +--------------+ |  <- Highlights in 2×2 grid
| | EDUCATION     | | CORE FOCUS   | |
| | B.Sc. CompEng | | Real-Time FW | |
| +---------------+ +--------------+ |
| +---------------+ +--------------+ |
| | LEADERSHIP    | | RECOGNITION  | |
| | Teknofest UAV | | İlim Taleb.  | |
| +---------------+ +--------------+ |
+------------------------------------+
| Selected Projects                  |
| +--------------------------------+ |
| | [ Hardware Photo: hero.png ]   | |  <- Photo on top, summary below on mobile
| | Graduation · 11/2025 – 06/2026 | |
| | IoT Fire, Gas & Temp Monitor   | |
| | Summary...                     | |
| | [ESP32] [FreeRTOS] [OTA] ...   | |
| | Case Study →        GitHub ↗   | |
| +--------------------------------+ |
| +--------------------------------+ |
| | [ Hardware Photo: hero.jpg ]   | |
| | Team · Firmware · 09–10/2025   | |
| | Ball Balancing Robot           | |
| | Summary...                     | |
| | [STM32] [C / HAL] [PID] ...    | |
| | Case Study →        GitHub ↗   | |
| +--------------------------------+ |
| EARLIER WORK                       |
| +--------------------------------+ |
| | 10/2024 – 01/2025              | |
| | Real-Time Color Recognition    | |
| | Summary...            GitHub ↗ | |
| +--------------------------------+ |
+------------------------------------+
| Experience & Education             |  <- Date stacked above Role on each row
| 02/2026 – 05/2026                  |
| Team Leader — Teknofest UAV...     |
| ... (5 rows)                       |
+------------------------------------+
| Technical Skills                   |  <- 3 cards stacked vertically
| [ Embedded Systems card ]          |
| [ IoT & Cloud card ]               |
| [ Tools card ]                     |
+------------------------------------+
| Get in Touch                       |  <- Full-width touch-friendly buttons (≥ 44px height)
| [ ✉ Email               ] [Copy]   |
| [ LinkedIn ↗ ]      [ GitHub ↗ ]   |
| [        Download CV ↓         ]   |
+------------------------------------+
| abdelaziz_                         |
| © 2026 Abdelaziz Hassan · Istanbul |
+------------------------------------+
```

---

## 3. Case Study Page (`/projects/[slug]`) — Desktop (`max-w-5xl` Shell / `max-w-3xl` Prose)

Used for `/projects/fire-monitoring` and `/projects/ball-balancing`.

```text
+----------------------------------------------------------------------------------+
| abdelaziz_                               Projects   Experience   Skills  Contact |
+----------------------------------------------------------------------------------+
|  ← Back to Projects                                                              |
|                                                                                  |
|  Graduation Project · 11/2025 – 06/2026                                          |
|  IoT Fire, Gas & Temperature Monitoring Module                                   |
|  One-sentence technical hook summarizing the hardware, RTOS design, and scope.   |
|                                                                                  |
|  QUICK SPECS BAR (4-col bordered surface, 2×2 on mobile)                         |
|  +------------------+------------------+--------------------+------------------+ |
|  | MY ROLE          | HARDWARE / MCU   | CORE STACK         | LINKS            | |
|  | Sole Developer   | ESP32, DHT22,    | C/C++, FreeRTOS,   | GitHub Repo ↗    | |
|  | (End-to-End)     | IR Flame, MQ-2   | OTA, Firebase, Bot | Watch Demo ↓     | |
|  +------------------+------------------+--------------------+------------------+ |
|                                                                                  |
|  +----------------------------------------------------------------------------+  |
|  |                                                                            |  |
|  |                    [ Hero Hardware Photo: hero.png ]                       |  |
|  |                                                                            |  |
|  +----------------------------------------------------------------------------+  |
|  Caption: Assembled ESP32 monitoring prototype during bench testing.             |
|                                                                                  |
|  ---- Prose column (max-w-3xl / ~65ch centered or left-aligned) ---------------  |
|                                                                                  |
|  1. Problem & Scope                                                              |
|     - Context: unattended electric heaters & overheating risk.                   |
|     - Explicit boundary: monitors temperature/flame and sends real-time          |
|       alerts; does NOT cut mains power (no relay actuation in V1 hardware).      |
|                                                                                  |
|  2. System Architecture                                                          |
|     +----------------------------------------------------------------------+     |
|     |             [ Diagram: architecture.png / wiring.png ]               |     |
|     +----------------------------------------------------------------------+     |
|     - Data flow: Sensors -> main sensing loop -> FreeRTOS Queues -> Core-0       |
|       Telegram & logging tasks + Firebase RTDB -> live web dashboard.            |
|                                                                                  |
|  3. Key Engineering Decisions                                                    |
|     - Decision 1: Why FreeRTOS tasks + queues instead of a single super-loop     |
|       (preventing slow HTTPS/Telegram calls from blocking flame detection).      |
|     - Decision 2: OTA update partition & local web dashboard trade-offs.         |
|                                                                                  |
|  4. Challenges & Debugging                                                       |
|     - Concrete bugs encountered on real hardware and how they were fixed.        |
|                                                                                  |
|  5. Results & Role                                                               |
|     +----------------------------------------------------------------------+     |
|     |             [ Demo Video Player: demo.mp4 + dashboard.png ]          |     |
|     +----------------------------------------------------------------------+     |
|     - What worked in testing, measured response behavior, and what would         |
|       change in a V2 revision.                                                   |
|     - (On Ball Balancing: explicit Team & Role breakdown + consented photos.)    |
|                                                                                  |
|  +----------------------------------------------------------------------------+  |
|  | NEXT CASE STUDY                                                            |  |
|  | Ball Balancing Robot (STM32 Real-Time PID Firmware) ->                     |  |
|  +----------------------------------------------------------------------------+  |
+----------------------------------------------------------------------------------+
|  abdelaziz_ · © 2026 Abdelaziz Hassan · Istanbul, Turkey    GitHub  LinkedIn  CV |
+----------------------------------------------------------------------------------+
```

---

## 4. Case Study Page (`/projects/[slug]`) — Mobile (`360px`)

```text
+------------------------------------+
| abdelaziz_                     [≡] |
+------------------------------------+
| ← Back to Projects                 |
|                                    |
| Team · Firmware · 09–10/2025       |
| Ball Balancing Robot               |
| Short lead summary...              |
|                                    |
| +---------------+----------------+ |  <- Quick Specs Bar wraps cleanly to 2×2
| | MY ROLE       | HARDWARE / MCU | |
| | Firmware Eng. | STM32F103,     | |
| | (Team of 5)   | 3× Servos      | |
| +---------------+----------------+ |
| | CORE STACK    | LINKS          | |
| | C, HAL, PID,  | GitHub Repo ↗  | |
| | IK, USB CDC   | Watch Demo ↓   | |
| +---------------+----------------+ |
|                                    |
| +--------------------------------+ |
| |    [ Hero Photo: hero.jpg ]    | |
| +--------------------------------+ |
|                                    |
| 1. Problem & Scope                 |
|    Body paragraphs (16px, 1.65 LH) |
|                                    |
| 2. System Architecture             |
|    [ Tap-to-zoom diagram ]         |
|                                    |
| 3. Key Engineering Decisions       |
|    ...                             |
|                                    |
| 4. Challenges & Debugging          |
|    ...                             |
|                                    |
| 5. Results & Team Role             |
|    [ Video: demo.mp4 ]             |
|    Explicit role split + team pics |
|                                    |
| +--------------------------------+ |
| | NEXT CASE STUDY                | |
| | IoT Fire, Gas & Temp Monitor ->| |
| +--------------------------------+ |
+------------------------------------+
```
