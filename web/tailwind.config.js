/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#f6f4ef",
        panel: "#fffefb",
        ink: "#1c2b24",
        muted: "#5c6b63",
        line: "#e3dfd6",
        leaf: "#2d6a4f",
        leafsoft: "#d8eadf",
        warn: "#c45c26",
        warnsoft: "#fde8d8",
        tide: "#3d6b8c",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        pin: "2px 3px 0 #1c2b2420",
      },
    },
  },
  plugins: [],
};
