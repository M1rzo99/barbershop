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
        foreground: "var(--foreground)",
        brand: {
          gold:         "#C9A84C",
          "gold-light": "#E8C96E",
          "gold-dark":  "#A0842A",
        },
        surface: {
          DEFAULT: "var(--surface)",
          raised:  "var(--surface-raised)",
        },
        border: "var(--border)",
        muted:  "var(--muted)",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans:    ["var(--font-inter)",    "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
