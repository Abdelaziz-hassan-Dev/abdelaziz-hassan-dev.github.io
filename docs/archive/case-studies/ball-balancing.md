# Case Study 2: Ball Balancing Robot (STM32 Control Firmware)

> **Archive Notice:** Historical Week 2 case-study draft. Live published case studies are in [`src/content/projects/en/ball-balancing.mdx`](../../../src/content/projects/en/ball-balancing.mdx) and [`src/content/projects/tr/ball-balancing.mdx`](../../../src/content/projects/tr/ball-balancing.mdx).
> **Route:** `/projects/ball-balancing`
> **References:** [`requirements.md`](../../requirements.md) (§6.1, §11), [`design-system.md`](../../design-system.md) (§5.C), [`wireframes.md`](../../wireframes.md) (§3–§4), [`home-copy.md`](../home-copy.md) (§3.2)
> **Status:** ✅ Approved (2026-12-08)

---

## Header & Quick Specs Bar

- **Back Link:** `← Back to Projects` (`/#projects`)
- **Meta:** `Team Project · Firmware · 09/2025 – 10/2025`
- **Title (`H1`):** Ball Balancing Robot
- **Lead Summary:**
  > Real-time STM32F103 (`C` / `HAL`) firmware for a three-servo balancing platform: parses live `(X, Y)` ball coordinates over `USB CDC`, executes `2`-axis PID control and `3-RPS` inverse kinematics in C, and drives `50 Hz` hardware `PWM` with a `500 ms` ball-loss failsafe. Placed 2nd overall in the Nwat-Alnahda capstone competition.

### Quick Specs Bar (4 Columns)

