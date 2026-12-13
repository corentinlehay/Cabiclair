import { defineConfig } from 'vite';

// French typography on text nodes of index.html: non-breaking spaces before : ; ? ! » and after «,
// between a number and its unit. Scripts, styles and tags are left untouched.
function frenchTypography() {
  const NB = ' ', NNB = ' ';
  const fix = (t) => t
    .replace(/ ([:»])/g, NB + '$1')
    .replace(/« /g, '«' + NB)
    .replace(/ ([;?!])/g, NNB + '$1')
    .replace(/(\d) (€|%|h\b|min\b|minutes\b|semaines?\b|mois\b|jours?\b|Ko\b)/g, '$1' + NB + '$2')
    .replace(/(\d) (\d{3})\b/g, '$1' + NNB + '$2')
    .replace(/(\d\u00a0h) (\d)/g, '$1' + NB + '$2');
  return {
    name: 'french-typography',
    transformIndexHtml(html) {
      return html.replace(/(<(script|style|svg)[\s\S]*?<\/\2>)|(<[^>]+>)|([^<]+)/g, (m, block, _t, tag, text) => (text ? fix(text) : m));
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [frenchTypography()],
  build: { target: 'es2020', assetsInlineLimit: 0, cssCodeSplit: false },
});
