/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      boxShadow: {
        float: "0 28px 70px -36px rgba(15, 23, 42, 0.4)",
      },
      fontFamily: {
        body: ["Aptos", "\"Trebuchet MS\"", "sans-serif"],
        display: ["\"Iowan Old Style\"", "\"Palatino Linotype\"", "serif"],
      },
    },
  },
  plugins: [],
};
