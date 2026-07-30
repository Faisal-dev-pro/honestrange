import type { Config } from "tailwindcss";

// Design tokens per SPEC ss9. Taste-skill redesign: Geist Sans replaces Georgia
// for display headlines. Sans is the correct default for a dark-tech data product
// (taste-skill ss4.1 SERIF DISCIPLINE: serif is discouraged as default).
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // SPEC ss9: teal primary, amber for caveats, red only for genuine risk.
        primary: "#0F6E56",
        caveat: "#B45309", // amber
        risk: "#B91C1C", // red - genuine risk only

        // Dark surface scale.
        hr: {
          void: "#060A14",
          surface: "#0B1220",
          surface2: "#111C2E",
          border: "#1E2C44",
          text: "#E6EDF6",
          dim: "#93A4BC",
          energy: "#14E0A0", // accent/CTA
          amber: "#FBBF24", // caveats + cabin heat
          orange: "#FB923C", // aero drag
          risk: "#F87171", // genuine risk only
        },
      },
      fontFamily: {
        // Geist Sans for display + body. Loaded via next/font in layout.tsx.
        // Falls back to system sans-serif stack.
        display: [
          "var(--font-geist)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        body: [
          "var(--font-geist)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
