/**
 * i18n UI String Dictionary (01_requirements.md §4 & portfolio_design_system.md §1)
 * V1: English ('en') only.
 * V1.1: Add 'tr' keys here after native-speaker review and enable 'tr' in astro.config.mjs.
 */
export const languages = {
  en: 'English',
  // tr: 'Türkçe', // Deferred to V1.1
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'nav.menuToggle': 'Toggle navigation menu',
    'nav.skipToContent': 'Skip to main content',
    'nav.themeToDark': 'Switch to dark mode',
    'nav.themeToLight': 'Switch to light mode',

    'hero.viewProjects': 'View Projects',
    'hero.downloadCv': 'Download CV',

    'projects.heading': 'Selected Projects',
    'projects.caseStudy': 'Full Project Details',
    'projects.github': 'GitHub',
    'projects.earlierWork': 'Earlier Work',

    'experience.heading': 'Experience & Education',
    'skills.heading': 'Technical Skills',

    'contact.heading': 'Get in Touch',
    'contact.subtext': 'Based in Istanbul — easiest to reach by email or LinkedIn.',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied!',
    'contact.copyAria': 'Copy email address to clipboard',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    'contact.downloadCv': 'Download CV',

    'caseStudy.back': 'Back to Projects',
    'caseStudy.role': 'My Role',
    'caseStudy.hardware': 'Hardware / MCU',
    'caseStudy.stack': 'Core Stack',
    'caseStudy.links': 'Links',
    'caseStudy.githubRepo': 'GitHub Repo',
    'caseStudy.watchDemo': 'Watch Demo',
    'caseStudy.nextLabel': 'Next Case Study',
    'caseStudy.getInTouch': 'Get in Touch',

    'footer.copyright': '© 2026 Abdelaziz Hassan · Istanbul, Turkey',
    'footer.email': 'Email',
    'footer.cv': 'CV',
    'footer.colophon': 'Spec-driven build (Antigravity) · Automated CI/CD',
    'footer.source': 'Source',
  },
} as const;

export function useTranslations(lang: Lang = defaultLang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}
