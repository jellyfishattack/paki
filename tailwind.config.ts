import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        moss: {
          50: "#f3f7f1",
          100: "#e3ecdf",
          200: "#c5d8bd",
          400: "#7aa06b",
          500: "#5e8a52",
          600: "#476b3e",
          700: "#385433",
        },
        sand: {
          50: "#fbf8f1",
          100: "#f4ecd8",
          200: "#e6d5a8",
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "-apple-system",
          "BlinkMacSystemFont",
          "Pretendard",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
