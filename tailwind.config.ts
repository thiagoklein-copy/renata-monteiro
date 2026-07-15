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
        cream: "#F7F1E8",
        beige: "#EFE6D8",
        espresso: "#3B241D",
        "espresso-soft": "#4A3229",
        terracotta: "#C4785A",
        "terracotta-hover": "#B4684A",
        charcoal: "#2B221D",
        muted: "#6B5C52",
        card: "#EFE6D8",
        whatsapp: "#25D366",
        sage: "#7A8A7A",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        soft: "1.5rem",
        softer: "2rem",
      },
      boxShadow: {
        soft: "0 20px 50px -20px rgba(43, 34, 29, 0.18)",
        card: "0 12px 40px -16px rgba(43, 34, 29, 0.12)",
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};
export default config;
