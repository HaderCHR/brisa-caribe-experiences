# Brisa Caribe Experiences · landing page demostrativa

Landing page de una **marca ficticia y conceptual** de experiencias, excursiones y traslados privados en Punta Cana y la costa este de República Dominicana. Es un proyecto de portafolio: muestra cómo podría presentarse un negocio turístico local con una web propia, rápida y cuidada.

> **Concepto demostrativo.** Brisa Caribe Experiences no es una empresa real. No opera excursiones, no tiene vehículos, licencias ni acuerdos con terceros, y la web no publica precios, horarios, teléfonos ni correos. Los servicios, textos e imágenes son ilustrativos.

- **Demo publicada:** https://haderchr.github.io/brisa-caribe-experiences/
- **Informe técnico:** [`docs/INFORME_TECNICO_BRISA_CARIBE.pdf`](docs/INFORME_TECNICO_BRISA_CARIBE.pdf) (fuente editable en [`docs/INFORME_TECNICO_BRISA_CARIBE.md`](docs/INFORME_TECNICO_BRISA_CARIBE.md))

![Primera pantalla en escritorio](docs/capturas/escritorio-hero.jpg)

## Stack

| Capa | Herramienta | Versión |
| --- | --- | --- |
| Generador de sitio estático | [Astro](https://astro.build) | 7.4.13 |
| Plantillas y marcado | Componentes `.astro` (HTML + expresiones) | — |
| Estilos | CSS propio (variables, Grid, `clamp()`, consultas de contenedor), sin frameworks | — |
| Scripts del navegador | TypeScript, empaquetado por Astro (≈3 KB, incrustado) | — |
| Imágenes | Servicio de imágenes de Astro (sharp): AVIF + WebP en varios anchos | incluido en Astro |
| Fuentes | Newsreader (instancia display) y Hanken Grotesk, autoalojadas | SIL OFL 1.1 |
| QA en navegador y PDF | [playwright-core](https://playwright.dev) con Chrome o Edge ya instalados | 1.65.1 |
| Markdown → PDF | [marked](https://marked.js.org) | 18.3.0 |
| Pruebas unitarias | `node:test` (Node ejecuta TypeScript sin compilar) | Node ≥ 22.18 |

Sin backend, base de datos, CMS ni servicios de terceros: el resultado es HTML, CSS y unas pocas líneas de JavaScript.

## Requisitos

- [Node.js](https://nodejs.org) 22.18 o superior (probado con Node 26.13.1 en local y Node 24 en GitHub Actions).
- Para `npm run qa`, `npm run assets` y `npm run report`: Google Chrome o Microsoft Edge instalados.
- Conexión a internet en el primer `npm run build`: las fotos se descargan de Unsplash y se optimizan (después quedan en caché).

## Ejecutar en local

```bash
npm ci            # instala exactamente las versiones de package-lock.json
npm run dev       # servidor de desarrollo → http://localhost:4321/brisa-caribe-experiences/
npm run build     # genera la web estática en dist/
npm run preview   # sirve dist/ → http://localhost:4321/brisa-caribe-experiences/
```

## Comprobaciones

```bash
npm test                    # pruebas unitarias de la lógica del formulario
npm run build && npm run check   # comprobaciones estáticas del build (SEO, accesibilidad, enlaces, recursos, contacto)
npm run qa                  # QA en navegador real: 5 anchos, teclado, menú, formulario, movimiento reducido
npm run qa -- --capturas    # además guarda en docs/capturas/ las capturas del informe
npm run assets              # regenera public/og-image.jpg y public/apple-touch-icon.png desde el build
npm run report              # regenera docs/INFORME_TECNICO_BRISA_CARIBE.pdf desde el .md
```

## Estructura

```text
brisa-caribe-experiences/
├── .github/workflows/deploy.yml   # pruebas + build + check → GitHub Pages en cada push a main
├── astro.config.mjs               # URL pública, fuentes, imágenes remotas y CSP
├── docs/                          # informe técnico (.md y .pdf) y capturas reales
├── public/                        # favicon, icono táctil e imagen para compartir
├── scripts/                       # check-dist, qa, make-assets, build-report y utilidades del navegador
├── src/
│   ├── assets/fonts/              # fuentes woff2 y sus licencias OFL
│   ├── components/                # una pieza por sección: Header, Hero, Experiences, …, Footer
│   ├── data/
│   │   ├── site.ts                # ← CONFIGURACIÓN CENTRAL: marca, SEO, URL y contacto
│   │   ├── content.ts             # ← TODOS LOS TEXTOS Y LAS FOTOS de la página
│   │   └── channels.ts            # prepara los canales de contacto para mostrarlos
│   ├── layouts/Base.astro         # <head>: título, descripción, canonical, Open Graph, favicon
│   ├── pages/index.astro          # la página: orden de las secciones
│   ├── scripts/inquiry.ts         # lógica del formulario (redacción y canal), con pruebas
│   └── styles/global.css          # paleta, tipografía, botones y piezas compartidas
└── tests/inquiry.test.ts
```

## Editar el contenido

- **Textos de todas las secciones:** `src/data/content.ts`. Cada sección tiene su bloque (`hero`, `experiences`, `philosophy`, `process`, `moments`, `faq`, `contactCopy`, `footerCopy`).
- **Marca, título, descripción y modo demostración:** `src/data/site.ts` (`site`).
- **Colores y tipografía:** variables al inicio de `src/styles/global.css`.

## Activar el contacto real

Todo está en `src/data/site.ts`, objeto `contact`:

| Campo | Qué poner | Efecto |
| --- | --- | --- |
| `whatsapp` | Número internacional, solo dígitos (código de país + número, sin `+`) | El formulario abre WhatsApp con la consulta redactada; aparece en Contacto y en el pie |
| `email` | Correo real del negocio | Si no hay WhatsApp, el formulario abre el correo con la consulta; aparece enlazado |
| `instagram`, `facebook`, `tiktok` | URL completa del perfil | Aparecen enlazados en Contacto y en el pie |
| `address` | Zona o calle que el negocio quiera mostrar | Aparece como «Zona» |

Mientras `whatsapp` y `email` estén vacíos, el formulario funciona en **modo demostración**: valida los campos y enseña cómo quedaría la consulta, sin enviar nada a ningún sitio. Cuando la web sea de un negocio real con datos verificados, cambia también `site.isDemo` a `false`: se quitan los avisos de demostración y la etiqueta `noindex`. Quita además la pregunta «¿Brisa Caribe Experiences es una empresa real?» de `content.ts`.

## Sustituir las fotografías

Las fotos se definen en `photos` dentro de `src/data/content.ts`. Hay dos formas de cambiarlas:

1. **Otra foto de Unsplash:** cambia la ruta `photo-…` de la URL, el autor y el texto alternativo.
2. **Fotos propias del cliente (recomendado en un negocio real):** guarda el archivo en `src/assets/photos/`, impórtalo al principio de `content.ts` (`import playa from '../assets/photos/playa.jpg'`) y usa `src: playa` en lugar de la URL. Astro las optimiza igual.

Escribe siempre un texto alternativo que describa lo que se ve.

## Publicación

- **GitHub Pages (actual):** cada push a `main` ejecuta `.github/workflows/deploy.yml`, que prueba, compila, comprueba y publica `dist/`. En el repositorio, *Settings → Pages → Source* debe estar en **GitHub Actions**.
- **Dominio propio del cliente:** el dominio debe registrarse **a nombre del cliente**. Cambia `deploy.url` a `https://www.dominio.com` y `deploy.base` a `/` en `src/data/site.ts`, compila y configura el dominio en el proveedor (en GitHub Pages: *Settings → Pages → Custom domain* y los registros DNS que indica GitHub).
- **Alternativa: Cloudflare Workers con recursos estáticos.** Con `deploy.base` en `/` y `deploy.url` en la URL final, crea `wrangler.jsonc` en la raíz:

  ```jsonc
  {
    "name": "brisa-caribe-experiences",
    "compatibility_date": "2026-11-01",
    "assets": { "directory": "./dist" }
  }
  ```

  y ejecuta `npm run build` y después `npx wrangler deploy` (pide iniciar sesión en Cloudflare la primera vez). El dominio del cliente se conecta en *Workers & Pages → el proyecto → Settings → Domains & Routes*.

## Créditos

**Fotografías** ([Licencia de Unsplash](https://unsplash.com/license), uso gratuito; fotos ilustrativas, no del negocio):

| Uso | Autor | Foto | Lugar según Unsplash |
| --- | --- | --- | --- |
| Hero | Esteban Ponce | [MEaoA3TfOkU](https://unsplash.com/photos/MEaoA3TfOkU) | Isla Saona, República Dominicana |
| Mar adentro | Meg von Haartman | [31Ig3DBPRWI](https://unsplash.com/photos/31Ig3DBPRWI) | República Dominicana |
| Tierra adentro | Kseniia Zapiatkina | [eOfk1w7IJm8](https://unsplash.com/photos/eOfk1w7IJm8) | sin indicar |
| Agua dulce | Emely Marchena | [xl6G8HLFXHA](https://unsplash.com/photos/xl6G8HLFXHA) | República Dominicana |
| Traslados privados | Doug Bagg | [Mu7XEHC8Tts](https://unsplash.com/photos/Mu7XEHC8Tts) | sin indicar |
| Filosofía | Ardian Lumi | [59-Q81NyH_Y](https://unsplash.com/photos/59-Q81NyH_Y) | Punta Cana, República Dominicana |
| Cómo funciona | Asael Peña | [uwIqm8Pe2to](https://unsplash.com/photos/uwIqm8Pe2to) | República Dominicana |
| Momentos | Rodrigo Castro | [9DAalxJGXww](https://unsplash.com/photos/9DAalxJGXww) | Punta Cana, República Dominicana |
| Momentos | Jeffrey Valenzuela | [h5VTQ8h-vMk](https://unsplash.com/photos/h5VTQ8h-vMk) | República Dominicana |
| Momentos | Meg von Haartman | [_gCl8wCBdu4](https://unsplash.com/photos/_gCl8wCBdu4) | República Dominicana |
| Momentos | Conny Schneider | [gI1hJQVA2dw](https://unsplash.com/photos/gI1hJQVA2dw) | República Dominicana |
| Momentos | Joe deSousa | [v2WBFSBeOew](https://unsplash.com/photos/v2WBFSBeOew) | Punta Cana, República Dominicana |
| Momentos | Alfredo Abreu vasquez | [-PRBf9BtRBw](https://unsplash.com/photos/-PRBf9BtRBw) | República Dominicana |
| Contacto | Asael Peña | [88JPG9jp7D0](https://unsplash.com/photos/88JPG9jp7D0) | República Dominicana |

**Tipografías** (SIL Open Font License 1.1, licencias en `src/assets/fonts/`):

- *Newsreader*, de Production Type: instancia display generada con fontTools a partir del archivo variable de `@fontsource-variable/newsreader` 5.3.0 (eje `opsz` fijado en 60, peso 380–560; cursiva estática 400).
- *Hanken Grotesk*, de Alfredo Marco Pradil: archivo variable latino de `@fontsource-variable/hanken-grotesk` 5.3.0.