| My Role | Hardware / MCU | Core Stack | Links |
| :--- | :--- | :--- | :--- |
| Embedded Firmware Engineer (Team of 5) | STM32F103C8T6 (Blue Pill), 3× Hobby Servos, ST-LINK V2 | C, STM32 HAL, TIM2 Hardware PWM, USB CDC, PID & Inverse Kinematics (C Port) | [GitHub Repo ↗](https://github.com/Abdelaziz-hassan-Dev/Ball_Balancing_Robot) · [Watch Demo ↓](#results) |

### Hero Visual
- **Asset:** `assets/projects/ball-balancing/hero.jpg`
- **Caption:** `Three-servo balancing platform during live bench testing alongside the laptop OpenCV ball-tracking feed.`

---

## 1. Problem & Scope

We built this robot in `09/2025 – 10/2025` as the final capstone competition project for the **Nwat-Alnahda** Embedded Systems training program. The goal was to keep a ping-pong ball balanced at the center of a tilting circular plate driven by three servo-actuated legs (`3-RPS` parallel mechanism), and bring it back to center whenever pushed off balance.

This was a **5-member multidisciplinary team project** — and my first real experience integrating embedded firmware with teammates working in completely different domains. To be clear about who built what:

- **STM32 Control Firmware (`1` member — Abdelaziz Hassan):** I owned the entire microcontroller subsystem on the `STM32F103C8T6` (Blue Pill), from receiving raw serial bytes over USB to moving the three servo motors. That included clock and peripheral configuration in `STM32CubeIDE`, `USB CDC` packet reception and parsing, translating the control team's mathematical equations into C, calibrating physical servo neutral offsets and safety limits, generating `50 Hz` hardware `PWM`, and handling ball-loss recovery.
- **Control & Kinematics Modeling (`2` teammates):** Derived and simulated the `2`-axis PID controller, gain constants, and `3-RPS` inverse kinematics equations in **MATLAB**, and handed over the mathematical formulas for firmware implementation.
- **Computer Vision & Mechanical Assembly (`2` teammates):** Built the Python/OpenCV overhead camera script that tracks the orange ball, and fabricated and assembled the physical three-servo platform and linkages.

### Subsystem Interface Contract
My boundary with the rest of the system was a simple serial contract agreed with the computer-vision teammate:
- The laptop streams newline-terminated ASCII coordinates (`"X,Y\n"`) over USB virtual COM port for a `640 × 480` camera frame (`Xsetpoint = 320`, `Ysetpoint = 240`).
- Coordinates of `0,0` indicate no ball is visible and are ignored by the control math.
- If more than `500 ms` passes without a valid ball packet, the STM32 automatically returns all three servos to their flat neutral angles.

---

## 2. System Architecture

- **Diagram Asset:** `assets/projects/ball-balancing/code-logic.jpg`
- **Diagram Caption:** `Firmware execution flow from startup neutral calibration through USB CDC packet validation, angle computation, and the 0.5 s ball-loss failsafe.`

On the `STM32F103C8T6`, the firmware runs as a bare-metal event-driven C loop backed by USB and timer peripherals:

1. **Clock Tree & Startup Baseline (`main.c`):** An `8 MHz` external crystal (`HSE`) feeds the PLL (`×9`) to run `SYSCLK` at `72 MHz`, with a `1.5` prescaler supplying the exact `48 MHz` clock required by Full-Speed USB. On boot, `Machine_init` loads the measured physical linkage geometry (`d = 5.70 cm` base radius, `e = 8.50 cm` plate radius, `f = 3.10 cm` lower horn, `g = 9.90 cm` upper pushrod, baseline height `Hz = 10.25 cm`), pre-computes flat-plate reference angles (`theta0A`, `theta0B`, `theta0C`), and parks the plate level.
2. **Interrupt-Driven `USB CDC` Reception (`usbd_cdc_if.c`):** Whenever a USB OUT packet arrives from the PC, the middleware invokes `CDC_Receive_FS`. The callback appends incoming bytes into a shared `16`-byte volatile buffer until it sees `'\n'`, null-terminates the string, resets the write index, and sets `datareceived = 1`.
3. **C Control & `3-RPS` Kinematics Pass (`Control_Functions.c`):** Inside `while (1)`, `main.c` checks `datareceived` and parses `"%d,%d"` via `sscanf`. For valid non-zero coordinates:
   - `PID_compute(Xpos, Ypos)` computes the `X` and `Y` error from `(320, 240)` using the MATLAB-modeled constants and clamps the desired plate slope to `±maxSlope` (`±0.6`).
   - `moveTo(...)` passes the desired surface normal vector into `Machine_theta` for legs `A`, `B`, and `C` (spaced `120°` apart), converting geometric linkage angles from radians to degrees and mapping the delta `(theta - theta0)` onto each servo's calibrated neutral angle.
4. **`50 Hz` Hardware `PWM` & Failsafe (`TIM2`):** `TIM2` divides the `72 MHz` timer clock by `72` (`Prescaler = 72 - 1`) for a `1 µs` tick resolution and counts to `20000 - 1` for a `20 ms` (`50 Hz`) servo period across Channels `1`, `2`, and `4`. `ServoControl` maps `[0°, 180°]` to `[500 µs, 2500 µs]` compare register values via `__HAL_TIM_SET_COMPARE`. Whenever `HAL_GetTick() - timelapsed > 500`, the loop resets all three channels to neutral.

---

## 3. Key Engineering Decisions

### Native `USB CDC` Over an External `UART` Adapter
We initially tried linking the microcontroller to the laptop over `UART`, which ran into hardware adapter issues. Since the board had to stay connected to the laptop running the camera script anyway, switching to the Blue Pill's native Full-Speed **`USB CDC`** interface solved both problems at once: one Micro-USB cable handled direct, low-latency coordinate streaming into `usbd_cdc_if.c` with no external USB-to-serial dongle in the loop.

### Firmware Calibration & Clamping for Low-Cost Hobby Servos
The three servos we bought from the local market were inexpensive hobby units with noticeable mechanical variance and center-point tolerances. Commanding `90°` across all three legs left the plate visibly skewed. Instead of repeatedly dismantling the horn linkages, I absorbed the mechanical tolerances in `shared_variables.c`:
- Calibrated a separate flat neutral angle for each motor (`servoNeutralA = 74°`, `servoNeutralB = 97°`, `servoNeutralC = 83°`).
- Applied the inverse-kinematics delta `round(theta - theta0)` relative to each motor's individual neutral reference.
- Clamped every final command to `[20°, 160°]` (`servoMin`, `servoMax`) so an aggressive tilt command could never stall a servo against a hard mechanical stop.

### Separating Control Modules From `STM32CubeIDE` Boilerplate
`STM32CubeIDE` generates heavy initialization boilerplate in `main.c`, and regenerating peripheral code from `.ioc` wipes anything placed outside designated `USER CODE` blocks. To keep the project manageable and fast to edit, I split the firmware into dedicated single-purpose files:
- `Control_Functions.c` / `.h` — all math, kinematics, clamping, and `TIM2` compare updates.
- `shared_variables.c` / `.h` — all physical dimensions, calibration constants, PID state arrays, and volatile USB flags.
- `main.c` — peripheral startup and a clean ~25-line event loop.

---

## 4. Challenges & Debugging

### 1. Three Days Chasing a Silent Cross-Team USB Protocol Mismatch
- **Symptom:** When we first connected the laptop vision script to the STM32, the platform refused to react to camera coordinates at all.
- **Root Cause:** Working in a team across unfamiliar disciplines meant small interface assumptions went unspoken. I spent three full days debugging my STM32 `USB CDC` stack and receive callback assuming the firmware was dropping packets — until we inspected the exact string leaving the Python script and found a minor formatting mismatch (an extra space / deviation from the agreed `"%d,%d\n"` packet format) that caused `sscanf` to fail silently on every frame.
- **Fix:** Aligned the exact byte-level string format with the vision teammate, after which packets parsed immediately. It taught me a permanent lesson for team integration: always inspect raw wire bytes at the boundary first before debugging one side in isolation.

### 2. Porting MATLAB Kinematics to C When the Platform Refused to Move
- **Symptom:** After translating the control and mechanics teammates' inverse kinematics formulas into `Control_Functions.c`, the code compiled cleanly and ran without crashing, yet the servos stayed completely motionless.
- **Root Cause:** Because mechanical kinematics was outside my background, a subtle angle-representation detail around `theta` (`Machine_theta`'s geometric output in radians/degrees relative to the startup baseline `theta0`) got lost in translation between MATLAB notation and `<math.h>` C functions, producing zero effective servo delta.
- **Fix:** Sat down directly with the control teammates to trace sample inputs through their MATLAB equations against my C variables step by step, fixed the `theta` / `theta0` baseline offset and radian-to-degree scaling (`180.0 / M_PI`), and brought all three legs to life.

### 3. First Real Bare-Metal System in `STM32CubeIDE`
- **Symptom:** Moving from small training exercises to configuring an external `72 MHz` PLL clock tree, `48 MHz` USB Device middleware, and three `TIM2` PWM channels together in `STM32CubeIDE` had a steep initial learning curve.
- **Fix:** Kept peripheral generation cleanly isolated from hand-written modules (`Control_Functions.c`, `shared_variables.c`) and restricted middleware edits in `usbd_cdc_if.c` strictly to the `6`-line `CDC_Receive_FS` newline handler.

---

## 5. Results & Role {#results}

- **Media Assets:**
  1. **Live Balancing Demo Video:** `assets/projects/ball-balancing/demo.mp4`
     - **Caption:** `Real-time balancing test: the STM32 firmware centers the ball and recovers after manual pushes.`
  2. **Team & Hardware Photo:** `assets/projects/ball-balancing/with-project.jpeg` *(teammate consent confirmed)*
     - **Caption:** `Our 5-member capstone team with the finished robot (STM32 firmware by Abdelaziz Hassan; MATLAB control modeling, OpenCV vision, and mechanics by teammates).`
  3. **Competition Award Photo:** `assets/projects/ball-balancing/certificate.jpeg` *(teammate consent confirmed)*
     - **Caption:** `Receiving completion certificates at the Nwat-Alnahda Embedded Systems capstone competition, where our project placed 2nd overall.`

### Competition Outcome
In the final capstone evaluation, the integrated platform held the ball stable around the center setpoint, recovered reliably from manual disturbances, and returned cleanly to neutral whenever the ball was removed. Out of all competing teams in the Nwat-Alnahda training program, our robot won **2nd Place overall**, missing 1st place by a narrow margin.

### What I Would Improve in V2 (Firmware Scope)
1. **Bounds-checked double-buffering on `USB CDC` reception:** Right now `CDC_Receive_FS` writes incoming bytes directly into `buffer[i++]` (`16` bytes) until `'\n'` arrives, while `main.c` reads and `memset`s that same buffer. Adding an explicit bounds check (`i < buffer_size - 1`) and copying completed lines into a separate parse buffer before `sscanf` would guard against buffer overflows on malformed serial input and eliminate any interrupt-to-main race window.
2. **Measure real frame `dt` instead of assuming a fixed `20 ms` period:** `PID_compute` currently uses a constant `LOOP_PERIOD_S = 0.02f` whenever a USB packet arrives; measuring actual elapsed milliseconds between packets via `HAL_GetTick()` would keep derivative calculations accurate even when laptop camera frame rate fluctuates.

---

## Bottom Navigation

- **Next Case Study:** `IoT Fire, Gas & Temperature Monitoring Module (ESP32 & FreeRTOS) →` (`/projects/fire-monitoring`)
- **Secondary Action:** `Get in Touch` (`/#contact`)
