import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-space-grotesk)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        inter: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        pa: {
          bg: "var(--pa-bg)",
          "surface-0": "var(--pa-surface-0)",
          "surface-2": "var(--pa-surface-2)",
          text: "var(--pa-text)",
          "text-sec": "var(--pa-text-sec)",
          muted: "var(--pa-muted)",
          accent: "var(--pa-accent)",
          "accent-fg": "var(--pa-accent-fg)",
          "accent-muted": "var(--pa-accent-muted)",
          warm: "var(--pa-warm)",
          "warm-muted": "var(--pa-warm-muted)",
          card: "var(--pa-card)",
          border: "var(--pa-border)",
          "border-2": "var(--pa-border-2)",
          success: "var(--pa-success)",
          warning: "var(--pa-warning)",
          danger: "var(--pa-danger)",
          info: "var(--pa-info)",
        },
      },
      boxShadow: {
        pa: "var(--pa-shadow)",
        "pa-lg": "var(--pa-shadow-lg)",
        "pa-glow": "var(--pa-glow)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1rem",
        "3xl": "1.25rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
