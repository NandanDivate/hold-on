import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#FFFFFF",
          surface: "#F5F7FA",
          ink: "#0B1220",
          muted: "#2D3748",
          border: "#1E293B",
          primary: "#0B4F6C",
          "primary-hover": "#083B52",
          safe: "#11612B",
          "safe-bg": "#E9F7EF",
          warn: "#7C4A03",
          "warn-bg": "#FEF6E6",
          danger: "#9B1C1C",
          "danger-bg": "#FDECEC",
        },
      },
    },
  },
  plugins: [],
};

export default config;
