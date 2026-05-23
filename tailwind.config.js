/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      colors: {
        rose: {
          50: "#fff1f3",
          100: "#ffe4e8",
          200: "#fecdd5",
          300: "#fda4b2",
          400: "#fb7186",
          500: "#f43f5e",
          600: "#e11d48",
          700: "#be123c",
          800: "#9f1239",
          900: "#881337",
        },
        blush: {
          50: "#fdf4f7",
          100: "#fce8f0",
          200: "#fad0e3",
          300: "#f5a8c9",
          400: "#ee72a7",
          500: "#e44888",
          600: "#cc2d6c",
          700: "#aa2158",
          800: "#8d1f4b",
          900: "#751f42",
        },
        cream: {
          50: "#fefaf7",
          100: "#fdf3ec",
          200: "#fae5d3",
          300: "#f6cfaf",
          400: "#f0b080",
          500: "#e8925a",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        float: "float 3s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseSoft: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(244, 63, 94, 0.3)" },
          "50%": { boxShadow: "0 0 0 12px rgba(244, 63, 94, 0)" },
        },
      },
    },
  },
  plugins: [],
};
