import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: "#C9A96E",
        "gold-light": "#E0C992",
        dark: "#0A0A0A",
        "dark-alt": "#111111",
        "dark-card": "#1A1A1A",
        purple: "#7B2D8B",
        pink: "#E91E8C",
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #7B2D8B, #E91E8C)",
        "gradient-gold": "linear-gradient(135deg, #C9A96E, #E0C992)",
        marble:
          "radial-gradient(ellipse at 20% 50%, rgba(201,169,110,0.05) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(123,45,139,0.05) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(255,255,255,0.02) 0%, transparent 50%)",
      },
    },
  },
  plugins: [],
};

export default config;
