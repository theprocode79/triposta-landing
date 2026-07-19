import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        deep: {
          950: "#04211f",
          900: "#062e2b",
          800: "#0b3d3a",
          700: "#0f4d48",
          600: "#146059",
        },
        gold: {
          400: "#f0c374",
          500: "#e0a458",
          600: "#c8863a",
        },
        coral: {
          400: "#ff8a7a",
          500: "#ff6b5f",
          600: "#e5473b",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "grid-glow": "radial-gradient(circle at 20% 20%, rgba(224,164,88,0.15), transparent 40%), radial-gradient(circle at 80% 0%, rgba(255,107,95,0.12), transparent 40%)",
      },
    },
  },
  plugins: [],
};
export default config;
