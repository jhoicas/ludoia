import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Muestreados del logo; azafrán es el único acento.
        navy: { DEFAULT: "#142342", deep: "#0D1930", soft: "#46536E" },
        cream: { DEFAULT: "#F7F5E6", light: "#FDFCF5", dark: "#E4E0C8" },
        saffron: { DEFAULT: "#FFB21A", dark: "#F09E00" },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-text)", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
