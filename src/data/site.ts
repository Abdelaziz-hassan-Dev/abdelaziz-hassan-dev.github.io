import type { Lang } from '../i18n/ui';

/**
 * Approved Site Content — Single Source of Truth (EN + TR)
 * Verbatim match with `content/home_copy.md`, `content/tr_review.md`, and `01_requirements.md` (§5, §6).
 */

export interface SiteMeta {
  owner: string;
  wordmark: string;
  roleTitle: string;
  siteTitle: string;
  description: string;
  siteUrl: string;
  email: string;
  linkedin: string;
  github: string;
  siteRepoUrl: string;
  cvUrl: string;
}

export interface HeroContent {
  headline: string;
  subtitle: string;
  bio: string;
  portraitPath: string;
  portraitAlt: string;
}

export interface HighlightItem {
  label: string;
  title: string;
  detail: string;
}

export interface EarlierWorkItem {
  dates: string;
  title: string;
  summary: string;
  techPills: string[];
  githubUrl: string;
  thumbnailPath: string;
  thumbnailAlt: string;
}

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

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface LocalizedSiteData {
  siteMeta: SiteMeta;
  heroContent: HeroContent;
  highlights: HighlightItem[];
  earlierWork: EarlierWorkItem;
  featuredExperience: FeaturedExperience;
  timelineEntries: TimelineEntry[];
  skillCategories: SkillCategory[];
}

const sharedMeta = {
  owner: 'Abdelaziz Hassan',
  wordmark: 'abdelaziz',
  siteUrl: 'https://abdelaziz-hassan-dev.github.io',
  email: 'abdelaziz.hassan.846@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abdelaziz-hassan-5b58b0216/',
  github: 'https://github.com/Abdelaziz-hassan-Dev',
  siteRepoUrl: 'https://github.com/Abdelaziz-hassan-Dev/abdelaziz-hassan-dev.github.io',
  cvUrl: '/cv.pdf',
} as const;

