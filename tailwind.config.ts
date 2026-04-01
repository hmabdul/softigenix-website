import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          /* Page chrome: lighter than logo plate (~#1a202c) so the mark reads clearly */
          void: "#2d3748",
          deep: "#1f2937",
          surface: "#374151",
          elevated: "#4b5563",
          muted: "#cbd5e1",
          silver: "#94a3b8",
          glow: "#38bdf8",
          ice: "#7dd3fc",
          navy: "#2d3748",
          slate: "#94a3b8",
          accent: "#38bdf8",
          cyan: "#38bdf8",
          sky: "#7dd3fc",
          teal: "#5a8fa8",
          electric: "#3b82f6",
          royal: "#2563eb",
          blue: "#3b82f6",
        },
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#38bdf8",
          600: "#0ea5e9",
          700: "#0284c7",
          800: "#0369a1",
          900: "#0c4a6e",
          950: "#082f49",
        },
        accent: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
        },
        slate: {
          850: "#172033",
          950: "#0a0f1a",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-geist-mono)", "monospace"],
      },
      boxShadow: {
        nav: "0 8px 30px -10px rgba(0, 0, 0, 0.35)",
        "hero-inner": "0 0 0 1px rgba(255,255,255,0.06), 0 40px 80px -40px rgba(0,0,0,0.55)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      backgroundImage: {
        "gradient-brand":
          "radial-gradient(ellipse 90% 60% at 50% -10%, rgba(56,189,248,0.2), transparent 55%), radial-gradient(ellipse 55% 45% at 90% 15%, rgba(59,130,246,0.1), transparent)",
        "gradient-brand-dark":
          "radial-gradient(ellipse 90% 60% at 50% -10%, rgba(56,189,248,0.18), transparent 50%), radial-gradient(ellipse 50% 40% at 15% 80%, rgba(59,130,246,0.06), transparent)",
        "gradient-cta":
          "linear-gradient(135deg, #0e7490 0%, #38bdf8 45%, #2563eb 100%)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
