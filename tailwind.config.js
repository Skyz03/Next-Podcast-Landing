/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        chivo: ["Chivo", "sans-serif"],
      },
      fontSize: {
        "preset-1": ["48px", { lineHeight: "1.2" }], // 48px with 120% line height
        "preset-2": ["18px", { lineHeight: "1.5" }], // 18px with 150% line height
        "preset-3": ["14px", { lineHeight: "2" }], // 14px with 200% line height
      },
      fontWeight: {
        light: 300,
        normal: 400,
        bold: 700,
      },

      colors: {
        primary: "#54e6af",

        secondary: {
          darkest: "#121725",
          dark: "#2c344b",
          DEFAULT: "#5a668a",
          light: "#c2cbe5",
        },
        white: "#ffffff",
        red: "#fb3e3e",
      },
    },
  },
  plugins: ["prettier-plugin-tailwindcss"],
};
