import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  // Hover jen na zařízeních s myší, na telefonu po ťuknutí nezůstane viset.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        // Paleta Řemesla z web-starter/template. Teplý papír, skoro černý inkoust.
        paper: {
          DEFAULT: "#F4F4F1",
          200: "#EAEAE4",
          300: "#E0E0D8",
        },
        ink: {
          DEFAULT: "#10141A",
          700: "#3A424B",
          // Popisky. Oba odstíny drží 4.5:1 i na paper-200.
          500: "#59626D",
          300: "#5F6873",
        },
        line: {
          DEFAULT: "rgba(16, 20, 26, 0.14)",
          strong: "rgba(16, 20, 26, 0.26)",
        },
        // Sekundární plocha: tmavý kontaktní pruh. Nikdy na tlačítka.
        steel: {
          DEFAULT: "#2E4F6E",
          deep: "#20394F",
        },
        // Jediný akcent. Signální červená jako na štítcích rozvaděčů.
        signal: {
          DEFAULT: "#C0342B",
          hover: "#9E2620",
          soft: "#F6E6E4",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      // Technický list nemá zaoblené hrany.
      borderRadius: {
        none: "0px",
        sm: "0px",
        DEFAULT: "0px",
        md: "0px",
        lg: "0px",
        xl: "0px",
        full: "9999px",
      },
      maxWidth: {
        shell: "1240px",
        measure: "68ch",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
