# GitHub Repositories Cleanup Specification

> **Reference:** [`01_requirements.md`](../01_requirements.md) (§6.1, §9 GitHub repos)
> **Status:** ✅ Approved (2026-12-08)

---

## 1. Repository Names & "About" Descriptions (GitHub Web UI)

Set these in each repository on GitHub (**Settings** for rename; **⚙️ Gear icon next to "About"** on the repo main page for Description & Topics):

### Repo 1: `IoT_Fire_Gas_Temperature_Monitor` _(rename from `Electric_Heaters_Seafty_device`)_
- **New Repository Name:** `IoT_Fire_Gas_Temperature_Monitor`
- **About Description:**
  `ESP32 environmental hazard monitor (fire, gas/smoke, temperature & humidity) built with FreeRTOS tasks/queues, HTTPS OTA updates, Telegram alerts, Firebase RTDB live dashboard, and Google Sheets logging.`
- **Topics:** `esp32` `freertos` `iot` `ota-updates` `firebase` `platformio` `embedded-systems` `cpp`

### Repo 2: `Ball_Balancing_Robot`
- **Repository Name:** `Ball_Balancing_Robot` _(unchanged)_
- **About Description:**
  `STM32F103 (C / HAL) real-time control firmware for a 3-servo ball-balancing platform: USB CDC coordinate input, 2-axis PID control, inverse kinematics, and 50 Hz hardware PWM.`
- **Topics:** `stm32` `stm32f103` `embedded-c` `pid-control` `inverse-kinematics` `pwm` `usb-cdc` `robotics`

### Repo 3: `Color_Sensor_Project`
- **Repository Name:** `Color_Sensor_Project` _(unchanged)_
- **About Description:**
  `Arduino Uno real-time color detector using a TCS3200 sensor with min/max RGB calibration, I2C LCD output, and PWM RGB LED reproduction.`
- **Topics:** `arduino` `tcs3200` `embedded-systems` `i2c` `pwm` `cpp`

---

## 2. Staged Changes Per Repository (Ready to Commit & Push)

### 2.1 `IoT_Fire_Gas_Temperature_Monitor`
- **`README.md`:**
  - Renamed title from `IoT-Based Safety Module for Electric Heaters` → `IoT Fire, Gas & Temperature Monitoring Module`.
  - Added explicit scope note: monitors hazards and sends real-time alerts (no mains relay cut-off in V1 hardware).
  - Documented features that exist in `src/` but were missing from the old README: **MQ-2 Gas/Smoke detection**, **FreeRTOS multi-tasking (`TelegramTask` & `LoggingTask` pinned to Core 0 + `rtos_queues`)**, **HTTPS OTA updates (`ota_manager.cpp` + `version.json`)**, and **NTP timestamp sync**.
  - Removed duplicate `Dashboard Setup` section and inaccurate SPIFFS upload step (`data/` is a Firebase-synced web dashboard, live on Netlify).
- **`include/config_example.h`:** Added safe placeholder template (referenced by README so users cloning the repo know the required macros without exposing credentials).
- **`version.json`:** Updated raw binary URL to `IoT_Fire_Gas_Temperature_Monitor`.

### 2.2 `Ball_Balancing_Robot`
- **`README.md`:**
  - Removed all broken backslash escapes (`\#`, `\*\*`, `\-`, `\\\_`).
  - Added explicit **Team & Role Breakdown** section crediting Abdelaziz Hassan for the STM32 C/HAL firmware and teammates for computer vision and mechanical assembly.
  - Corrected timing note to match `Core/Src/main.c`: `TIM2` generates `50 Hz` (`20 ms` period) hardware PWM, control updates execute on each incoming USB CDC `X,Y` packet, and a `500 ms` timeout resets servos to neutral when no ball is present.
  - Added hardware photo (`Image/Hardware_Setup.jpg` from `assets/projects/ball-balancing/hero.jpg` — shows no faces) and `Image/demo.mp4` (`1.5 MB`).
- **`.gitignore`:** Renamed `Text.gitignore` → `.gitignore`.

### 2.3 `Color_Sensor_Project`
- **`README.md`:**
  - Removed leading space before `#` on line 1 and aligned title to `Real-Time Color Recognition (Arduino & TCS3200)`.
