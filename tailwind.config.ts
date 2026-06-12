import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        app: {
          background: "#F8F9FA",
          card: "#FFFFFF",
          text: "#111111",
          muted: "#6B7280",
          border: "#E5E7EB"
        }
      },
      boxShadow: {
        soft: "0 8px 24px rgba(17, 17, 17, 0.06)"
      }
    }
  },
  plugins: []
};

export default config;
