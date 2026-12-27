import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.ts",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FBFBF9",
        line: "#E1E5E0",
        ink: "#0F1F19",
        muted: "#4E5C55",
        pine: "#0B5A43",
        // The pearl aura. Mirrored in AuraCanvas.tsx and globals.css.
        mint: "#A6E9CC",
        butter: "#FFE58F",
        apricot: "#FFB27D",
        rose: "#FF92A8",
        lilac: "#C3B2FF",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
      borderRadius: {
        card: "clamp(1.75rem, 3vw, 2.75rem)",
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "spin-slow": "spin 60s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
