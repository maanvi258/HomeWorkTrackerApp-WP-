/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brandBlue: "#3b82f6",
        babyPink: "#ffd6e8",
        lavender: "#d8c7ff",
        blush: "#fce7f3",
        midnight: "#1f1f3d",
        softWhite: "#fcfbff"
      },
      boxShadow: {
        pastel: "0 15px 35px rgba(59, 130, 246, 0.12)"
      }
    }
  },
  plugins: []
};