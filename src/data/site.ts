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
    title: 'Team & Software Lead',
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

export interface FeaturedExperienceBullet {
  label: string;
  text: string;
}

export interface FeaturedExperience {
  period: string;
  meta: string;
  role: string;
  organization: string;
  summary: string;
  bullets: FeaturedExperienceBullet[];
  pills: string[];
  visual: {
    src: string;
    alt: string;
    caption: string;
  };
}

export const featuredExperience: FeaturedExperience = {
  period: '02/2026 – 05/2026',
  meta: 'Preliminary Design & Simulation · Team of 6 · 02/2026 – 05/2026',
  role: 'Team Leader & Software Lead',
  organization: 'Teknofest Rotary-Wing UAV Competition',
  summary:
    'Led a 6-member multidisciplinary team through the Preliminary Design Report (PDR) phase of an autonomous rotary-wing UAV. Although the team did not advance to the flight finals, the submitted PDR scored 8/10 on the software section and earned near-full marks across the project timetable, equipment plan, and team-structure sections.',
  bullets: [
    {
      label: 'Software, Algorithms & Simulation (8/10 PDR)',
      text: 'Led the software sub-team, contributed to algorithm selection and hardware–software compatibility trade-offs (flight controller and onboard stack), and validated takeoff and waypoint mission logic in PX4, Gazebo Sim, and QGroundControl SITL.',
    },
    {
      label: 'Long-Horizon Project Planning',
      text: 'Built a 3–4 month forward timetable, equipment/BOM plan, and team organization diagram — a planning discipline that directly shaped how I scope and execute subsequent engineering projects.',
    },
    {
      label: 'Cross-Background Leadership',
      text: 'Coordinated 6 members from diverse backgrounds, aligned deliverables across sub-teams, and maintained strict adherence to competition deadlines.',
    },
  ],
  pills: [
    'Team & Software Lead',
    'PDR: 8/10 Software',
    'PX4 & Gazebo SITL',
    'QGroundControl',
    'Hardware–Software Trade-off',
    '3–4 Month Roadmapping',
  ],
  visual: {
    src: 'assets/experience/teknofest-sitl.png',
    alt: 'Ubuntu Linux desktop running PX4 Autopilot SITL takeoff terminal, Gazebo Sim 3D quadcopter world, default.sdf physics config, and QGroundControl live mission telemetry',
    caption: 'PX4 SITL, Gazebo Sim (x500_0) & QGroundControl mission validation',
  },
};

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  summary?: string;
}

export const timelineEntries: TimelineEntry[] = [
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
