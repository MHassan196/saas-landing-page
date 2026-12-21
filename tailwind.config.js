/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      fontFamily: {
        // Body copy
        sans: [
          '"Plus Jakarta Sans"',
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        // Headings, numbers and the wordmark
        display: [
          '"Bricolage Grotesque"',
          '"Plus Jakarta Sans"',
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      colors: {
        paper: "#FBFAF8",
        sand: "#F3F0EA",
        line: "#E6E2DA",
        ink: "#15121B",
        mute: "#5F5A69",
        brand: {
          amber: "#FBBF24",
          amberDeep: "#F59E0B",
          violet: "#A855F7",
          blue: "#0B78F5",
        },
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 7s ease-in-out -2s infinite",
        "float-slow": "float 8s ease-in-out -4s infinite",
      },
    },
  },
  plugins: [],
};
