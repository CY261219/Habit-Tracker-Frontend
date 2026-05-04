/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1B4332',
        },
        cream: {
          DEFAULT: '#F5F5DC',
        },
        neutral: {
          900: '#171717', // Very Dark Gray
        }
      },
    },
  },
  plugins: [],
}
