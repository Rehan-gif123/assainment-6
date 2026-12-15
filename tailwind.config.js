import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#4F39F6',
          end: '#9514FA',
          dark: '#4F39F6',
          soft: '#F3E8FF',
          muted: '#EDE4FF',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(90deg, #4F39F6 0%, #9514FA 100%)',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      maxWidth: {
        page: '1440px',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        digitools: {
          primary: '#4F39F6',
          secondary: '#9514FA',
          accent: '#9514FA',
          neutral: '#171717',
          'base-100': '#ffffff',
          info: '#3ABFF8',
          success: '#22C55E',
          warning: '#F59E0B',
          error: '#EF4444',
        },
      },
    ],
  },
};
