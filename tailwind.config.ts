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
        // Day mode palette (from test_v4.html)
        lunar: {
          cream: '#fdf3ee',
          pink: '#e8a0b4',
          'pink-light': '#f2c4ce',
          'pink-soft': '#fce4ec',
          rose: '#6a4050',
          'rose-dark': '#5a3040',
          'rose-muted': '#8a6070',
          'rose-faded': '#b08090',
          accent: '#f4a0b5',
        },
        // Night mode palette (from game plan)
        cosmic: {
          navy: '#1a1a2e',
          purple: '#2a2a4a',
          'purple-dark': '#2d2d5e',
          text: '#e8d5e0',
          accent: '#c77dba',
        },
      },
      fontFamily: {
        quicksand: ['Quicksand', 'sans-serif'],
      },
      animation: {
        twinkle: 'twinkle 3s ease-in-out infinite',
        'float-gentle': 'floatGentle 6s ease-in-out infinite',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0.5)' },
          '50%': { opacity: '0.7', transform: 'scale(1.2)' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
