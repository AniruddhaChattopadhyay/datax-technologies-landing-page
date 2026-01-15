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
        datax: {
          50: "#fef1f4",
          100: "#fde4ea",
          200: "#fccdd8",
          300: "#f9a8bb",
          400: "#f5b5c0",
          500: "#e8899e",
          600: "#d56584",
          700: "#c94a6d",
          800: "#a13d5b",
          900: "#8b2942",
          950: "#4d1523",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
