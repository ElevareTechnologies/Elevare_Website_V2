import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        accent: {
          DEFAULT: '#0d9488',
          light:   '#2dd4bf',
          dark:    '#0f766e',
          muted:   '#ccfbf1',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body:    ['var(--font-body)'],
        mono:    ['var(--font-mono)'],
      },
      backgroundImage: {
        'grid-teal': "linear-gradient(rgba(13,148,136,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(13,148,136,0.05) 1px, transparent 1px)",
        'hero-glow':  'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(13,148,136,0.15), transparent)',
      },
      backgroundSize: { grid: '56px 56px' },
      animation: {
        marquee:    'marquee 35s linear infinite',
        'fade-up':  'fadeUp 0.6s ease-out forwards',
        float:      'float 7s ease-in-out infinite',
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        fadeUp:  { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        float:   { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-14px)' } },
      },
      boxShadow: {
        'card':       '0 1px 3px rgba(0,0,0,0.4), 0 4px 24px rgba(0,0,0,0.25)',
        'card-hover': '0 4px 32px rgba(13,148,136,0.15), 0 1px 3px rgba(0,0,0,0.4)',
        'glow':       '0 0 40px rgba(13,148,136,0.3)',
        'glow-sm':    '0 0 20px rgba(13,148,136,0.2)',
      },
    },
  },
  plugins: [],
}
export default config
