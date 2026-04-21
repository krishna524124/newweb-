import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      colors: {
        black: "#050507",
        charcoal: "#0f0f14",
        navy: "#0a0a1a",
        card: "#13131f",
        "card-2": "#1a1a2e",
        gold: "#c9a84c",
        "gold-light": "#e8d5a3",
        silver: "#a0aec0",
        muted: "#6b7280",
        border: "rgba(255,255,255,0.07)",
        "border-2": "rgba(255,255,255,0.12)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "float-1": "float1 8s ease-in-out infinite",
        "float-2": "float2 10s ease-in-out infinite",
        shimmer: "shimmer 2s ease-in-out infinite",
        pulse: "pulse 2s infinite",
        "load-bar": "loadBar 1.8s ease forwards",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float1: {
          "0%,100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(40px,30px)" },
        },
        float2: {
          "0%,100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(-30px,-20px)" },
        },
        shimmer: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        loadBar: {
          to: { width: "100%" },
        },
      },
      backgroundImage: {
        "gradient-gold": "linear-gradient(135deg, #c9a84c, #e8d5a3)",
        "gradient-accent": "linear-gradient(135deg, #c9a84c, #60a5fa)",
        "gradient-blue": "linear-gradient(135deg, #3b82f6, #60a5fa)",
      },
    },
  },
  plugins: [],
};

export default config;
