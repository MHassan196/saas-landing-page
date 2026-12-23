/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        serif: ["Fraunces", "Georgia", "serif"],
      },
      colors: {
        ink: { DEFAULT: "#120F14", 2: "#1B171E", 3: "#241F28", 4: "#0F0D11" },
        cream: { DEFAULT: "#F4EFE6", 2: "#EAE3D6" },
        amber: { DEFAULT: "#FBBF24", soft: "#FCD34D", deep: "#F59E0B", text: "#4A3A12" },
        lilac: "#C4A6FF",
        violet: "#A855F7",
        mute: { dark: "#A39BAB", light: "#6B6473" },
        line: { dark: "rgb(244 239 230 / 0.12)", light: "rgb(18 15 20 / 0.14)" },
      },
      maxWidth: {
        page: "1440px",
      },
      spacing: {
        pad: "clamp(20px, 4vw, 56px)",
        section: "clamp(110px, 13vw, 170px)",
      },
      transitionTimingFunction: {
        swift: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};
