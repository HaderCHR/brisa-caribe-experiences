// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { deploy } from './src/data/site.ts';

export default defineConfig({
  // URL pública: se edita en src/data/site.ts (deploy). Alimenta canonical y Open Graph.
  site: deploy.url,
  base: deploy.base,

  // Las fotos se enlazan por URL de Unsplash: al compilar, Astro las descarga y genera
  // versiones AVIF/WebP en varios anchos que se sirven desde el propio sitio.
  image: {
    domains: ['images.unsplash.com'],
  },

  // Fuentes autoalojadas (SIL OFL 1.1; archivos y licencias en src/assets/fonts).
  // Astro genera @font-face, enlaces de precarga y fuentes de respaldo con métricas ajustadas.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-display',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/newsreader-display-latin.woff2'],
            weight: '380 560',
            style: 'normal',
            display: 'swap',
          },
          {
            src: ['./src/assets/fonts/newsreader-display-italic-latin.woff2'],
            weight: '400',
            style: 'italic',
            display: 'swap',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Hanken Grotesk',
      cssVariable: '--font-text',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/hanken-grotesk-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],

  // Sin bloques de código Markdown en el sitio; desactivar Shiki mantiene todos los estilos compatibles con la CSP.
  markdown: {
    syntaxHighlight: false,
  },

  // Content Security Policy: Astro calcula los hashes de sus scripts y estilos y emite un <meta>.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'none'",
        "object-src 'none'",
      ],
    },
  },
});
