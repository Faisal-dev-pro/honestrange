import type { Config } from "tailwindcss";

// Design tokens per SPEC §9. Fuller design-system pass lands with M2 model pages.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // SPEC §9: teal primary, amber for caveats, red only for genuine risk.
        primary: "#0F6E56",
        caveat: "#B45309", // amber
        risk: "#B91C1C", // red — genuine risk only

        // Dark surface scale (design-system/MASTER.md). The light-surface tokens
        // above are unchanged; these are additive for the dark home stage.
        hr: {
          void: "#060A14",
          surface: "#0B1220",
          surface2: "#111C2E",
          border: "#1E2C44",
          text: "#E6EDF6",
          dim: "#93A4BC",
          energy: "#14E0A0", // accent/CTA — SPEC §9 keeps red for risk only
          amber: "#FBBF24", // caveats + cabin heat
          orange: "#FB923C", // aero drag
          risk: "#F87171", // genuine risk only
        },
      },
      fontFamily: {
        // SPEC §9: serif display headlines, sans body.
        display: ["Georgia", "Cambria", "Times New Roman", "serif"],
        body: ["ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
