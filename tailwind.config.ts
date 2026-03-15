import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FFF8E7",
        maroon: "#4A0F1A",
        gold: "#D4AF37",
        charcoal: "#1F1A17"
      },
      fontFamily: {
        display: ["serif"],
        body: ["Inter", "sans-serif"]
      },
      boxShadow: {
        luxe: "0 15px 40px rgba(74,15,26,0.25)"
      }
    }
  },
  plugins: []
};

export default config;
