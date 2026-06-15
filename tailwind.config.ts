import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#09090f",
        surface: "#0f0f1a",
        surface2: "#141428",
        border: "rgba(255,255,255,0.07)",
        neon: "#6c63ff",
        neon2: "#00f5d4",
        neonred: "#ff4d6d",
        t1: "#f0f0ff",
        t2: "#a0a0c0",
        t3: "#5a5a7a",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 16px rgba(108,99,255,0.4)",
        "neon-sm": "0 0 8px rgba(108,99,255,0.3)",
        "neon-cyan": "0 0 16px rgba(0,245,212,0.3)",
        "neon-red": "0 0 16px rgba(255,77,109,0.3)",
        card: "0 1px 3px rgba(0,0,0,0.4), 0 4px 24px rgba(0,0,0,0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
