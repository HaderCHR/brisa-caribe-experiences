// Genera docs/INFORME_TECNICO_BRISA_CARIBE.pdf a partir de su fuente Markdown.
// Markdown → HTML (marked) → PDF con Chrome o Edge (playwright-core, Chromium 131 o posterior por
// los márgenes @page), con las fuentes de la web, índice enlazado, cabecera discreta y numeración.
// Uso: npm run report
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { marked } from 'marked';
import { launchBrowser } from './browser.mjs';

const SRC = 'docs/INFORME_TECNICO_BRISA_CARIBE.md';
const OUT = 'docs/INFORME_TECNICO_BRISA_CARIBE.pdf';
const TMP = 'qa-output/informe.html';

const slug = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Los h2 forman el índice; cada encabezado recibe un id para enlazarlo.
const toc = [];
marked.use({
  renderer: {
    heading({ tokens, depth, text }) {
      const id = slug(text);
      if (depth === 2) toc.push({ id, text });
      return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    },
  },
});

const date = new Intl.DateTimeFormat('es', { dateStyle: 'long' }).format(new Date());
const body = marked.parse((await readFile(SRC, 'utf8')).replaceAll('{{fecha}}', date));
const index = `<nav class="toc"><h2>Índice</h2><ol>${toc
  .map((item) => `<li><a href="#${item.id}">${item.text}</a></li>`)
  .join('')}</ol></nav>`;
const font = (file) => pathToFileURL(resolve('src/assets/fonts', file)).href;

const css = `
@font-face { font-family: 'Newsreader'; src: url('${font('newsreader-display-latin.woff2')}') format('woff2'); font-weight: 380 560; }
@font-face { font-family: 'Newsreader'; src: url('${font('newsreader-display-italic-latin.woff2')}') format('woff2'); font-style: italic; font-weight: 400; }
@font-face { font-family: 'Hanken Grotesk'; src: url('${font('hanken-grotesk-latin-wght-normal.woff2')}') format('woff2'); font-weight: 100 900; }
@page {
  size: A4;
  margin: 20mm 17mm 18mm;
  @top-left { content: 'Brisa Caribe Experiences · Informe técnico'; font: 7pt 'Hanken Grotesk', Arial, sans-serif; color: #6b7a74; }
  @top-right { content: 'Concepto demostrativo'; font: 7pt 'Hanken Grotesk', Arial, sans-serif; color: #6b7a74; }
  @bottom-right { content: 'Página ' counter(page) ' de ' counter(pages); font: 7pt 'Hanken Grotesk', Arial, sans-serif; color: #6b7a74; }
}
/* La portada va a sangre y sin cabecera ni número. */
@page :first {
  margin: 0;
  @top-left { content: none; }
  @top-right { content: none; }
  @bottom-right { content: none; }
}
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
/* Sin ligaduras: el texto del PDF se puede buscar y copiar tal cual («fi», «fl»). */
body { margin: 0; font: 400 9.6pt/1.55 'Hanken Grotesk', Arial, sans-serif; font-variant-ligatures: no-common-ligatures; color: #15302a; }
h1, h2, h3 { font-family: 'Newsreader', Georgia, serif; font-weight: 450; line-height: 1.15; color: #15302a; break-after: avoid; }
h2 { font-size: 18pt; margin: 20pt 0 8pt; padding-top: 9pt; border-top: 1px solid #d9d0bf; }
h3 { font-size: 12.5pt; margin: 13pt 0 4pt; }
p, ul, ol { margin: 0 0 6.5pt; }
li { margin: 0 0 2.5pt; }
li, tr, pre, blockquote, figure { break-inside: avoid; }
a { color: #a9472a; text-decoration: none; }
strong { font-weight: 650; }
code { font-family: Consolas, 'Courier New', monospace; font-size: 8.4pt; background: #f1ece3; padding: 0 2pt; border-radius: 2px; }
pre { background: #f4efe6; border: 1px solid #e3dccf; padding: 7pt 9pt; font-size: 8pt; line-height: 1.45; white-space: pre-wrap; word-break: break-word; }
pre code { background: none; padding: 0; font-size: inherit; }
table { width: 100%; border-collapse: collapse; margin: 3pt 0 9pt; font-size: 8.4pt; }
th { text-align: left; font-weight: 650; border-bottom: 1.2px solid #15302a; padding: 3.5pt 5pt; vertical-align: bottom; }
td { border-bottom: 1px solid #e3dccf; padding: 3.5pt 5pt; vertical-align: top; }
blockquote { margin: 8pt 0; padding: 6pt 11pt; border-left: 3px solid #e0754c; background: #f7f3ec; }
blockquote p:last-child { margin: 0; }
figure { margin: 6pt 0 12pt; }
figure img { display: block; max-width: 100%; max-height: 112mm; margin: 0 auto; border: 1px solid #e3dccf; }
figure.pair { display: flex; justify-content: center; gap: 8pt; align-items: flex-start; margin-bottom: 0; }
figure.pair img { max-width: 49%; max-height: 150mm; margin: 0; }
figcaption { margin-top: 4pt; font-size: 8.2pt; color: #4b5d57; }
.swatch { display: inline-block; width: 10pt; height: 10pt; border-radius: 2px; vertical-align: -1.5pt; border: 1px solid rgb(0 0 0 / 0.15); }
.page-break { break-after: page; }
/* El relleno superior mantiene el acento de «Índice» dentro de su caja: si sobresale, Chromium
   lo pinta también al pie de la página anterior. */
.toc { break-before: page; break-after: page; padding-top: 8pt; }
.toc h2 { border: 0; margin-top: 0; padding-top: 0; }
.toc ol { list-style: none; padding: 0; margin: 0; }
.toc li { padding: 5pt 0; border-bottom: 1px solid #e3dccf; font-size: 10.5pt; }
.toc a { color: #15302a; }
.cover { height: 297mm; overflow: hidden; padding: 20mm 20mm 18mm; background: #f4efe6; display: flex; flex-direction: column; }
.cover__brand { display: flex; align-items: center; gap: 8pt; font: 500 15pt 'Newsreader', serif; }
.cover__brand svg { width: 30pt; }
.cover__brand small { display: block; font: 600 5.5pt 'Hanken Grotesk', sans-serif; letter-spacing: 0.34em; text-transform: uppercase; }
.cover__kicker { margin: 30mm 0 6pt; font-size: 8.5pt; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; }
.cover h1 { margin: 0 0 8pt; font-size: 38pt; font-weight: 420; letter-spacing: -0.02em; }
.cover__sub { max-width: 125mm; font-size: 12pt; line-height: 1.45; color: #4b5d57; }
.cover__shot { margin: auto 0 9mm; border: 1px solid #ddd4c4; }
.cover__meta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8pt; margin: 0; padding-top: 8pt; border-top: 1px solid #15302a; font-size: 8.4pt; }
.cover__meta dt { font-weight: 650; }
.cover__meta dd { margin: 0; color: #4b5d57; }
`;

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8">
<base href="${pathToFileURL(resolve('docs')).href}/">
<title>Informe técnico · Brisa Caribe Experiences</title><style>${css}</style></head>
<body>${body.replace('<!-- indice -->', index)}</body></html>`;

await mkdir('qa-output', { recursive: true });
await writeFile(TMP, html);

const { browser } = await launchBrowser();
const page = await browser.newPage();
await page.goto(pathToFileURL(resolve(TMP)).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
// Cabecera y numeración salen de los márgenes @page del CSS (sin ellos en la portada).
await page.pdf({ path: OUT, preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log(`PDF generado: ${OUT} (${date})`);
