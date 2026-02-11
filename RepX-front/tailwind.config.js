/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        repx: {
          DEFAULT: '#000000',
          accent: '#FF6F00',
          accent2: '#FF7A18'
        }
      }
    }
  },
  plugins: [],
}
