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
        obsidian: {
          950: "#040506",
          900: "#080A0D",
          800: "#10141A",
          700: "#1A2029",
        },
        gold: {
          200: "#F4E1B8",
          300: "#E8C988",
          400: "#D4AF6A",
          500: "#B88B44",
          600: "#8F692D",
        },
        river: {
          400: "#289C94",
          500: "#176E68",
          700: "#0D4A47",
          900: "#062624",
        },
      },
      fontFamily: {
        sans: ["var(--font-cairo)", "system-ui", "sans-serif"],
        serif: ["var(--font-amiri)", "Georgia", "serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #F4E1B8 0%, #D4AF6A 45%, #8F692D 100%)",
        "radial-gold":
          "radial-gradient(circle at center, rgba(212, 175, 106, 0.14) 0%, rgba(4, 5, 6, 0) 70%)",
      },
    },
  },
  plugins: [],
};

export default config;
