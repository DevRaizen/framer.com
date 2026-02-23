/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        framer: {
          blue: '#0099FF',
          purple: '#6600FF',
          pink: '#FF00AA',
          dark: '#0D0D0D',
          gray: {
            50: '#FAFAFA',
            100: '#F5F5F5',
            200: '#E8E8E8',
            300: '#D4D4D4',
            400: '#A3A3A3',
            500: '#737373',
            600: '#525252',
            700: '#333333',
            800: '#1A1A1A',
            900: '#0D0D0D',
          },
        },
      },
    },
  },
  plugins: [],
}
