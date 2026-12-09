import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Inter Variable"',
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono Variable"',
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      colors: {
        page: 'var(--bg-primary)',
        header: 'var(--bg-header)',
        card: 'var(--bg-card)',
        surface: {
          DEFAULT: 'var(--bg-surface)',
          hover: 'var(--bg-surface-hover)',
        },
        ink: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        line: {
          subtle: 'var(--border-subtle)',
          hover: 'var(--border-hover)',
        },
        accent: {
          DEFAULT: 'var(--accent-primary)',
          text: 'var(--accent-text)',
          soft: 'var(--accent-soft-bg)',
          'soft-hover': 'var(--accent-soft-bg-hover)',
          border: 'var(--accent-soft-border)',
          'border-hover': 'var(--accent-soft-border-hover)',
        },
        cta: {
          DEFAULT: 'var(--cta-primary-bg)',
          hover: 'var(--cta-primary-hover)',
          ink: 'var(--cta-primary-text)',
        },
      },
    },
  },
  plugins: [typography],
};
