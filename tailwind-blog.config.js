/** @type {import('tailwindcss').Config} */
// Mismos colores y fuentes que la portada (tailwind.config.js): el blog y las páginas legales usan el mismo tema.
const { colores } = require('./tailwind.config.js');

module.exports = {
  content: [
    "./src/blog.html",
    "./src/404.html",
    "./src/blog/**/*.html",
    "./src/terminos.html",
    "./src/privacidad.html",
    "./src/entrega-y-reembolso.html",
    "./src/datos-empresa.html",
    "./src/assets/js/**/*.js",
    "./src/consent.js.njk",
    "./src/_includes/**/*.njk",
  ],
  theme: {
    extend: {
      colors: colores,
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
