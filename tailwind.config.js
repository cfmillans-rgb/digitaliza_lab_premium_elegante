/** @type {import('tailwindcss').Config} */
// Colores del tema: apuntan a las variables de src/_includes/partials/tema.css (el único lugar con colores).
// Usa estas clases (bg-page, bg-subtle, bg-surface, border-line, text-fg, text-fg-2, text-fg-3, bg-brand…)
// en vez de colores a mano. Dentro de un bloque con la clase .bloque-negro, las mismas clases dan la versión negra.
const colores = {
  page: 'var(--color-bg)',
  subtle: 'var(--color-bg-subtle)',
  surface: { DEFAULT: 'var(--color-surface)', 2: 'var(--color-surface-2)' },
  line: { DEFAULT: 'var(--color-border)', strong: 'var(--color-border-strong)' },
  field: { DEFAULT: 'var(--color-field)', line: 'var(--color-border-input)' },
  fg: { DEFAULT: 'var(--color-text)', 2: 'var(--color-text-2)', 3: 'var(--color-text-3)' },
  brand: { DEFAULT: 'var(--color-accent)', hover: 'var(--color-accent-hover)' },
  'on-brand': 'var(--color-on-accent)',
  success: 'var(--color-success)',
  focus: 'var(--color-focus)',
  block: 'var(--color-block)',
};

// Cortes de ancho en em: siguen la letra que cada persona eligió en su navegador (con la letra normal, 40em = 640 px)
const cortes = { sm: '40em', md: '48em', lg: '64em', xl: '80em', '2xl': '96em' };

module.exports = {
  content: ["./src/index.html", "./src/assets/js/**/*.js", "./src/consent.js.njk", "./src/_includes/**/*.njk"],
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
  colores,
  cortes,
}
