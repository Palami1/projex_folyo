/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#222831",
        card: "#393E46",
        primary: "#00ADB5",
        light: "#EEEEEE"
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 10px #00ADB5, 0 0 20px #00ADB5' },
          '100%': { boxShadow: '0 0 20px #00ADB5, 0 0 40px #00ADB5' },
        }
      }
    },
  },
  plugins: [],
}
