/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5F3EF",
        ink: "#111111",
        charcoal: "#161616",
        muted: "#6B6B66",
        gold: "#8A6D45",
        sand: "#E9DCC6",
        paper: "#FAF9F6",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Inter Tight", "Inter", "system-ui", "sans-serif"],
        script: ["Caveat", "cursive"],
        logo: ["DM Sans", "sans-serif"],
        headline: ["DM Sans", "system-ui", "sans-serif"],
        serif: ["Bodoni Moda", "Didot", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
