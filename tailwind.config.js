/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#08090d',
        sand: '#111217',
        brand: {
          DEFAULT: '#B8791A',
          dark: '#4A2E17',
          soft: '#D9B57C',
        },
        text: {
          primary: '#2E2620',
          muted: '#6A5138',
        },
      },
      boxShadow: {
        warm: '0 28px 80px rgba(75,45,20,0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
