import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0C',
        'bg-soft': '#111114',
        'bg-deep': '#060607',
        ink: '#F0EBE0',
        'ink-dim': '#9A958B',
        line: 'rgba(240,235,224,0.09)',
        accent: '#C9A24B',
        'accent-2': '#E8CF8E',
        bronze: '#7A6A3A',
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        label: '0.22em',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        measure: '62ch',
      },
      keyframes: {
        aurora: {
          '0%': { transform: 'translate3d(-8%, -4%, 0) scale(1.1)' },
          '50%': { transform: 'translate3d(6%, 5%, 0) scale(1.25)' },
          '100%': { transform: 'translate3d(-8%, -4%, 0) scale(1.1)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        aurora: 'aurora 28s ease-in-out infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
