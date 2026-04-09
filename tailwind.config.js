/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
        heading: ['Poppins', 'Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        primary: {
          dark: '#008080',      // Dark Teal - Primary brand
          DEFAULT: '#00B2A9',   // Medium Teal - Secondary
          light: '#4ED4D4',     // Light Teal - Accents
          pale: '#E0FFFF',      // Light Cyan - Backgrounds
        },
        dark: {
          DEFAULT: '#2C3E50',   // Dark Blue-Gray - Text/Footer
        },
      },
    },
  },
  plugins: [],
}
