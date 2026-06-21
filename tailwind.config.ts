import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cover: "#0D4918",
        "cover-soft": "#356F37",
        "cover-line": "#255A25",
        paper: "#E7E1B1",
        "paper-line": "#E1DDB0",
        ink: "#0D4918",
        "ink-soft": "#356F37",
        copper: "#356F37",
        "copper-deep": "#0D4918",
        brick: "#C44D4D",
        muted: "#96A996",
        sage: "#356F37",
        mustard: "#E1DDB0",
        slate: "#356F37",
        plum: "#0D4918",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 14px 34px -18px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