const siteDataByLang: Record<Lang, LocalizedSiteData> = {
  en: {
    siteMeta: {
      ...sharedMeta,
      roleTitle: 'Embedded Systems & IoT Engineer',
      siteTitle: 'Abdelaziz Hassan — Embedded Systems & IoT Engineer',
      description:
        'Embedded Systems & IoT Engineer based in Istanbul. Real-time firmware on STM32 and ESP32 with FreeRTOS, HTTPS OTA updates, PID control, and cloud telemetry.',
    },
    heroContent: {
      headline: "Hi, I'm Abdelaziz Hassan.",
      subtitle: 'Embedded Systems & IoT Engineer.',
      bio: 'I like working where software meets hardware: writing code and watching it move something real. From solo prototypes to competition-tested team builds, I design real-time firmware and connected systems across STM32 and ESP32. Computer Engineering graduate (2026), based in Istanbul.',
      portraitPath: 'assets/profile/portrait.jpg',
      portraitAlt: 'Abdelaziz Hassan — Embedded Systems & IoT Engineer',
    },
    highlights: [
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
    ],
    earlierWork: {
      dates: '10/2024 – 01/2025',
      title: 'Real-Time Color Recognition',
      summary:
        'An early Arduino Uno project using a TCS3200 sensor with a calibration mode, displaying detected colors on an I2C LCD and reproducing them on an RGB LED.',
      techPills: ['Arduino Uno', 'C++', 'TCS3200', 'I2C', 'PWM'],
      githubUrl: 'https://github.com/Abdelaziz-hassan-Dev/Color_Sensor_Project',
      thumbnailPath: 'assets/projects/color-sensor/hero.jpg',
      thumbnailAlt:
        'Arduino Uno wired with a TCS3200 color sensor and an I2C LCD reading Color Sensor Ready',
    },
    featuredExperience: {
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
    },
    timelineEntries: [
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
        imageAlt:
          'Abdelaziz Hassan receiving the Academic Excellence certificate from İlim Talebesi Vakfı in 2025',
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
        imageAlt:
          'Verified Upwork freelancer profile showing 5 completed jobs, 5/5 client feedback, and Excel analytics portfolio',
        imagePosition: 'top',
        link: {
          href: 'https://www.upwork.com/freelancers/~0107ac785ac0292b5d',
          label: 'Upwork Profile',
        },
      },
    ],
    skillCategories: [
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
    ],
  },
  tr: {
    siteMeta: {
      ...sharedMeta,
      roleTitle: 'Gömülü Sistemler & IoT Mühendisi',
      siteTitle: 'Abdelaziz Hassan — Gömülü Sistemler & IoT Mühendisi',
      description:
        'İstanbul’da yaşayan Gömülü Sistemler ve IoT Mühendisi. STM32 ve ESP32 üzerinde FreeRTOS, HTTPS OTA güncellemeleri, PID kontrolü ve bulut telemetrisiyle gerçek zamanlı firmware geliştirme.',
    },
    heroContent: {
      headline: 'Merhaba, ben Abdelaziz Hassan.',
      subtitle: 'Gömülü Sistemler & IoT Mühendisi.',
      bio: 'Yazılımın donanımla buluştuğu yerde çalışmayı seviyorum: kod yazıp gerçek dünyada bir şeyi hareket ettirdiğini görmek bana heyecan veriyor. Bireysel prototiplerden yarışma ortamında test edilmiş ekip projelerine kadar STM32 ve ESP32 üzerinde gerçek zamanlı firmware ve bağlantılı sistemler geliştiriyorum. Bilgisayar Mühendisliği mezunu (2026), İstanbul.',
      portraitPath: 'assets/profile/portrait.jpg',
      portraitAlt: 'Abdelaziz Hassan — Gömülü Sistemler & IoT Mühendisi',
    },
    highlights: [
      {
        label: 'Eğitim',
        title: 'Bilgisayar Mühendisliği (Lisans)',
        detail: 'Altınbaş Üniversitesi',
      },
      {
        label: 'Odak Alanı',
        title: 'Gerçek Zamanlı Firmware',
        detail: 'STM32, ESP32 & FreeRTOS',
      },
      {
        label: 'Liderlik',
        title: 'Takım & Yazılım Lideri',
        detail: 'Teknofest İHA (6 kişi)',
      },
    ],
    earlierWork: {
      dates: '10/2024 – 01/2025',
      title: 'Gerçek Zamanlı Renk Tanıma',
      summary:
        'Kalibrasyon moduna sahip TCS3200 sensörüyle geliştirilen erken dönem Arduino Uno projesi; algılanan renkleri I2C LCD ekranda gösterir ve RGB LED ile yeniden üretir.',
      techPills: ['Arduino Uno', 'C++', 'TCS3200', 'I2C', 'PWM'],
      githubUrl: 'https://github.com/Abdelaziz-hassan-Dev/Color_Sensor_Project',
      thumbnailPath: 'assets/projects/color-sensor/hero.jpg',
      thumbnailAlt:
        'TCS3200 renk sensörü ve üzerinde Color Sensor Ready yazan I2C LCD bağlı Arduino Uno devresi',
    },
    featuredExperience: {
      period: '02/2026 – 05/2026',
      meta: 'Ön Tasarım & Simülasyon · 6 Kişilik Ekip · 02/2026 – 05/2026',
      role: 'Takım Lideri & Yazılım Lideri',
      organization: 'Teknofest Döner Kanatlı İHA Yarışması',
      bullets: [
        {
          label: 'Takım Liderliği',
          text: 'Farklı alanlardan 6 kişilik ekibi sıkı teslim tarihleri altında Ön Tasarım Raporu (ÖTR / PDR) aşamasında yönettim.',
        },
        {
          label: 'Yazılım & Simülasyon (ÖTR Yazılım: 8/10)',
          text: 'Algoritma seçimi, donanım–yazılım uyumluluk değerlendirmeleri ve PX4 / Gazebo / QGroundControl SITL doğrulama sürecinde yazılım alt ekibine liderlik ettim.',
        },
        {
          label: 'Proje Planlama (Tam Puana Yakın)',
          text: '3–4 aylık proje takvimini, ekipman planını ve ekip organizasyon şemasını hazırladım — bugün tüm projelerimde sürdürdüğüm bir disiplin.',
        },
      ],
      pills: [
        'Takım & Yazılım Lideri',
        'ÖTR: 8/10 Yazılım',
        'PX4 / Gazebo SITL',
        'Proje Planlama',
      ],
      visual: {
        src: 'assets/experience/teknofest-sitl.jpg',
        alt: 'PX4 Autopilot SITL kalkış terminali, Gazebo Sim 3D drone simülasyonu, default.sdf fizik ayarları ve QGroundControl canlı görev telemetrisini gösteren Ubuntu Linux ekranı',
        caption: 'PX4 SITL, Gazebo Sim (x500_0) ve QGroundControl görev doğrulaması',
      },
    },
    timelineEntries: [
      {
        period: '08/2025 – 10/2025',
        role: 'Gömülü Sistemler Kursiyeri',
        organization: 'Nwat-Alnahda',
        summary:
          'Kesme (interrupt), donanım zamanlayıcıları (timer), PWM, UART ve USB CDC haberleşmesini kapsayan yoğun STM32 firmware eğitimini tamamladım.',
        image: 'assets/experience/nwat-alnahda.jpg',
        imageAlt: 'Tamamlama sertifikalarıyla Nwat-Alnahda Gömülü Sistemler eğitim grubu',
        imagePosition: 'top',
      },
      {
        period: '08/2025',
        role: 'Akademik Başarı Ödülü',
        organization: 'İlim Talebesi Vakfı',
        summary: 'İstanbul’daki üniversite öğrencileri arasında akademik başarı nedeniyle ödüle layık görüldüm.',
        image: 'assets/experience/award.jpg',
        imageAlt: 'Abdelaziz Hassan, 2025 yılında İlim Talebesi Vakfı’ndan Akademik Başarı belgesini alırken',
        imagePosition: 'top',
      },
      {
        period: '2022 – 2026',
        role: 'Bilgisayar Mühendisliği (Lisans)',
        organization: 'Altınbaş Üniversitesi, İstanbul',
        image: 'assets/experience/graduation.jpg',
        imageAlt: 'Abdelaziz Hassan, Altınbaş Üniversitesi mezuniyet cübbesi ve diplomasıyla',
        imagePosition: 'top',
      },
      {
        period: '06/2023 – 09/2023',
        role: 'Freelance Veri Analisti',
        organization: 'Upwork',
        summary: 'Müşteriler için Excel tabanlı çalışma tabloları, panolar ve tahmin modelleri teslim ettim.',
        image: 'assets/experience/upwork.jpg',
        imageAlt:
          '5 tamamlanmış iş, 5/5 müşteri puanı ve Excel analiz portföyünü gösteren doğrulanmış Upwork profili',
        imagePosition: 'top',
        link: {
          href: 'https://www.upwork.com/freelancers/~0107ac785ac0292b5d',
          label: 'Upwork Profili',
        },
      },
    ],
    skillCategories: [
      {
        title: 'Gömülü Sistemler',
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
        title: 'IoT & Bulut',
        skills: [
          'Firebase RTDB',
          'Telegram Bot API',
          'Google Sheets / Apps Script',
          'Web Panoları',
        ],
      },
      {
        title: 'Araçlar & İş Akışı',
        skills: [
          'Git / GitHub',
          'GitHub Actions (CI/CD)',
          'PlatformIO',
          'STM32CubeIDE',
          'VS Code',
          'Linux',
          'AI Kodlama Ajanları',
        ],
      },
    ],
  },
};

export function getSiteData(lang: Lang = 'en'): LocalizedSiteData {
  return siteDataByLang[lang] ?? siteDataByLang.en;
}

// Default EN exports kept for compatibility
export const siteMeta = siteDataByLang.en.siteMeta;
export const heroContent = siteDataByLang.en.heroContent;
export const highlights = siteDataByLang.en.highlights;
export const earlierWork = siteDataByLang.en.earlierWork;
export const featuredExperience = siteDataByLang.en.featuredExperience;
export const timelineEntries = siteDataByLang.en.timelineEntries;
export const skillCategories = siteDataByLang.en.skillCategories;
