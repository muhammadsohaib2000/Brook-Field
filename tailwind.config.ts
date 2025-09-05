import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      screens: {
        xs: "400px", // Custom extra small breakpoint
        sm: "600px", // Modified small breakpoint
        md: "800px", // Modified medium breakpoint
        lg: "1024px", // Default large
        xl: "1280px", // Default extra-large
        "2xl": "1536px", // Default 2xl
        "3xl": "1800px", // Custom extra-large breakpoint
      },
    },
  },
  plugins: [],
} satisfies Config;
