/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        secondary: "#111111",
        accent: "#1f1f1f",
      },
      fontFamily: {
        sans: ["'Source Sans Pro'", "sans-serif"],
      },
    },
  },
  animation: {
  fadeIn: "fadeIn 1s ease-in forwards",
},
keyframes: {
  fadeIn: {
    "0%": { opacity: 0, transform: "translateY(20px)" },
    "100%": { opacity: 1, transform: "translateY(0)" },
  },
},
  plugins: [],
};