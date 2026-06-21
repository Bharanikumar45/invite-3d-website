/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-blue': '#0a0e27',
        'dark-blue': '#1a1a3e',
        'cyan-accent': '#00d4ff',
        'purple-accent': '#ff006e',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      backdropBlur: {
        md: '10px',
      },
    },
  },
  plugins: [],
}
