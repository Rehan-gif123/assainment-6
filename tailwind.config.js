import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#801AF8',
          dark: '#7225F7',
          soft: '#F3E8FF',
          muted: '#EDE4FF',
        },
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
          primary: '#801AF8',
          secondary: '#7225F7',
          accent: '#801AF8',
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
