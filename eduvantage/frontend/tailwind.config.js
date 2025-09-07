/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6B46C1',  // Purple theme for EduVantageAI
        secondary: '#9F7AEA',
      },
    },
  },
  plugins: [],
}