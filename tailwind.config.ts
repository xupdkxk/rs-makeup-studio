import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FFF9F7", blush: "#F8ECEA", rose: "#B98282",
        "rose-deep": "#8F5F61", latte: "#D8C2B8", ink: "#3F3434", muted: "#766767"
      },
      boxShadow: { soft: "0 16px 45px rgba(85, 57, 57, .08)", card: "0 8px 28px rgba(85, 57, 57, .07)" },
      borderRadius: { "4xl": "2rem" }
    }
  },
  plugins: []
} satisfies Config;
