/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--text) / <alpha-value>)',
        muted: 'rgb(var(--text-muted) / <alpha-value>)',
        page: 'rgb(var(--bg) / <alpha-value>)',
        'page-2': 'rgb(var(--bg-2) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        violet: 'rgb(var(--accent-2) / <alpha-value>)',
        magenta: 'rgb(var(--accent-3) / <alpha-value>)',
        lime: 'rgb(var(--lime) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces Variable', 'Georgia', 'Cambria', 'serif'],
        serif: ['Instrument Serif', 'Georgia', 'Cambria', 'serif'],
        grotesk: ['Bricolage Grotesque Variable', 'Inter Variable', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
        script: ['Caveat', 'Segoe Script', 'cursive'],
      },
      boxShadow: {
        glass:
          '0 1px 0 rgba(28, 24, 20, 0.04), 0 26px 60px -48px rgba(60, 42, 24, 0.5)',
        glow: '6px 6px 0 rgba(200, 69, 43, 0.35)',
      },
      backgroundImage: {
        'grid-blueprint':
          'linear-gradient(rgba(60,50,40,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(60,50,40,0.07) 1px, transparent 1px)',
      },
      backgroundSize: {
        blueprint: '56px 56px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'gradient-pan': {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        'dash-flow': {
          '100%': { strokeDashoffset: '-120' },
        },
        'spin-slow': {
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
        shimmer: 'shimmer 1.6s infinite',
        marquee: 'marquee 46s linear infinite',
        'marquee-slow': 'marquee 72s linear infinite',
        'gradient-pan': 'gradient-pan 9s ease-in-out infinite alternate',
        'dash-flow': 'dash-flow 7s linear infinite',
        'spin-slow': 'spin-slow 28s linear infinite',
      },
    },
  },
  plugins: [],
}
