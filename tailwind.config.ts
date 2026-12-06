import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { brand: "var(--primary)", accent: "var(--accent)", surface: "var(--bg)" },
    fontFamily: { sans: ["var(--font-body)", "system-ui", "sans-serif"], head: ["var(--font-head)", "Impact", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
