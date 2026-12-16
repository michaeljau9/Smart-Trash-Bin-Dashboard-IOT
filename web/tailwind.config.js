/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#f4f6f9",
        card: "#ffffff",
        ink: "#1a2332",
        muted: "#64748b",
        mint: "#0d9488",
        coral: "#e76f51",
        amber: "#f4a261",
        sky: "#4895ef",
      },
      fontFamily: {
        display: ['"DM Sans"', "system-ui", "sans-serif"],
        body: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(26, 35, 50, 0.06)",
      },
    },
  },
  plugins: [],
};
