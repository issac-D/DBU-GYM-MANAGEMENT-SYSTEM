/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          500: "#4BC4D9",
          600: "#3ab0c9",
          700: "#2a9bb3",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(75, 196, 217, 0.4)" },
          "50%": { boxShadow: "0 0 30px rgba(75, 196, 217, 0.7)" },
        },
        boxShadow: {
          "brand-glow": "0 0 40px rgba(75, 196, 217, 0.6)",
        },
      },
    },
  },
  plugins: [],
};