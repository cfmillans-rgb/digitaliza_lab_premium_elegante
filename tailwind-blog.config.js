/** @type {import('tailwindcss').Config} */
// Mismos colores, fuentes y cortes que la portada (tailwind.config.js): el blog y las páginas legales usan el mismo tema.
const { colores, cortes } = require('./tailwind.config.js');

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
      screens: cortes,
      colors: colores,
      fontFamily: {
        sans: 'var(--letra)', // definida en src/_includes/partials/tema.css
      },
    },
  },
  plugins: [],
}
