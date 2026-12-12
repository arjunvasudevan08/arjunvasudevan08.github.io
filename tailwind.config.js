/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090e17",
        panel: "#111a27",
        line: "#273545",
        mist: "#9bacbd",
        ice: "#61e3db",
        ember: "#ffb36b",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 42px rgba(97, 227, 219, 0.13)",
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(97,227,219,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(97,227,219,.045) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
