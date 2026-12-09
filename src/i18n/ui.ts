/**
 * i18n UI String Dictionary & Routing Helpers (01_requirements.md §4 & portfolio_design_system.md §1)
 * Active locales: English ('en', default at /) and Turkish ('tr', prefixed at /tr/).
 */
export const languages = {
  en: 'English',
  tr: 'Türkçe',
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
    'nav.switchLangLabel': 'TR',
    'nav.switchLangAria': 'Switch language to Turkish',
    'nav.homeAria': 'Abdelaziz Hassan — Home',

    'hero.viewProjects': 'View Projects',
    'hero.downloadCv': 'Download CV',

    'highlights.aria': 'Key Highlights',

    'projects.heading': 'Selected Projects',
    'projects.caseStudy': 'Full Project Details',
    'projects.github': 'GitHub',
    'projects.earlierWork': 'Earlier Work',
    'projects.techAria': 'Technologies used',

    'experience.heading': 'Experience & Education',
    'experience.areasAria': 'Key areas and tools',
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
    'caseStudy.quickSpecsAria': 'Project Quick Specifications',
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
  tr: {
    'nav.projects': 'Projeler',
    'nav.experience': 'Deneyim',
    'nav.skills': 'Yetenekler',
    'nav.contact': 'İletişim',
    'nav.menuToggle': 'Gezinme menüsünü aç/kapat',
    'nav.skipToContent': 'Ana içeriğe geç',
    'nav.themeToDark': 'Koyu temaya geç',
    'nav.themeToLight': 'Açık temaya geç',
    'nav.switchLangLabel': 'EN',
    'nav.switchLangAria': 'İngilizce sürüme geç',
    'nav.homeAria': 'Abdelaziz Hassan — Ana Sayfa',

    'hero.viewProjects': 'Projeleri İncele',
    'hero.downloadCv': 'CV İndir (EN)',

    'highlights.aria': 'Öne Çıkanlar',

    'projects.heading': 'Seçili Projeler',
    'projects.caseStudy': 'Tüm Proje Detayları',
    'projects.github': 'GitHub',
    'projects.earlierWork': 'Erken Dönem Çalışma',
    'projects.techAria': 'Kullanılan teknolojiler',

    'experience.heading': 'Deneyim & Eğitim',
    'experience.areasAria': 'Temel alanlar ve araçlar',
    'skills.heading': 'Teknik Yetkinlikler',

    'contact.heading': 'İletişime Geçin',
    'contact.subtext': 'İstanbul’dayım — bana en hızlı e-posta veya LinkedIn üzerinden ulaşabilirsiniz.',
    'contact.copy': 'Kopyala',
    'contact.copied': 'Kopyalandı!',
    'contact.copyAria': 'E-posta adresini panoya kopyala',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    'contact.downloadCv': 'CV İndir (EN)',

    'caseStudy.back': 'Projelere Dön',
    'caseStudy.quickSpecsAria': 'Proje Hızlı Özellikleri',
    'caseStudy.role': 'Rolüm',
    'caseStudy.hardware': 'Donanım / MCU',
    'caseStudy.stack': 'Temel Yığın',
    'caseStudy.links': 'Bağlantılar',
    'caseStudy.githubRepo': 'GitHub Reposu',
    'caseStudy.watchDemo': 'Demoyu İzle',
    'caseStudy.nextLabel': 'Sonraki Proje İncelemesi',
    'caseStudy.getInTouch': 'İletişime Geç',

    'footer.copyright': '© 2026 Abdelaziz Hassan · İstanbul, Türkiye',
    'footer.email': 'E-posta',
    'footer.cv': 'CV (EN)',
    'footer.colophon': 'Spec odaklı geliştirme (Antigravity) · Otomatik CI/CD',
    'footer.source': 'Kaynak Kod',
  },
} as const;

export function useTranslations(lang: Lang = defaultLang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Build a localized internal path or anchor link (e.g. '/projects/foo' -> '/tr/projects/foo') */
export function localizePath(lang: Lang, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return normalized;
  if (normalized === '/') return `/${lang}/`;
  if (normalized.startsWith('/#')) return `/${lang}${normalized}`;
  return `/${lang}${normalized}`;
}

/** Map the current page pathname to the equivalent page in the target language */
export function getAlternatePath(pathname: string, targetLang: Lang): string {
  // 404 pages map cleanly to the target language's home page
  if (pathname === '/404' || pathname === '/404/' || pathname === '/404.html') {
    return targetLang === defaultLang ? '/' : `/${targetLang}/`;
  }

  // Strip any existing '/tr' prefix to recover the base English path
  const stripped = pathname === '/tr' || pathname === '/tr/'
    ? '/'
    : pathname.startsWith('/tr/')
      ? pathname.slice(3)
      : pathname || '/';

  if (targetLang === defaultLang) return stripped;
  if (stripped === '/') return `/${targetLang}/`;
  return `/${targetLang}${stripped}`;
}
