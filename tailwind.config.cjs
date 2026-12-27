/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  // The portfolio design (src/styles) ships its own complete reset; Tailwind's preflight
  // would override it and change the rendering. Utilities and theme are unaffected.
  corePlugins: {
    preflight: false,
  },
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#030712",      // High-end space obsidian background
        secondary: "#94a3b8",    // Modern slate text
        tertiary: "#0f172a",     // Translucent dark slate card base
        "black-100": "#1e293b",  // Charcoal panel background
        "black-200": "#020617",  // Core dark depth
        "white-100": "#f8fafc",  // Premium crisp white
      },
      boxShadow: {
        card: "0px 20px 50px -10px rgba(0, 0, 0, 0.5)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.png')",
      },
    },
  },
  plugins: [],
};

