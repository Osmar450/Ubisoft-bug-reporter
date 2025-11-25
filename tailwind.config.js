/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ubisoft: {
          blue: '#0091F2',
          dark: '#0e0e0e',
          card: '#1a1a1a',
          text: '#f5f5f5',
          accent: '#4a9eff'
        }
      }
    },
  },
  plugins: [],
}
