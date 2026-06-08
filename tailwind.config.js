/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#8B0000", // Deep Red
        secondary: "#DAA520", // Goldenrod
        dark: "#1A1A1A",
        light: "#FDFBF7", // Off-white
        accent: "#D2691E", // Chocolate/Orange
      },
      fontFamily: {
        serif: ["'Cinzel'", "'Playfair Display'", "serif"],
        sans: ["'Inter'", "'Roboto'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
