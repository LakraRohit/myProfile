import type { Config } from "tailwindcss";

/**
 * Tailwind CSS v4 uses CSS-based configuration via @theme in globals.css.
 * This file is kept for reference and tooling compatibility.
 * The actual theme customization lives in app/globals.css under @theme.
 */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "neon-cyan": "#00f5ff",
        "neon-magenta": "#ff00ff",
        "neon-amber": "#ffb300",
        "space-dark": "#0a0a0f",
      },
      fontFamily: {
        orbitron: ["var(--font-orbitron)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      keyframes: {
        "starfield-scroll": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
        "glow-pulse": {
          "0%, 100%": {
            boxShadow: "0 0 5px #00f5ff, 0 0 10px #00f5ff, 0 0 20px #00f5ff",
          },
          "50%": {
            boxShadow: "0 0 10px #00f5ff, 0 0 25px #00f5ff, 0 0 50px #00f5ff",
          },
        },
        "rotate-gradient": {
          "0%": { "--gradient-angle": "0deg" } as Record<string, string>,
          "100%": { "--gradient-angle": "360deg" } as Record<string, string>,
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "neon-flicker": {
          "0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%": {
            opacity: "1",
          },
          "20%, 24%, 55%": {
            opacity: "0.4",
          },
        },
      },
      animation: {
        "starfield-scroll": "starfield-scroll 20s linear infinite",
        "starfield-scroll-fast": "starfield-scroll 10s linear infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "rotate-gradient": "rotate-gradient 4s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "neon-flicker": "neon-flicker 3s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
