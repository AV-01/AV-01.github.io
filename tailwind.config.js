/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts,css}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Host Grotesk"', 'sans-serif'],
        display: ['"Funnel Display"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', '"Source Code Pro"', 'Consolas', 'Monaco', 'monospace'],
      },
    },
  },
  plugins: [],
}

