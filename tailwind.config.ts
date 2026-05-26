import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "cyber-green": "#00ff88",
        "cyber-cyan": "#00d9ff",
        "cyber-purple": "#8b5cf6",
        "cyber-red": "#ff0055",
        "cyber-dark": "#030303",
      },
      animation: {
        glitch: "glitch 2s infinite",
        "scanline": "scanline 4s linear infinite",
        float: "float 3s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        glitch: {
          "0%": { transform: "translateX(0)" },
          "20%": { transform: "translateX(-2px) rotate(1deg)" },
          "40%": { transform: "translateX(2px) rotate(-1deg)" },
          "60%": { transform: "translateX(0) rotate(0)" },
          "80%": { transform: "translateX(-2px) rotate(-1deg)" },
          "100%": { transform: "translateX(0)" },
        },
        "scanline": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        float: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
          "100%": { transform: "translateY(0px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.7", boxShadow: "0 0 0 0 rgba(0, 255, 136, 0.7)" },
          "70%": { opacity: "1", boxShadow: "0 0 0 10px rgba(0, 255, 136, 0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      backgroundImage: {
        "cyber-grid": "repeating-linear-gradient(0deg, #00ff88, #00ff88 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #00ff88, #00ff88 1px, transparent 1px, transparent 40px)",
      },
      backgroundSize: {
        "cyber-grid": "40px 40px",
      },
      fontFamily: {
        mono: ["JetBrains Mono", "monospace"],
        sans: ["Space Grotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
