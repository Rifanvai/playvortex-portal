import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#090D16",
        card: "#131A2A",
        cardhover: "#1A2338",
        indigo2: "#6366F1",
        cyan2: "#06B6D4",
        emerald2: "#10B981",
      },
      fontFamily: { sans: ["system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
