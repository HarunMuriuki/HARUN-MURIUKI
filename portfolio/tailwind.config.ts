import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        night: "#060608",
        panel: "#111114",
        paper: "#EDEAE4",
        ink: "#16140F",
        coral: "#FF5A36",
        sun: "#FFC53D",
        cobalt: "#3B6BFF",
        moss: "#3DD68C",
        muted: "#A3A09A",
      },
      fontFamily: {
        serif: ["var(--font-cormorant-garamond)", "Georgia", "serif"],
        sans: ["var(--font-public-sans)", "system-ui", "sans-serif"],
        calibri: ["Calibri", "Carlito", "Arial", "sans-serif"],
        cinzel: ["var(--font-cinzel)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
