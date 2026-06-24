/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#081326",
          navyLight: "#0D1B33",

          red: "#ef4444",
          redDark: "#dc2626",

          text: "#ffffff",
          muted: "#94a3b8",

          glass: "rgba(255,255,255,0.03)",
          glassBorder: "rgba(255,255,255,0.10)",
        },
      },

      boxShadow: {
        glowRed: "0 0 40px rgba(239,68,68,.35)",
        glowSoft: "0 0 30px rgba(239,68,68,.12)",
      },

      borderRadius: {
        card: "28px",
      },
    },
  },

  plugins: [],
};