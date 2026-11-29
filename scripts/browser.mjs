// Utilidades compartidas por qa.mjs, make-assets.mjs y build-report.mjs:
// un servidor estático mínimo para dist/ (respetando la base de GitHub Pages) y un navegador
// Chromium ya instalado en el equipo (Chrome o Edge), sin descargar navegadores.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { deploy } from '../src/data/site.ts';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

export const base = deploy.base.replace(/\/?$/, '/');

/** Sirve `root` en http://127.0.0.1:<puerto libre><base>. */
export async function serveDist(root = 'dist') {
  const dir = resolve(root);
  const server = createServer(async (req, res) => {
    const { pathname } = new URL(req.url ?? '/', 'http://localhost');
    if (!pathname.startsWith(base)) return res.writeHead(404).end();
    let rel = decodeURIComponent(pathname.slice(base.length));
    if (rel === '' || rel.endsWith('/')) rel += 'index.html';
    const file = normalize(join(dir, rel));
    if (!file.startsWith(dir)) return res.writeHead(403).end();
    try {
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body);
    } catch {
      res.writeHead(404).end('not found');
    }
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const { port } = server.address();
  return { server, url: `http://127.0.0.1:${port}${base}` };
}

/** Chrome o Edge instalados; BROWSER_PATH permite indicar otro ejecutable. */
export async function launchBrowser() {
  const attempts = process.env.BROWSER_PATH
    ? [{ executablePath: process.env.BROWSER_PATH }]
    : [{ channel: 'chrome' }, { channel: 'msedge' }];
  for (const options of attempts) {
    try {
      const browser = await chromium.launch(options);
      return { browser, name: `${options.channel ?? 'custom'} ${browser.version()}` };
    } catch {
      // probar el siguiente
    }
  }
  throw new Error('No se encontró Chrome ni Edge. Indica la ruta del navegador con BROWSER_PATH.');
}
