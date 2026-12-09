/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ergo: {
          bg: "#F8FAFC",
          surface: "#FFFFFF",
          border: "#E2E8F0",
          ink: "#0F172A",
          muted: "#475569",
          sage: "#1D63ED",
          sageHover: "#1D4ED8",
          sageLight: "#EFF6FF",
          terracotta: "#0EA5E9",
          terracottaLight: "#F0F9FF",
        },
      },
      boxShadow: {
        soft: "0 10px 30px -6px rgba(15, 23, 42, 0.08)",
        card: "0 2px 12px -2px rgba(15, 23, 42, 0.05)",
      },
    },
  },
  plugins: [],
};
