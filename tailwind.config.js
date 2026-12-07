/** @type {import('tailwindcss').Config} */
/**
 * TechWizi — Tailwind configuration
 * TASK-001 · Foundation
 * Used if/when a compiled Tailwind build is adopted (production CSS, REQ-082).
 * During development the Play CDN in index.html mirrors these tokens.
 */
module.exports = {
  content: [
    './*.html',
    './services/**/*.html',
    './projects/**/*.html',
    './assets/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#f97316',
          dark: '#ea580c',
          darker: '#c2410c',
          light: '#ffedd5',
        },
        ink: '#0f172a',
        slate: '#334155',
        muted: '#64748b',
        border: '#e2e8f0',
        cloud: '#f8fafc',
        surface: '#ffffff',
        bg: '#f8fafc',
        success: '#16a34a',
        error: '#dc2626',
        warning: '#d97706',
        info: '#0891b2',
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
