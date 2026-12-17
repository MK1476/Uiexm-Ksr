/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        agro: {
          50: '#f1f8f2',
          100: '#dcefe0',
          200: '#bbe0c3',
          300: '#8ec99c',
          400: '#5bab70',
          500: '#358e4d',
          600: '#24723a',
          700: '#1b5a2e',
          800: '#174826',
          900: '#133b20',
        },
        harvest: {
          50: '#fffbeb',
          100: '#fef3c7',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Telugu"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
