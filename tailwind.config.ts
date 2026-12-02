import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#FAF6EE",
          200: "#F4EDE0",
          300: "#EADFCC",
          400: "#DDCEB5",
        },
        forest: {
          50: "#F1F6F2",
          100: "#DFEBE3",
          200: "#BFD6C7",
          300: "#93B7A4",
          400: "#628F79",
          500: "#3F715B",
          600: "#2C5A47",
          700: "#1F4738",
          800: "#17392C",
          900: "#0F2A21",
          950: "#081C15",
        },
        gold: {
          100: "#F8F0DD",
          200: "#F0E1BF",
          300: "#E4CD9C",
          400: "#D6B97C",
          500: "#C5A15C",
          600: "#AA8543",
          700: "#8A6A33",
        },
        ink: "#182720",
        muted: "#67766E",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      letterSpacing: {
        widest: "0.2em",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(24, 39, 32, 0.04), 0 12px 32px -12px rgba(24, 39, 32, 0.10)",
        card: "0 1px 2px rgba(24, 39, 32, 0.04), 0 18px 45px -22px rgba(24, 39, 32, 0.22)",
        lift: "0 24px 60px -24px rgba(15, 42, 33, 0.35)",
        gold: "0 0 0 1px rgba(197, 161, 92, 0.35), 0 18px 40px -24px rgba(138, 106, 51, 0.45)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fadeIn 0.6s ease both",
        float: "float 7s ease-in-out infinite",
        "pulse-soft": "pulseSoft 2.4s ease-in-out infinite",
        shimmer: "shimmer 2.2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.85)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "grain":
          "radial-gradient(circle at 1px 1px, rgba(24,39,32,0.055) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

export default config;
