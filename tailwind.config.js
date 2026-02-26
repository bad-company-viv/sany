/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E60000', // Sany Red
        secondary: '#F5F5F7', // Sany Light Gray/Off-white
        dark: '#111111', // Deep gray for text
        'sany-gray': '#525153',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
