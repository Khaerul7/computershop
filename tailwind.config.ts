import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Load Syne via next/font or Google Fonts in layout.tsx
        // then reference it as font-[Syne] with Tailwind arbitrary values
      },
      colors: {
        brand: {
          50:  "#F8F8F6",
          100: "#EFEDE8",
          200: "#D8D6D0",
          400: "#9A9892",
          600: "#5C5B57",
          800: "#1E1E1C",
        },
      },
      borderRadius: {
        sm: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
