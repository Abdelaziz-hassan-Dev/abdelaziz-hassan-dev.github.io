# Case Study 1: IoT Fire, Gas & Temperature Monitoring Module

> **Archive Notice:** Historical Week 2 case-study draft. Live published case studies are in [`src/content/projects/en/fire-monitoring.mdx`](../../../src/content/projects/en/fire-monitoring.mdx) and [`src/content/projects/tr/fire-monitoring.mdx`](../../../src/content/projects/tr/fire-monitoring.mdx).
> **Route:** `/projects/fire-monitoring`
> **References:** [`requirements.md`](../../requirements.md) (§6.1, §11), [`design-system.md`](../../design-system.md) (§5.C), [`wireframes.md`](../../wireframes.md) (§3), [`home-copy.md`](../home-copy.md) (§3.1)
> **Status:** ✅ Approved (2026-12-08)

---

## Header & Quick Specs Bar

- **Back Link:** `← Back to Projects` (`/#projects`)
- **Meta:** `Graduation Project · 11/2025 – 06/2026`
- **Title (`H1`):** IoT Fire, Gas & Temperature Monitoring Module
- **Lead Summary:**
  > An ESP32 hazard monitor for indoor spaces that polls temperature, humidity, flame, and gas/smoke every two seconds, offloads slow HTTPS alerts and cloud logging onto the second CPU core with FreeRTOS queues, and updates its own firmware from GitHub over OTA.

### Quick Specs Bar (4 Columns)

