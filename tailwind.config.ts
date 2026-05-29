import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#fff8ef",
        tomato: "#d9481f",
        basil: "#2f7d4a",
        ink: "#26312d",
      },
      boxShadow: {
        soft: "0 12px 28px rgba(38, 49, 45, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
