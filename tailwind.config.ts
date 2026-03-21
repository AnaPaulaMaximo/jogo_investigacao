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
        wood: {
          dark: "#2A1810",
          DEFAULT: "#3E2723",
          light: "#5C3A21",
        },
        paper: {
          DEFAULT: "#F4E4C1",
          dark: "#D4C4A1",
          light: "#FFF8E7",
        },
        ink: {
          black: "#111111",
          faded: "#333333",
          red: "#8B0000",
        },
        brass: {
          DEFAULT: "#B8860B",
          light: "#DAA520",
        }
      },
      fontFamily: {
        handwritten: ['var(--font-caveat)', 'cursive'],
        typewriter: ['var(--font-special-elite)', 'monospace'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'vintage-wallpaper': "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 10px)",
        'cork-texture': "radial-gradient(circle, #3E2723 10%, transparent 20%), radial-gradient(circle, #3E2723 10%, transparent 20%)",
        'wood-texture': "linear-gradient(to bottom, #2A1810, #3E2723, #2A1810)",
      }
    },
  },
  plugins: [],
} satisfies Config;
