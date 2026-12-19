/** @type {import('tailwindcss').Config} */

// colours come from CSS variables (src/index.css), also usable in inline styles: rgb(var(--paper))
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: v("ink"), // page background
        surface: v("surface"), // cards, overlay
        paper: v("paper"), // primary text
        muted: v("muted"), // secondary text
        line: "rgb(var(--paper) / 0.12)", // borders, grid
        accent: v("accent"),
      },
      fontFamily: {
        display: ['"Archivo Variable"', '"Archivo"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        hand: ['"Caveat"', "cursive"], // handwritten notes in the sketchbook
      },
    },
  },
  plugins: [],
};