| My Role | Hardware / MCU | Core Stack | Links |
| :--- | :--- | :--- | :--- |
| Sole Developer (End-to-End) | ESP32 DevKit V1, DHT22, IR Flame, MQ-2 | C/C++, FreeRTOS, HTTPS OTA, Firebase RTDB, Telegram Bot API | [GitHub Repo ↗](https://github.com/Abdelaziz-hassan-Dev/IoT_Fire_Gas_Temperature_Monitor) · [Watch Demo ↓](#results) |

### Hero Visual
- **Asset:** `assets/projects/fire-monitoring/architecture.png` *(approved 2026-12-08 as V1 hero & card visual while physical camera photo `hero.jpg` is deferred to V1.1 per `docs/assets-manifest.md`)*
- **Caption:** `Data flow from the three sensors on ESP32 out to Telegram, Firebase RTDB (syncing the Netlify web dashboard), and Google Sheets.`

---

## 1. Problem & Scope

The idea started with a near miss in my own apartment. I left a T-shirt drying next to an electric space heater and went to the kitchen to cook. By the time I walked back in, the fabric had started to char and give off smoke — another minute or two and it would have caught fire. When I looked into residential fire statistics afterward, I found U.S. fire reports ranking heating equipment as the second leading cause of home fires, right behind cooking.

In that situation, I did not need a complicated control panel — I was in the next room and needed an immediate alert on my phone before smoke turned into an open flame. That shaped what I chose to build for my two-semester graduation project (`CE491` / `CE492`) and what I intentionally left out:

- **Monitoring and alerting only (no mains power cut-off):** I considered adding a relay to cut `220V` AC power to the heater, but decided against it for V1. Wiring an off-the-shelf relay module is a single GPIO toggle (`digitalWrite`) that adds hardware cost and exposed mains-voltage risk on a prototype without adding real firmware work. Putting my time into dual-core FreeRTOS task isolation, cloud synchronization, and OTA firmware delivery gave the project much stronger engineering depth.
- **Threshold-based hazard triggers:** A `DHT22` (`GPIO 27`) provides numeric temperature and relative humidity readings checked against configurable limits (`45.0 °C` and `80%`). Both the IR flame sensor (`GPIO 14`) and the `MQ-2` gas/smoke module (`GPIO 26`) are read via their onboard comparator digital outputs (`Active-LOW`), acting as fast binary hazard triggers rather than calibrated analog PPM meters.
- **Indoor Wi-Fi assumption:** There is no local buzzer or cellular backup in V1. At boot, `setup()` waits for a Wi-Fi connection and a valid `pool.ntp.org` NTP sync before starting the main loop so historical logs never record invalid timestamps.

---

## 2. System Architecture

- **Diagram Asset:** `assets/projects/fire-monitoring/hero.png` *(to be renamed `architecture.png` at build per `docs/assets-manifest.md`)*
- **Diagram Caption:** `Data flow from the three sensors on ESP32 out to Telegram, Firebase RTDB (syncing the Netlify web dashboard), and Google Sheets.`

Every `2000 ms` (`SYSTEM_TICK_INTERVAL`), the ESP32 samples all three sensors and routes data across three external channels, each chosen for a distinct job:

1. **Instant Alerts — Telegram Bot API:** When flame, gas, overheating, or high humidity is detected, the firmware queues an alert message to a Telegram bot. Per-hazard cooldown timers (`30 s` for flame and gas; `60 s` for temperature and humidity) stop a sustained fault from flooding the chat. Early on, I wanted to add a GSM/SIM cellular module so the device could place an actual phone call during an emergency, but stuck with Telegram over Wi-Fi to keep hardware costs within a student budget.
2. **Live State & Structured History — Firebase RTDB + Netlify Dashboard:** Every `2 s`, the ESP32 updates the `/sensor` node in Firebase Realtime Database (`temperature`, `humidity`, `flame`, `gas`, and `last_update`). An externally hosted web dashboard on **Netlify** subscribes to `/sensor` and reflects changes live from any network. Every `60 s` (`LOG_INTERVAL`), the firmware also appends a timestamped JSON record to `/history` so sensor time-series data can be exported directly for later analysis.
3. **Spreadsheet Audit Log — Google Sheets (Apps Script):** Alongside Firebase `/history`, a background task sends an HTTPS `GET` request every `60 s` to a Google Apps Script webhook (`doGet`, following Google's HTTP `302` execution redirects via `HTTPC_STRICT_FOLLOW_REDIRECTS`) that appends a row in Google Sheets. Google Sheets was my original logging backend in the first iteration of the project; when I later migrated live state and structured history to Firebase, I kept the Sheets webhook running alongside it as an easy-to-inspect tabular log.

---

## 3. Key Engineering Decisions

### Using Both ESP32 Cores Before Buying Stronger Hardware
Once I added HTTPS calls for Telegram and Firebase on top of Google Sheets logging, the firmware became noticeably sluggish — network handshakes and slow responses stalled the main loop for seconds at a time, delaying sensor checks. My first thought was to buy a stronger board. Instead, I stopped and decided to get 100% out of the ESP32 I already had.

The ESP32 is dual-core, and standard Arduino sketches run `setup()` and `loop()` on **Core 1** while leaving **Core 0** mostly to the Wi-Fi stack. Using FreeRTOS (`xTaskCreatePinnedToCore`), I split the workload across both cores:
- **Core 1 (`loop()`):** Runs the `2000 ms` non-blocking `millis()` sensing tick, updates `/sensor` for the live dashboard, evaluates hazard thresholds, and yields `10 ms` (`vTaskDelay`) between passes.
- **Core 0 (`TelegramTask` & `LoggingTask`):** Two worker tasks pinned to Core 0 (each allocated `8192` bytes of stack for TLS overhead, priority `1`) block on `xQueueReceive(..., portMAX_DELAY)` and execute the slow HTTPS requests to Telegram, Google Apps Script, and Firebase `/history` at their own pace without delaying Core 1.

### Non-Blocking Queues With Fixed-Size Payloads
Core 1 never waits on Core 0. Both producers call `xQueueSend` with a timeout of `pdMS_TO_TICKS(0)` — if Wi-Fi stalls and a queue fills up, the firmware drops the queued log or duplicate alert rather than freezing flame and gas polling.

To keep cross-core memory safe, neither queue passes heap-allocated Arduino `String` objects (since FreeRTOS queues copy items with `memcpy`, passing a `String` across cores risks dangling pointers and heap corruption):
- `telegramQueue` holds `10` fixed `char[150]` buffers.
- `loggingQueue` holds `5` plain `SensorLog_t` structs (`float temp`, `float hum`, `bool flame`, `bool gas`).

### Boot-Time HTTPS OTA Updates (`min_spiffs.csv`)
Linking the Wi-Fi TLS client, Firebase library, Telegram bot, and ArduinoJson pushed the compiled binary close to the default ESP32 flash slot limit. I switched the PlatformIO partition table to `min_spiffs.csv`, shrinking unused SPIFFS space to free room for two full OTA application partitions.

At the end of `setup()` (up to firmware `v4.3.1`), `checkForUpdates()` fetches a `version.json` manifest from GitHub Raw over HTTPS. When `version` differs from `CURRENT_VERSION`, the ESP32 queues a Telegram notice, follows GitHub's HTTP `302` CDN redirect (`HTTPC_STRICT_FOLLOW_REDIRECTS`), streams `firmware.bin` directly into flash via `Update.writeStream()`, and reboots. Running the check once at boot avoids starting a heavy flash write in the middle of active hazard monitoring, with the trade-off that pulling an update requires a reset or power cycle.

---

## 4. Challenges & Debugging

### 1. Outgrowing a Single-File Sketch → Modular `.h` / `.cpp` Refactor
- **Symptom:** As the project grew across two semesters — adding Telegram, Google Sheets, Firebase, OTA updates, and later the `MQ-2` gas sensor — keeping everything in one growing file became unmanageable. Every new feature risked breaking unrelated code and slowed down debugging.
- **Root Cause:** No separation of interfaces between hardware drivers, network clients, configuration constants, and scheduling logic.
- **Fix:** Refactored the firmware in PlatformIO into dedicated header/implementation pairs (`include/*.h` and `src/*.cpp`) for each responsibility: `sensor_manager`, `telegram_manager`, `firebase_manager`, `cloud_manager`, `ota_manager`, and `rtos_queues`, with credentials isolated in a git-ignored `config.h`. That brought `main.cpp` down to ~80 lines of orchestration and made later additions (like plugging in the `MQ-2` sensor and FreeRTOS queues) straightforward.

### 2. Full-RTOS Rewrite Failure → Git Rollback to a Hybrid Design
- **Symptom:** When I first brought FreeRTOS into the project, I tried converting *everything* — sensor reads, live Firebase updates, alerts, and logging — into separate RTOS tasks. Stability collapsed almost immediately, and the firmware stopped working reliably.
- **Root Cause:** Splitting every operation into concurrent tasks introduced timing conflicts on single-wire `DHT22` reads and contention around shared network clients without adding real value over a deterministic `2 s` polling tick.
- **Fix:** Rather than fighting accidental complexity, I rolled the repo back with Git to the last clean baseline and applied a targeted hybrid architecture: kept the simple `millis()` super-loop on Core 1 for deterministic sensing, and moved *only* the slow blocking HTTPS consumers (`TelegramTask` and `LoggingTask`) onto Core 0 behind queues.

### 3. OTA Brownout Boot-Loops (A Hardware Bug Disguised as Software)
- **Symptom:** When I first tested HTTPS OTA updates, every update attempt failed the same way: the ESP32 detected the new version on GitHub, began downloading `firmware.bin`, and then suddenly disconnected and rebooted from the beginning.
- **Root Cause:** I spent a long time chasing software causes first — checking partition sizes, stream buffers, and HTTP client settings — and none of them stopped the reset. The actual culprit turned out to be the power supply. Streaming a binary over Wi-Fi at full throughput while simultaneously erasing and writing internal flash drew sharp current spikes that pulled my weak USB power source down and triggered an ESP32 brownout reset.
- **Fix:** Switching to a stiffer, higher-current power supply eliminated the voltage droop, and the exact same OTA code downloaded, flashed, and booted the new firmware cleanly.

---

## 5. Results & Role {#results}

- **Media Assets:**
  1. **Demo Video:** `assets/projects/fire-monitoring/demo.mp4` *(also published on [YouTube Shorts ↗](https://youtube.com/shorts/E3eaTCnOFkE))*
  2. **Dashboard Screenshot:** `assets/projects/fire-monitoring/dashboard.png`
     - **Caption:** `Live Netlify web dashboard synced with Firebase RTDB (/sensor), showing temperature, humidity, fire status, and gas status.`

### Verification & Graduation Defense
I built this project end to end as the **sole developer** — covering breadboard prototyping, modular C++/FreeRTOS firmware (`src/` and `include/`), Google Apps Script webhook setup, Firebase RTDB schema design, and the Netlify web dashboard.

During the final graduation defense demo with my faculty advisor, we verified all subsystems running together on live hardware:
- The Core 1 loop maintained its **2-second sampling cadence** consistently without stalling while background tasks dispatched alerts and cloud logs on Core 0.
- Triggering flame, gas, and high-temperature conditions updated the Netlify dashboard in real time and delivered Telegram alerts while respecting the `30 s` and `60 s` cooldown windows.
- `60 s` historical entries wrote cleanly with accurate `Europe/Istanbul` / NTP timestamps to both Firebase RTDB (`/history`) and Google Sheets, and boot-time OTA updates pulled and flashed new releases directly from GitHub.

### What I Would Change in V2
1. **Guard shared Firebase client state across cores:** Right now, a single global `FirebaseData fbdo` object handles `/sensor` updates on Core 1 (`2 s`) and `/history` appends inside `LoggingTask` on Core 0 (`60 s`). Protecting `fbdo` with a FreeRTOS mutex — or moving all Firebase writes into a single Core-0 task — would remove any risk of concurrent TLS buffer access when the two intervals overlap.
2. **Pin TLS root certificates (`setCACert`):** Prototype connections currently call `client.setInsecure()` to skip CA bundle management; pinning root certificates is essential before trusting remote OTA binaries outside a controlled repo.
3. **Add an offline local alarm:** Adding a piezo buzzer (or the GSM module I originally priced out) would ensure an audible room alert even if home Wi-Fi goes down during an electrical fault.

---

## Bottom Navigation

- **Next Case Study:** `Ball Balancing Robot (STM32 Real-Time PID Firmware) →` (`/projects/ball-balancing`)
- **Secondary Action:** `Get in Touch` (`/#contact`)
