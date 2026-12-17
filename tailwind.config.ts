import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#23262B",
        steel: "#6B7280",
        paper: "#F7F5F0",
        card: "#FFFFFF",
        yellow: "#F2B705",
        "yellow-dark": "#8A5F03",
        green: "#2F855A",
        "green-bg": "#E4F3EB",
        red: "#B33A2E",
        "red-bg": "#FBEAE8",
        line: "#E4E0D6",
      },
      fontFamily: {
        display: [
          '"Arial Narrow"',
          "Oswald",
          "Impact",
          "sans-serif",
        ],
        sans: [
          '-apple-system',
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          '"IBM Plex Mono"',
          '"Courier New"',
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};
export default config;
