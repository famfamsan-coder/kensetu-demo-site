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
        brand: {
          gold: "#c8a96e",
          "gold-light": "#dfc08a",
          "gold-dark": "#a8893e",
          dark: "#0a0a0a",
          "dark-2": "#111111",
          "dark-3": "#1a1a1a",
          "dark-4": "#222222",
          gray: "#3a3a3a",
          "gray-light": "#6a6a6a",
          "gray-muted": "#8a8a8a",
          ivory: "#f5f5f0",
          "ivory-dark": "#eaeae4",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Hiragino Sans"',
          '"Hiragino Kaku Gothic ProN"',
          '"Noto Sans JP"',
          "sans-serif",
        ],
        display: [
          '"Cormorant Garamond"',
          '"Playfair Display"',
          "Georgia",
          "serif",
        ],
      },
      letterSpacing: {
        widest: "0.3em",
        "ultra-wide": "0.5em",
      },
      transitionTimingFunction: {
        "smooth-out": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        "smooth-in-out": "cubic-bezier(0.76, 0, 0.24, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
