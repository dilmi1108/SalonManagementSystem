import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        secondary: "#2D2D2D",
        accent: "#C0C0C0",
        muted: "#6B7280",
        light: "#F3F4F6",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-outfit)", "sans-serif"],
      },
      backgroundImage: {
        "luxury-glow": "radial-gradient(circle, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0) 80%)",
      },
      boxShadow: {
        "glass-sm": "0 8px 32px 0 rgba(255, 255, 255, 0.05)",
        "glass-md": "0 8px 32px 0 rgba(0, 0, 0, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
