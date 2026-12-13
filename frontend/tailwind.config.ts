import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        plum: { DEFAULT: "#30213F", dark: "#20142D", light: "#564366" },
        lime: "#E6FF8A",
        sky: "#C5E4EF",
        petal: "#F5B9D6",
        ivory: "#FFF9EF",
        charcoal: "#30213F",
        muted: "#665A70",
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        soft: "0 6px 0 rgba(48, 33, 63, 0.06)",
        pill: "0 8px 0 rgba(48, 33, 63, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
