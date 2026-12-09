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
  siteRepoUrl: 'https://github.com/Abdelaziz-hassan-Dev/abdelaziz-hassan-dev.github.io',
  cvUrl: '/cv.pdf',
} as const;

export const heroContent = {
  headline: "Hi, I'm Abdelaziz Hassan.",
  subtitle: 'Embedded Systems & IoT Engineer.',
  bio: 'I like working where software meets hardware: writing code and watching it move something real. From solo prototypes to competition-tested team builds, I design real-time firmware and connected systems across STM32 and ESP32. Computer Engineering graduate (2026), based in Istanbul.',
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
  summary?: string;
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
  bullets: [
    {
      label: 'Team Leadership',
      text: 'Led a 6-member team from diverse backgrounds through the Preliminary Design Report (PDR) phase on strict deadlines.',
    },
    {
      label: 'Software & Simulation (8/10 PDR)',
      text: 'Led the software sub-team on algorithm selection, hardware–software trade-offs, and PX4 / Gazebo / QGroundControl SITL validation.',
    },
    {
      label: 'Project Planning (Near-Full Marks)',
      text: 'Built the 3–4 month roadmap, equipment plan, and team diagram — a habit I now apply across all projects.',
    },
  ],
  pills: [
    'Team & Software Lead',
    'PDR: 8/10 Software',
    'PX4 / Gazebo SITL',
    'Project Planning',
  ],
  visual: {
    src: 'assets/experience/teknofest-sitl.jpg',
    alt: 'Ubuntu Linux desktop running PX4 Autopilot SITL takeoff terminal, Gazebo Sim 3D quadcopter world, default.sdf physics config, and QGroundControl live mission telemetry',
    caption: 'PX4 SITL, Gazebo Sim (x500_0) & QGroundControl mission validation',
  },
};

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  summary?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: 'center' | 'top';
  link?: {
    href: string;
    label: string;
  };
}

export const timelineEntries: TimelineEntry[] = [
  {
    period: '08/2025 – 10/2025',
    role: 'Embedded Systems Trainee',
    organization: 'Nwat-Alnahda',
    summary:
      'Completed intensive STM32 firmware training covering interrupts, hardware timers, PWM, UART, and USB CDC communication.',
    image: 'assets/experience/nwat-alnahda.jpg',
    imageAlt: 'Nwat-Alnahda Embedded Systems training cohort holding completion certificates',
    imagePosition: 'top',
  },
  {
    period: '08/2025',
    role: 'Academic Excellence Recognition',
    organization: 'İlim Talebesi Vakfı',
    summary: 'Recognized for academic performance among university students in Istanbul.',
    image: 'assets/experience/award.jpg',
    imageAlt: 'Abdelaziz Hassan receiving the Academic Excellence certificate from İlim Talebesi Vakfı in 2025',
    imagePosition: 'top',
  },
  {
    period: '2022 – 2026',
    role: 'B.Sc. in Computer Engineering',
    organization: 'Altınbaş University, Istanbul',
    image: 'assets/experience/graduation.jpg',
    imageAlt: 'Abdelaziz Hassan in Altınbaş University graduation gown holding his diploma',
    imagePosition: 'top',
  },
  {
    period: '06/2023 – 09/2023',
    role: 'Freelance Data Analyst',
    organization: 'Upwork',
    summary: 'Delivered client spreadsheets, dashboards, and forecasting models in Excel.',
    image: 'assets/experience/upwork.jpg',
    imageAlt: 'Verified Upwork freelancer profile showing 5 completed jobs, 5/5 client feedback, and Excel analytics portfolio',
    imagePosition: 'top',
    link: {
      href: 'https://www.upwork.com/freelancers/~0107ac785ac0292b5d',
      label: 'Upwork Profile',
    },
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
    title: 'Tools & Workflow',
    skills: [
      'Git / GitHub',
      'GitHub Actions (CI/CD)',
      'PlatformIO',
      'STM32CubeIDE',
      'VS Code',
      'Linux',
      'AI Coding Agents',
    ],
  },
];
