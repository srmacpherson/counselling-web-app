/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f7f8f3',
          100: '#edf1e7',
          200: '#d7dfcc',
          300: '#b4c39f',
          400: '#91a87d',
          500: '#71855f',
          600: '#596d4d',
          700: '#46563d',
          800: '#343f2f',
          900: '#22291f',
        },
      },
      boxShadow: {
        soft: '0 12px 35px rgba(45, 38, 35, 0.08)',
      },
    },
  },
  plugins: [],
};
