import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#62E3CF",
        poki: "#62E3CF",
        pokideep: "#2EC4B6",
        navy: "#073B5A",
        card: "#FFFFFF",
        cardhover: "#E6FFFA",
        indigo2: "#073B5A",
        cyan2: "#0096C7",
        emerald2: "#10B981",
      },
      fontFamily: { sans: ["system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"] },
      boxShadow: {
        tile: "0 6px 18px rgba(7,59,90,.18)",
        pill: "0 10px 30px rgba(7,59,90,.22)",
      },
    },
  },
  plugins: [],
};
export default config;
