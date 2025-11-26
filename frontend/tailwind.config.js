/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          light: '#D4A574',
          DEFAULT: '#8B4513',
          dark: '#654321',
        }
      }
    },
  },
  plugins: [],
}

