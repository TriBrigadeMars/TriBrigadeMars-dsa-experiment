/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        dsa: {
          red: '#EC1F27',
          'red-dark': '#C0161D',
          black: '#231F20',
        },
      },
    },
    fontFamily: {
      sans: ['Arial', 'Helvetica', 'sans-serif'],
    },
  },
  plugins: [],
}
