import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette
        navy: {
          50:  "#f0f4fb",
          100: "#dce8f5",
          200: "#bad2ec",
          300: "#8ab2df",
          400: "#578bce",
          500: "#336dbb",
          600: "#2455a0",
          700: "#1e4482",
          800: "#1c3a6b",
          900: "#1a305a",
          950: "#121f3e",
        },
        ice: {
          50:  "#f0fafb",
          100: "#d9f3f6",
          200: "#b3e6ee",
          300: "#7dd2e0",
          400: "#40b5ca",
          500: "#2598ae",
          600: "#1f7a92",
          700: "#1e6276",
          800: "#1f5163",
          900: "#1d4354",
          950: "#0d2c39",
        },
        accent: {
          DEFAULT: "#f97316", // orange-500 — CTA only
          hover:   "#ea6c0a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body:    ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero":    ["clamp(2.5rem, 5vw, 4rem)",    { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "section": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "subsection": ["clamp(1.25rem, 2vw, 1.75rem)", { lineHeight: "1.3" }],
      },
      spacing: {
        "section-y": "96px",
        "section-y-sm": "56px",
      },
      maxWidth: {
        "content": "1240px",
      },
      borderRadius: {
        "cta": "10px",
      },
      boxShadow: {
        "card": "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.08)",
        "card-hover": "0 8px 32px rgba(0,0,0,0.12)",
        "hero": "0 24px 80px rgba(18,31,62,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
