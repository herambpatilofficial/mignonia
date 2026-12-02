import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--bg-primary)",
        surface: "var(--bg-surface)",
        ink: "var(--text-primary)",
        body: "var(--text-secondary)",
        muted: "var(--text-muted)",
        hairline: "var(--border-subtle)",
      },
      fontFamily: {
        sans: ["var(--font-satoshi)"],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "SF Mono",
          "Menlo",
          "Consolas",
          "Liberation Mono",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
