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
