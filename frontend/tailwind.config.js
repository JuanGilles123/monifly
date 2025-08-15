/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'monifly-light-blue': '#52A9D8',
        'monifly-dark-teal': '#008080',
      }
    },
  },
  plugins: [],
}
