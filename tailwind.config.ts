import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          blue: "#A7C7E7",
          "blue-light": "#EBF3FA",
          "blue-hover": "#90BDF4",
          yellow: "#F6E7A1",
          "yellow-light": "#FDF7D6",
          "yellow-hover": "#EAD675",
          white: "#FAFAF7",
          ink: "#1F2937",
          gray: "#6B7280",
        },
        dark: {
          bg: "#0F172A",
          card: "#1E293B",
          subtle: "#334155",
          text: "#F8FAFC",
          muted: "#94A3B8",
          blue: "#90BDF4",
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(167, 199, 231, 0.2)",
        "soft-dark": "0 4px 20px -2px rgba(15, 23, 42, 0.4)",
        card: "0 2px 12px 0 rgba(31, 41, 55, 0.04)",
        "yellow-glow": "0 4px 15px -1px rgba(246, 231, 161, 0.4)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      }
    },
  },
  plugins: [],
};
export default config;
