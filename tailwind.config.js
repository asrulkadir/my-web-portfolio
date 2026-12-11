/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#5196DF',
        'primary-dark': '#2B6CB8',
        'app-text': '#023060',
        'app-soft': '#1B3F66',
        'app-muted': '#3F5878',
        'app-bg': '#F5F5F5',
        'app-line': '#E0E4EA',
        'navy-light': '#0A4380',
        tint: '#DCEBFA',
        sky: '#8FC1F5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
