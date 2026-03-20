import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        cork: {
          DEFAULT: "#c89b6d",
          dark: "#5a3e2b",
          light: "#dcb285",
        },
        paper: {
          DEFAULT: "#f5f5f5",
          yellow: "#f4e285",
          green: "#aee39a",
          pink: "#f2a3ba",
        },
        accent: {
          red: "#b30000",
        }
      },
      fontFamily: {
        handwritten: ['var(--font-caveat)', 'cursive'],
        typewriter: ['var(--font-special-elite)', 'monospace'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'corkboard-pattern': "url('/cork-pattern.png')",
        'paper-texture': "url('/paper-texture.png')",
      }
    },
  },
  plugins: [],
} satisfies Config;
