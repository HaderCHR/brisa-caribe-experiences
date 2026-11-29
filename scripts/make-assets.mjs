// Genera la imagen para compartir (public/og-image.jpg, 1200×630) a partir del hero real
// y el icono táctil (public/apple-touch-icon.png, 180×180) a partir del símbolo de la marca.
// Uso: npm run build && npm run assets && npm run build
import { serveDist, launchBrowser } from './browser.mjs';

const { server, url } = await serveDist();
const { browser } = await launchBrowser();

const share = await browser.newContext({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
const page = await share.newPage();
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForFunction(() => document.querySelector('.hero img')?.complete);
await page.screenshot({ path: 'public/og-image.jpg', type: 'jpeg', quality: 84 });
await share.close();

const icon = await browser.newContext({ viewport: { width: 180, height: 180 } });
const iconPage = await icon.newPage();
await iconPage.setContent(`<body style="margin:0">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180" style="display:block">
    <rect width="180" height="180" fill="#f4efe6"/>
    <path d="M48 112a42 42 0 0 1 84 0z" fill="#e0754c"/>
    <path d="M24 114h132" stroke="#15302a" stroke-width="8"/>
  </svg></body>`);
await iconPage.screenshot({ path: 'public/apple-touch-icon.png' });
await icon.close();

await browser.close();
server.close();
console.log('Generados public/og-image.jpg y public/apple-touch-icon.png. Vuelve a compilar para incluirlos en dist/.');
