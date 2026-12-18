const c = (v) => `rgb(var(--${v}) / <alpha-value>)`
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: { bg: c('bg'), surface: c('surface'), fg: c('fg'), muted: c('muted'), accent: c('accent'), accent2: c('accent2') },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], mono: ['JetBrains Mono', 'ui-monospace', 'monospace'] },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        blink: { '50%': { opacity: 0 } },
      },
      animation: { float: 'float 6s ease-in-out infinite', blink: 'blink 1s step-end infinite' },
    },
  },
  plugins: [],
}
