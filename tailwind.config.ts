import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#f6f1e6",
          deep: "#ede5d2",
          warm: "#fbf7ec",
          edge: "#e3dccd",
        },
        ink: {
          DEFAULT: "#161310",
          soft: "#3a342a",
          mute: "#7a6f5c",
          fade: "#a89d88",
          rule: "#d6cdb6",
        },
        forest: {
          DEFAULT: "#0a4731",
          soft: "#dde8df",
        },
        terracotta: {
          DEFAULT: "#b85c1f",
          soft: "#f5dec5",
        },
        carbon: {
          line: "#2b2620",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Menlo", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      boxShadow: {
        soft: "0 1px 0 rgba(22,19,16,0.04), 0 4px 12px -6px rgba(22,19,16,0.10)",
        lift: "0 1px 0 rgba(22,19,16,0.04), 0 12px 24px -10px rgba(22,19,16,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
