/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C6A15B',
          light: '#E4C98A',
          dark: '#9C7B3E',
        },
        charcoal: '#1A1A1A',
        beige: '#F5F1E8',
        graphite: '#2E2E2E',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 10px 40px -10px rgba(0,0,0,0.25)',
      },
    },
  },
  plugins: [],
};
