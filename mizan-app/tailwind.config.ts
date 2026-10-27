import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#071426",
          900: "#0B1F3A",
          800: "#122A4D",
          700: "#193A66",
        },
        teal: {
          50: "#E8F7F4",
          100: "#C9EEE7",
          500: "#0F9E8E",
          600: "#0F766E",
          700: "#115E59",
        },
        ink: {
          900: "#111827",
          700: "#374151",
          500: "#6B7280",
          400: "#9CA3AF",
        },
        surface: {
          50: "#F7F9FC",
          100: "#EEF2F7",
          200: "#E2E8F0",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.04)",
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.2rem",
      },
    },
  },
  plugins: [],
};

export default config;
