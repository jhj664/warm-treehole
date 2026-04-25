/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        warm: {
          bg: '#FFF5F0',
          peach: '#F8AD9D',
          tea: '#D4A373',
          sage: '#A3B18A',
          text: '#4A4A4A',
          muted: '#888888',
          cream: '#FFEFE8',
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'serif'],
        sans: ['"Noto Sans SC"', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
    },
  },
  plugins: [],
};
