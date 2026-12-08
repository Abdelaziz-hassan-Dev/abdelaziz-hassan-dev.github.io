/**
 * Approved V1 Site Content — Single Source of Truth
 * Verbatim match with `content/home_copy.md` and `01_requirements.md` (§5, §6).
 */

export const siteMeta = {
  owner: 'Abdelaziz Hassan',
  wordmark: 'abdelaziz',
  roleTitle: 'Embedded Systems & IoT Engineer',
  siteTitle: 'Abdelaziz Hassan — Embedded Systems & IoT Engineer',
  description:
    'Embedded Systems & IoT Engineer based in Istanbul. Real-time firmware on STM32 and ESP32 with FreeRTOS, HTTPS OTA updates, PID control, and cloud telemetry.',
  siteUrl: 'https://abdelaziz-hassan-dev.github.io',
  email: 'abdelaziz.hassan.846@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abdelaziz-hassan-5b58b0216/',
  github: 'https://github.com/Abdelaziz-hassan-Dev',
  cvUrl: '/cv.pdf',
} as const;

export const heroContent = {
  headline: "Hi, I'm Abdelaziz Hassan.",
  subtitle: 'Embedded Systems & IoT Engineer.',
  bio: 'I like working where software meets hardware: writing code and watching it move something real. I built an ESP32 fire-monitoring module end to end on FreeRTOS, and wrote the real-time control firmware for a team-built ball-balancing robot on STM32. Computer Engineering graduate (2026), based in Istanbul.',
  portraitPath: 'assets/profile/portrait.jpg',
  portraitAlt: 'Abdelaziz Hassan — Embedded Systems & IoT Engineer',
} as const;

export interface HighlightItem {
  label: string;
  title: string;
  detail: string;
}

export const highlights: HighlightItem[] = [
  {
    label: 'Education',
    title: 'B.Sc. Computer Engineering',
    detail: 'Altınbaş University',
  },
  {
    label: 'Core Focus',
    title: 'Real-Time Firmware',
    detail: 'STM32, ESP32 & FreeRTOS',
  },
  {
    label: 'Leadership',
    title: 'Team Leader',
    detail: 'Teknofest UAV (6 members)',
  },
  {
    label: 'Recognition',
    title: 'Academic Excellence',
    detail: 'İlim Talebesi Vakfı',
  },
];

export const earlierWork = {
  dates: '10/2024 – 01/2025',
  title: 'Real-Time Color Recognition',
  summary:
    'An early Arduino Uno project using a TCS3200 sensor with a calibration mode, displaying detected colors on an I2C LCD and reproducing them on an RGB LED.',
  techPills: ['Arduino Uno', 'C++', 'TCS3200', 'I2C', 'PWM'],
  githubUrl: 'https://github.com/Abdelaziz-hassan-Dev/Color_Sensor_Project',
  thumbnailPath: 'assets/projects/color-sensor/hero.jpg',
  thumbnailAlt:
    'Arduino Uno wired with a TCS3200 color sensor and an I2C LCD reading Color Sensor Ready',
} as const;

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  summary?: string;
}

export const timelineEntries: TimelineEntry[] = [
  {
    period: '02/2026 – 05/2026',
    role: 'Team Leader',
    organization: 'Teknofest Rotary-Wing UAV Competition',
    summary:
      'Led a 6-member team through the preliminary design phase of an autonomous rotary-wing UAV; conducted a flight-controller trade-off study and validated mission logic in PX4 and Gazebo SITL.',
  },
  {
    period: '08/2025 – 10/2025',
    role: 'Embedded Systems Trainee',
    organization: 'Nwat-Alnahda',
    summary:
      'Completed intensive STM32 firmware training covering interrupts, hardware timers, PWM, UART, and USB CDC communication.',
  },
  {
    period: '08/2025',
    role: 'Academic Excellence Recognition',
    organization: 'İlim Talebesi Vakfı',
    summary: 'Recognized for academic performance among university students in Istanbul.',
  },
  {
    period: '2022 – 2026',
    role: 'B.Sc. in Computer Engineering',
    organization: 'Altınbaş University, Istanbul',
  },
  {
    period: '06/2023 – 09/2023',
    role: 'Freelance Data Analyst',
    organization: 'Upwork',
    summary: 'Delivered client spreadsheets, dashboards, and forecasting models in Excel.',
  },
];

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Embedded Systems',
    skills: [
      'C',
      'C++',
      'FreeRTOS',
      'STM32 (HAL)',
      'ESP32',
      'UART',
      'I2C',
      'PWM',
      'USB CDC',
      'OTA',
    ],
  },
  {
    title: 'IoT & Cloud',
    skills: [
      'Firebase RTDB',
      'Telegram Bot API',
      'Google Sheets / Apps Script',
      'Web Dashboards',
    ],
  },
  {
    title: 'Tools',
    skills: ['Git / GitHub', 'PlatformIO', 'STM32CubeIDE', 'VS Code', 'Linux'],
  },
];
