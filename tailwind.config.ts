import type { Config } from "tailwindcss";

/** Cor a partir dos canais RGB em globals.css, com suporte a modificador de opacidade. */
const rgb = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem", lg: "3rem" }, screens: { "2xl": "1360px" } },
    extend: {
      colors: {
        bg: { DEFAULT: rgb("bg"), secondary: rgb("bg-secondary"), card: "var(--bg-card)" },
        gold: { DEFAULT: rgb("gold"), light: rgb("gold-light") },
        amber: { DEFAULT: rgb("amber") },
        ink: { DEFAULT: rgb("ink"), muted: rgb("ink-muted") },
        line: "var(--line-gold)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { editorial: "0.18em", wide2: "0.32em" },
      transitionTimingFunction: { expo: "cubic-bezier(0.16, 1, 0.3, 1)" },
      boxShadow: {
        glow: "0 0 0 1px rgba(212,175,55,.35), 0 10px 40px -10px rgba(212,175,55,.45)",
        card: "0 30px 60px -30px rgba(0,0,0,.8)",
      },
    },
  },
  plugins: [],
};

export default config;
