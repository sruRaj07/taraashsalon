/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#E91E63",
        secondary: "#111111",
        accent: "#F7D5E4",
        blush: "#FFF4F8",
      },
      fontFamily: {
        heading: ["'Playfair Display'", "serif"],
        body: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        luxe: "0 24px 60px rgba(17, 17, 17, 0.12)",
        glow: "0 20px 45px rgba(233, 30, 99, 0.18)",
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at top left, rgba(247,213,228,0.95), transparent 35%), radial-gradient(circle at top right, rgba(233,30,99,0.22), transparent 30%), linear-gradient(135deg, #fff 0%, #fff7fb 38%, #fde8f1 100%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseSoft: "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
      },
    },
  },
  plugins: [],
};
