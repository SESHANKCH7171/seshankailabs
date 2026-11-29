import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#0B0F17",
          deep: "#070A10",
        },
        harbor: {
          navy: "#0E1726",
          card: "#121C2D",
          glass: "rgba(14, 23, 38, 0.84)",
          line: "#1E293B",
        },
        alabaster: {
          DEFAULT: "#F8F7F4",
          muted: "#CBD5E1",
          ash: "#94A3B8",
        },
        amber: {
          gold: "#C88A2E",
          light: "#E0A64B",
          dim: "rgba(200, 138, 46, 0.12)",
          mid: "rgba(200, 138, 46, 0.35)",
        },
        teal: {
          signal: "#2DD4BF",
          dim: "rgba(45, 212, 191, 0.10)",
          mid: "rgba(45, 212, 191, 0.30)",
        },
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "Inter", ...defaultTheme.fontFamily.sans],
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        mono: ["JetBrains Mono", "IBM Plex Mono", ...defaultTheme.fontFamily.mono],
      },
      boxShadow: {
        gold: "0 0 28px rgba(200, 138, 46, 0.18)",
        luxury: "0 20px 50px rgba(0, 0, 0, 0.45)",
      },
      letterSpacing: {
        tactical: "0.08em",
      },
    },
  },
  plugins: [],
};
