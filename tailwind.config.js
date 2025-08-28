// tailwind.config.js
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        bounceIcon: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0px,0px) scale(1)" },
          "33%": { transform: "translate(30px,-50px) scale(1.1)" },
          "66%": { transform: "translate(-20px,20px) scale(0.9)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
      animation: {
        bounceIcon: "bounceIcon 1s ease-in-out infinite",
        fadeInUp: "fadeInUp 1s ease forwards",
        blob: "blob 8s infinite",
        floatSlow: "floatSlow 6s ease-in-out infinite",
        "delay-500": "fadeInUp 1s ease 0.5s forwards",
        "delay-2000": "blob 8s infinite 2s",
      },
    },
  },
  plugins: [],
};
