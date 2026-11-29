// Comprobaciones estáticas del build. Uso: npm run build && npm run check
// Sin dependencias: lee dist/index.html y verifica SEO, accesibilidad básica, enlaces,
// recursos locales y que no se publique ningún dato de contacto inventado.
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { site, deploy, contact } from '../src/data/site.ts';

const DIST = 'dist';
const base = deploy.base.replace(/\/?$/, '/');
const html = await readFile(join(DIST, 'index.html'), 'utf8');
const results = [];
const check = (ok, label, detail = '') => results.push({ ok: Boolean(ok), label, detail });

const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) ?? [])[1];
const meta = (key) => {
  const tag = html.match(new RegExp(`<meta[^>]+(?:name|property)="${key}"[^>]*>`));
  return tag ? attr(tag[0], 'content') : undefined;
};

// --- Documento y SEO ---
check(/<html[^>]*\slang="es"/.test(html), 'idioma del documento: es');
check(/<title>[^<]{10,}<\/title>/.test(html), 'título presente');
check((meta('description') ?? '').length >= 50, 'meta description presente');
const canonical = (html.match(/<link[^>]+rel="canonical"[^>]*>/) ?? [''])[0];
check(attr(canonical, 'href') === `${deploy.url}${base}`, 'canonical apunta a la URL publicada', attr(canonical, 'href'));
for (const key of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card']) {
  check(meta(key), `etiqueta ${key}`);
}
check((meta('og:image') ?? '').startsWith('https://'), 'og:image con URL absoluta');
check(/rel="icon"[^>]+favicon\.svg/.test(html), 'favicon enlazado');
check(/<meta http-equiv="content-security-policy"/i.test(html), 'Content-Security-Policy presente');
check(!/application\/ld\+json/.test(html), 'sin datos estructurados de negocio ficticio');
if (site.isDemo) {
  check(/name="robots" content="noindex/.test(html), 'noindex activo en modo demostración');
  check(html.includes('marca ficticia'), 'aviso de marca ficticia en la página');
}

// --- Estructura y accesibilidad ---
check((html.match(/<h1[\s>]/g) ?? []).length === 1, 'un único h1');
const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
check(levels.every((l, i) => i === 0 || l <= levels[i - 1] + 1), 'encabezados sin saltos de nivel', levels.join(' '));
check(/class="skip-link"[^>]*href="#contenido"|href="#contenido"[^>]*class="skip-link"/.test(html), 'enlace para saltar al contenido');
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const anchors = [...html.matchAll(/\shref="#([^"]+)"/g)].map((m) => m[1]);
const missing = [...new Set(anchors.filter((a) => !ids.has(a)))];
check(!missing.length, `anclas internas con destino (${anchors.length})`, missing.join(', '));
const labelled = [...html.matchAll(/<(input|textarea)\b[^>]*>/g)]
  .map((m) => m[0])
  .filter((t) => attr(t, 'type') !== 'checkbox' && attr(t, 'type') !== 'hidden')
  .every((t) => new RegExp(`<label[^>]+for="${attr(t, 'id')}"`).test(html));
check(labelled, 'cada campo del formulario tiene su etiqueta');

// --- Imágenes ---
const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
check(imgs.length >= 14, `imágenes en la página (${imgs.length})`);
check(imgs.every((t) => (attr(t, 'alt') ?? '').trim().length > 10), 'todas las imágenes tienen texto alternativo útil');
check(imgs.every((t) => attr(t, 'width') && attr(t, 'height')), 'todas las imágenes declaran width y height');
const lazy = imgs.filter((t) => attr(t, 'loading') === 'lazy').length;
check(lazy === imgs.length - 1 && attr(imgs[0], 'fetchpriority') === 'high', 'carga diferida salvo la foto del hero, que va con prioridad alta', `${lazy}/${imgs.length} diferidas`);
check(/type="image\/avif"/.test(html), 'fuentes AVIF en <picture>');

// --- Recursos locales y externos ---
const urls = [...html.matchAll(/\s(?:href|src|srcset|content)="([^"]+)"/g)]
  .flatMap((m) => m[1].split(',').map((part) => part.trim().split(/\s+/)[0]))
  .map((u) => (u.startsWith(deploy.url) ? u.slice(deploy.url.length) : u))
  .filter((u) => u.startsWith(base));
const absent = [];
for (const u of new Set(urls)) {
  const rel = decodeURIComponent(u.slice(base.length).split(/[?#]/)[0]) || 'index.html';
  try {
    await stat(join(DIST, rel));
  } catch {
    absent.push(rel);
  }
}
check(!absent.length, `recursos locales existentes (${new Set(urls).size})`, absent.join(', '));
const external = [...html.matchAll(/<(?:script|link|img|source)\b[^>]*\s(?:src|href|srcset)="(https?:[^"]+)"/g)]
  .map((m) => m[1])
  .filter((u) => !u.startsWith(deploy.url));
check(!external.length, 'sin scripts, estilos ni imágenes de terceros', external.join(', '));

// --- Contacto: nada inventado ---
check(!/href="tel:/.test(html), 'sin enlaces telefónicos');
if (!contact.whatsapp) check(!/href="https:\/\/wa\.me/.test(html), 'sin enlaces de WhatsApp mientras no haya número configurado');
if (!contact.email) check(!/href="mailto:/.test(html), 'sin enlaces de correo mientras no haya dirección configurada');
const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');
// Mayúsculas exactas en TODO/FIXME: «todo» es una palabra normal en español.
check(!/\b(lorem|ipsum)\b/i.test(text) && !/\b(TODO|FIXME|undefined|NaN)\b|\[object Object\]/.test(text), 'sin texto de relleno ni restos de plantilla');

// --- Peso del build ---
async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else out.push({ path, size: (await stat(path)).size });
  }
  return out;
}
const files = await walk(DIST);
const kb = (re) => Math.round(files.filter((f) => re.test(f.path)).reduce((a, f) => a + f.size, 0) / 1024);
// Astro incrusta los scripts pequeños en el HTML: se suman a los archivos .js.
const inlineJs = (html.match(/<script\b[^>]*>[\s\S]*?<\/script>/g) ?? []).reduce((a, s) => a + s.length, 0);
const js = Math.round(kb(/\.js$/) + inlineJs / 1024);
check(js < 30, `JavaScript total por debajo de 30 KB (${js} KB, incluido el incrustado)`);

for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.label}${r.detail && !r.ok ? ` → ${r.detail}` : ''}`);
console.log(
  `\nPeso de dist/: HTML ${kb(/\.html$/)} KB · CSS ${kb(/\.css$/)} KB · JS ${js} KB · fuentes ${kb(/\.woff2$/)} KB · ` +
    `imágenes (todas las variantes) ${(kb(/\.(avif|webp|jpe?g|png|svg)$/) / 1024).toFixed(1)} MB · ${files.length} archivos`,
);
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} comprobaciones superadas.`);
process.exit(failed ? 1 : 0);
