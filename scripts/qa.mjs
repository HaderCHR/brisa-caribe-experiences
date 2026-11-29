// QA en un navegador real sobre el build. Uso: npm run build && npm run qa [-- --capturas]
// Usa Chrome o Edge instalados (playwright-core no descarga navegadores). Revisa cinco anchos,
// teclado, menú móvil, formulario demostrativo, preguntas, movimiento reducido y errores de consola.
// Las capturas van a qa-output/; con --capturas, la selección del informe va a docs/capturas/.
import { mkdir, writeFile } from 'node:fs/promises';
import { serveDist, launchBrowser } from './browser.mjs';

const OUT = 'qa-output';
const DOCS = 'docs/capturas';
const saveDocs = process.argv.includes('--capturas');
const VIEWPORTS = [
  [1440, 900],
  [1024, 768],
  [768, 1024],
  [390, 844],
  [320, 640],
];

const results = [];
const check = (ok, label, detail = '') => results.push({ ok: Boolean(ok), label, detail: String(detail) });
const jpeg = (name) => ({ path: `${DOCS}/${name}.jpg`, type: 'jpeg', quality: 80 });

const { server, url } = await serveDist();
const { browser, name } = await launchBrowser();
await mkdir(OUT, { recursive: true });
if (saveDocs) await mkdir(DOCS, { recursive: true });
console.log(`Navegador: ${name} · ${url}\n`);

