import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        surface2: "var(--surface-2)",
        border: "var(--border)",
        gold: {
          DEFAULT: "var(--gold-primary)",
          light: "var(--gold-light)",
        },
        muted: "var(--muted)",
        danger: "var(--danger)",
        success: "var(--success)",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        accent: ["var(--font-bebas)", "sans-serif"],
      },
      animation: {
        "scroll": "scroll 20s linear infinite",
        "scroll-fast": "scroll 10s linear infinite",
        "scroll-slow": "scroll 30s linear infinite",
      },
      keyframes: {
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-33.33%)" }
        }
      }
    },
  },
  plugins: [],
};
export default config;
