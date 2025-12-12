/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#006eff',
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
      },
      animation: {
        'scroll': 'scroll 1000ms infinite alternate-reverse',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateY(3px)' },
          '100%': { transform: 'translateY(-3px)' },
        }
      }
    },
  },
  plugins: [],
}