function watch(page) {
  const problems = [];
  page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => problems.push(`requestfailed: ${r.url()}`));
  page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()}: ${r.url()}`));
  return problems;
}

/** Carga la página y la recorre entera para que las imágenes diferidas se descarguen. */
async function loadAll(page) {
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    for (const img of document.images) {
      img.scrollIntoView({ block: 'center' });
      await new Promise((done) => setTimeout(done, 150));
    }
  });
  // Se espera al final de la página: volver arriba antes cancelaría la carga diferida pendiente.
  await page
    .waitForFunction(() => [...document.images].every((img) => img.complete && img.naturalWidth > 0), null, { timeout: 20000 })
    .catch(() => {});
  await page.evaluate(() => window.scrollTo(0, 0));
}

// 1) Cinco anchos: desbordamiento, imágenes, consola, tamaño táctil y primera pantalla.
for (const [w, h] of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const problems = watch(page);
  await loadAll(page);
  const r = await page.evaluate(() => {
    const visible = (el) => {
      const s = getComputedStyle(el);
      const b = el.getBoundingClientRect();
      return s.display !== 'none' && s.visibility !== 'hidden' && b.width > 0 && b.height > 0;
    };
    const targets = [...document.querySelectorAll('a, button, summary, input, textarea')]
      .filter(visible)
      .filter((el) => !(el.tagName === 'A' && el.closest('p'))); // enlaces dentro de un párrafo
    const small = targets
      .map((el) => ({ el, box: (el.matches('input[type=checkbox]') ? el.parentElement : el).getBoundingClientRect() }))
      .filter(({ box }) => box.height < 43.5)
      .map(({ el, box }) => `${el.tagName.toLowerCase()} «${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 28)}» ${Math.round(box.height)}px`);
    const h1 = document.querySelector('h1');
    const hero = document.querySelector('.hero').getBoundingClientRect().height;
    const header = document.querySelector('.site-header').getBoundingClientRect().height;
    return {
      broken: [...document.images].filter((img) => !img.naturalWidth).map((img) => img.currentSrc || img.src),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      small,
      fill: (hero + header) / window.innerHeight,
      h1Lines: Math.round(h1.getBoundingClientRect().height / parseFloat(getComputedStyle(h1).lineHeight)),
      sections: [...document.querySelectorAll('main > section')].map(
        (s) => `${s.id || 'hero'} ${(s.getBoundingClientRect().height / window.innerHeight).toFixed(2)}`,
      ),
    };
  });
  check(r.overflow <= 0, `${w}px · sin desplazamiento horizontal`, `${r.overflow}px de más`);
  check(!r.broken.length, `${w}px · todas las imágenes cargan`, r.broken.join(', '));
  check(!problems.length, `${w}px · sin errores de consola ni peticiones fallidas`, problems.join(' | '));
  check(!r.small.length, `${w}px · objetivos táctiles de 44 px o más`, r.small.join('; '));
  check(r.fill >= 0.99, `${w}px · el hero ocupa la primera pantalla`, r.fill.toFixed(2));
  console.log(`  ${w}x${h} · titular en ${r.h1Lines} líneas · alto de secciones (pantallas): ${r.sections.join(' · ')}`);
  await page.screenshot({ path: `${OUT}/${w}-primera-pantalla.png` });
  if (w === 1440 || w === 390) await page.screenshot({ path: `${OUT}/${w}-completa.png`, fullPage: true });
  await ctx.close();
}

// 2) Escritorio con movimiento: teclado, momento tipográfico, preguntas, tarjetas y formulario.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const problems = watch(page);
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(1600);

  await page.keyboard.press('Tab');
  let focused = await page.evaluate(() => document.activeElement?.className ?? '');
  if (!focused.includes('skip-link')) await page.keyboard.press('Tab'); // Chromium headless a veces ignora el primer Tab
  const skip = await page.evaluate(() => {
    const el = document.activeElement;
    return { cls: el?.className ?? '', top: el?.getBoundingClientRect().top ?? -1, outline: el ? getComputedStyle(el).outlineStyle : 'none' };
  });
  check(skip.cls.includes('skip-link') && skip.top >= 0, 'teclado · el primer Tab muestra «Saltar al contenido»');
  check(skip.outline !== 'none', 'teclado · anillo de foco visible', skip.outline);
  await page.keyboard.press('Enter');
  check(await page.evaluate(() => document.activeElement?.id === 'contenido'), 'teclado · «Saltar al contenido» lleva el foco al contenido');

  await page.locator('#filosofia').scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, window.innerHeight * 0.5));
  await page.waitForTimeout(500);
  const lit = await page.evaluate(() => {
    const s = document.querySelector('[data-highlight]');
    return { armed: s.classList.contains('is-lit'), on: s.querySelectorAll('span.on').length, total: s.querySelectorAll('span').length };
  });
  check(lit.armed && lit.on > 0, 'momento tipográfico · las palabras se encienden al desplazarse', `${lit.on}/${lit.total}`);

  const summaries = page.locator('.faq__item summary');
  await summaries.nth(0).click();
  await summaries.nth(1).click();
  const open = await page.evaluate(() => [...document.querySelectorAll('.faq__item')].map((d) => d.open));
  check(open[1] && !open[0], 'preguntas · se abren con clic, una cada vez', open.join(','));

  await page.locator('.exp__link').first().click();
  await page.waitForTimeout(900);
  check(
    (await page.isChecked('input[data-id="mar"]')) && (await page.evaluate(() => location.hash)) === '#contacto',
    'experiencias · «Consultar» lleva al formulario con la experiencia marcada',
  );

  check(
    await page.evaluate(() => getComputedStyle(document.querySelector('[data-result]')).display === 'none'),
    'formulario · el recuadro de resultado está oculto antes de enviar',
  );
  await page.click('#consulta button[type=submit]');
  const v = await page.evaluate(() => {
    const input = document.querySelector('#f-nombre');
    return {
      invalid: input.getAttribute('aria-invalid'),
      shown: !document.querySelector('#f-nombre-error').hidden,
      focus: document.activeElement?.id,
      described: input.getAttribute('aria-describedby'),
    };
  });
  check(
    v.invalid === 'true' && v.shown && v.focus === 'f-nombre' && v.described === 'f-nombre-error',
    'formulario · valida los obligatorios, muestra el error junto al campo y lo enfoca',
    JSON.stringify(v),
  );

  const popups = [];
  page.on('popup', (p) => popups.push(p.url()));
  await page.fill('#f-nombre', 'Ana');
  await page.fill('#f-personas', '4');
  await page.fill('#f-fechas', 'segunda semana de marzo');
  await page.click('#consulta button[type=submit]');
  await page.waitForTimeout(600);
  const res = await page.evaluate(() => ({
    visible: !document.querySelector('[data-result]').hidden,
    text: document.querySelector('[data-preview]').textContent,
    status: document.querySelector('[data-status]').textContent,
    live: document.querySelector('[data-live]').textContent,
    errors: [...document.querySelectorAll('.field__error')].filter((e) => !e.hidden).length,
  }));
  check(res.visible && !res.errors && res.text.includes('Soy Ana') && res.text.includes('Mar adentro'), 'formulario · redacta la consulta con los datos introducidos');
  check(!popups.length && /No se ha enviado nada/.test(res.status) && res.live, 'formulario · en modo demostración no abre ningún canal y lo anuncia');
  check(page.url().startsWith(url), 'formulario · no navega fuera de la página');
  if (saveDocs) {
    // La cabecera fija taparía el inicio del formulario en la captura (CSSOM: permitido por la CSP).
    await page.evaluate(() => (document.querySelector('.site-header').style.position = 'relative'));
    await page.locator('#consulta').screenshot(jpeg('formulario-demo'));
  }
  check(!problems.length, '1440px interactivo · sin errores de consola', problems.join(' | '));
  await ctx.close();
}

// 3) Móvil: menú a pantalla completa.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const problems = watch(page);
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(1600);
  if (saveDocs) await page.screenshot(jpeg('movil-hero'));
  await page.click('[data-menu-open]');
  await page.waitForTimeout(500);
  const opened = await page.evaluate(() => ({
    open: document.querySelector('#menu').open,
    expanded: document.querySelector('[data-menu-open]').getAttribute('aria-expanded'),
    inside: document.querySelector('#menu').contains(document.activeElement),
  }));
  check(opened.open && opened.expanded === 'true' && opened.inside, 'menú móvil · se abre, anuncia su estado y lleva el foco dentro');
  if (saveDocs) await page.screenshot(jpeg('movil-menu'));
  await page.keyboard.press('Escape');
  const closed = await page.evaluate(() => ({
    open: document.querySelector('#menu').open,
    expanded: document.querySelector('[data-menu-open]').getAttribute('aria-expanded'),
  }));
  check(!closed.open && closed.expanded === 'false', 'menú móvil · Esc lo cierra y actualiza aria-expanded');
  await page.click('[data-menu-open]');
  await page.click('#menu a[href="#momentos"]');
  await page.waitForTimeout(1200);
  const went = await page.evaluate(() => ({
    open: document.querySelector('#menu').open,
    hash: location.hash,
    top: Math.round(document.querySelector('#momentos').getBoundingClientRect().top),
  }));
  check(!went.open && went.hash === '#momentos' && Math.abs(went.top) < 120, 'menú móvil · un enlace cierra el menú y lleva a su sección', JSON.stringify(went));
  check(!problems.length, '390px interactivo · sin errores de consola', problems.join(' | '));
  await ctx.close();
}

// 4) Movimiento reducido y capturas del informe.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', bypassCSP: true });
  const page = await ctx.newPage();
  await loadAll(page);
  const rm = await page.evaluate(() => ({
    lit: document.querySelector('[data-highlight]').classList.contains('is-lit'),
    opacity: getComputedStyle(document.querySelector('.hero__line')).opacity,
    smooth: getComputedStyle(document.documentElement).scrollBehavior,
  }));
  check(!rm.lit && rm.opacity === '1' && rm.smooth !== 'smooth', 'movimiento reducido · sin animaciones y con todo el texto visible', JSON.stringify(rm));

  const outline = await page.evaluate(() =>
    [...document.querySelectorAll('h1, h2, h3')].map((h) => `${h.tagName} ${h.textContent.trim().replace(/\s+/g, ' ')}`),
  );
  await writeFile(`${OUT}/encabezados.txt`, outline.join('\n'));
  // Texto sin maquetar (buscadores, lectores) frente a texto visible: deben separar igual las palabras.
  // Una palabra del texto sin maquetar que no existe en el visible delata líneas pegadas («privadasen»).
  const glued = await page.evaluate(() => {
    const words = (s) => s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    return [...document.querySelectorAll('h1, h2, h3, a, button')]
      .filter((el) => {
        const visible = new Set(words(el.innerText));
        return words(el.textContent).some((w) => !visible.has(w));
      })
      .map((el) => el.textContent.trim().slice(0, 40));
  });
  check(!glued.length, 'texto · encabezados y enlaces conservan los espacios entre palabras', glued.join(' | '));

  if (saveDocs) {
    await page.screenshot(jpeg('escritorio-hero'));
    await page.addStyleTag({ content: '.site-header{position:relative!important}' });
    for (const id of ['experiencias', 'filosofia', 'como-funciona', 'momentos', 'preguntas', 'contacto']) {
      await page.locator(`#${id}`).screenshot(jpeg(`escritorio-${id}`));
    }
    await page.locator('.site-footer').screenshot(jpeg('escritorio-pie'));

    const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'reduce', bypassCSP: true });
    const m = await mobile.newPage();
    await loadAll(m);
    await m.addStyleTag({ content: '.site-header{position:relative!important}' });
    for (const id of ['experiencias', 'contacto']) {
      await m.evaluate((target) => document.getElementById(target).scrollIntoView(), id);
      await m.waitForTimeout(300);
      await m.screenshot(jpeg(`movil-${id}`));
    }
    await mobile.close();
  }
  await ctx.close();
}

await browser.close();
server.close();

for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.label}${!r.ok && r.detail ? ` → ${r.detail}` : ''}`);
const failed = results.filter((r) => !r.ok).length;
await writeFile(`${OUT}/qa-report.json`, JSON.stringify({ date: new Date().toISOString(), browser: name, results }, null, 2));
console.log(`\n${results.length - failed}/${results.length} comprobaciones superadas · detalle en ${OUT}/qa-report.json`);
process.exit(failed ? 1 : 0);
