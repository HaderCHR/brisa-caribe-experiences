<section class="cover">
  <div class="cover__brand">
    <svg viewBox="0 0 40 24" aria-hidden="true"><path d="M11 19.25a9 9 0 0 1 18 0z" fill="#e0754c"/><path d="M1 19.25h38" stroke="#15302a" stroke-width="1.5" fill="none"/></svg>
    <span>Brisa Caribe <small>Experiences</small></span>
  </div>
  <p class="cover__kicker">Informe técnico</p>
  <h1>Brisa Caribe Experiences</h1>
  <p class="cover__sub">Landing page demostrativa para una marca ficticia de experiencias, excursiones y traslados privados en Punta Cana y la costa este de República Dominicana.</p>
  <img class="cover__shot" src="capturas/escritorio-hero.jpg" alt="Primera pantalla de la web en escritorio">
  <dl class="cover__meta">
    <div><dt>Fecha de generación</dt><dd>{{fecha}}</dd></div>
    <div><dt>Tipo de proyecto</dt><dd>Concepto demostrativo de portafolio</dd></div>
    <div><dt>Stack</dt><dd>Astro 7.4.13 · CSS propio · TypeScript</dd></div>
  </dl>
</section>

<!-- indice -->

## 1. Resumen ejecutivo

**Qué es.** Brisa Caribe Experiences es una landing page de demostración para una marca **ficticia y conceptual** de experiencias, excursiones y traslados privados en Punta Cana, Bávaro y la costa este dominicana. Forma parte de un portafolio de diseño web dirigido a negocios turísticos locales: enseña, sobre todo desde un teléfono durante una visita comercial, cómo podría presentarse un operador boutique con una web propia, rápida y cuidada.

**Para quién.** Para dos públicos: los dueños de negocios locales a quienes se muestra la demo, que valoran la calidad visual, la velocidad y la facilidad de adaptación, y el visitante final al que se dirigiría la web real, viajeros que buscan experiencias privadas y sin prisas.

**Alcance real.** Una sola página estática con siete secciones (hero, experiencias, filosofía, cómo funciona, momentos, preguntas y contacto) más cabecera y pie. No hay backend, reservas, pagos, base de datos ni CMS. El formulario es demostrativo: valida, redacta la consulta y muestra cómo quedaría, sin enviar nada; queda preparado para abrir WhatsApp o el correo en cuanto se escriban los datos reales del negocio en un único archivo. La web no publica precios, horarios, teléfonos, correos, reseñas, licencias ni datos de empresa, e indica con discreción que se trata de un concepto demostrativo.

**Estado.** Implementada y probada con 6 pruebas unitarias, 32 comprobaciones estáticas del build, 43 comprobaciones en navegador real y auditorías Lighthouse. Está versionada con Git y documentada. La publicación en GitHub y GitHub Pages se describe en las secciones 13 y 14.

## 2. Identidad visual y decisiones de diseño

### Concepto: la línea del horizonte

«Brisa» sugiere aire, calma y el borde donde el mar se encuentra con el cielo. La identidad se construye sobre ese gesto: **una línea fina y un sol que se apoya en ella**.

- En el **hero**, el borde superior de la fotografía es el horizonte: el titular vive sobre un fondo color cal y el mar aparece debajo de la línea. Al cargar, una cortina del color del fondo se recoge hacia abajo (el mar «se abre») y el sol de la marca asoma sobre el borde.
- El **logotipo** es ese mismo sol, un semicírculo color mamey, sobre una línea.
- Los **antetítulos** de sección llevan su número en cursiva y una raya corta: el horizonte en miniatura.
- En **Cómo funciona**, los tres pasos son soles numerados sobre una misma línea.
- El **pie** cierra con el nombre a gran escala apoyado en la línea, con su sol.

Se evitó de forma deliberada el hero centrado con degradado y las tres tarjetas idénticas. La composición es asimétrica (titular grande a la izquierda; entradilla y acción en la columna derecha), con espacio negativo, escala tipográfica marcada y fotografía a sangre.

### Paleta

La paleta toma la tierra y la sombra de la costa; el turquesa lo aportan las fotografías, de modo que la interfaz no compite con ellas.

| Muestra | Token | HEX | Uso |
| --- | --- | --- | --- |
| <span class="swatch" style="background:#f4efe6"></span> | `--cal` | `#F4EFE6` | Fondo general (pared encalada) |
| <span class="swatch" style="background:#e9e1d3"></span> | `--arena` | `#E9E1D3` | Superficies: panel del formulario, fondo de las fotos mientras cargan |
| <span class="swatch" style="background:#15302a"></span> | `--palma` | `#15302A` | Texto principal y botones |
| <span class="swatch" style="background:#4b5d57"></span> | `--palma-suave` | `#4B5D57` | Texto secundario |
| <span class="swatch" style="background:#6b7a74"></span> | `--borde-campo` | `#6B7A74` | Bordes de campos y chips del formulario |
| <span class="swatch" style="background:#e0754c"></span> | `--mamey` | `#E0754C` | Sol de la marca, puntos y números sobre fondo oscuro |
| <span class="swatch" style="background:#a9472a"></span> | `--mamey-tinta` | `#A9472A` | Acento como texto sobre fondo claro (cursiva del titular, números de sección) |
| <span class="swatch" style="background:#0f2422"></span> | `--noche` | `#0F2422` | Banda «Cómo funciona», menú móvil y pie |
| <span class="swatch" style="background:#b9c4bf"></span> | `--noche-texto` | `#B9C4BF` | Texto secundario sobre noche |
| <span class="swatch" style="background:#9b2c1c"></span> | `--error` | `#9B2C1C` | Mensajes de validación |

Contrastes calculados según WCAG: palma sobre cal 12,3:1; palma suave sobre cal 6,1:1; mamey tinta sobre cal 5,1:1; cal sobre noche 14,1:1; noche texto sobre noche 9,0:1; mamey sobre noche 5,3:1; error sobre arena 5,8:1; borde de campo sobre arena 3,5:1 (componentes). El mamey claro no se usa nunca como texto sobre fondo claro (2,8:1).

### Tipografía

- **Newsreader** (Production Type, SIL OFL 1.1) para titulares, números de sección y el párrafo-manifiesto: una serif editorial de revista. Se usa una **instancia display** generada con fontTools a partir del archivo variable (eje óptico fijado en 60, peso 380–560 y cursiva 400), que da trazos finos a tamaño grande y pesa 48 KB (redonda) y 25 KB (cursiva).
- **Hanken Grotesk** (SIL OFL 1.1) para texto, navegación, botones y formularios: una grotesca neutra y muy legible en móvil (35 KB, variable 100–900).
- **Escala fluida** con `clamp()`: titular del hero de 46 px en móvil a unos 104 px en escritorio, ajustado al ancho de su columna con unidades de contenedor (`cqi`) para conservar sus tres líneas; h2 de 34 a 68 px; texto de 16 a 17 px.
- Fuentes **autoalojadas**, con `font-display: swap`, precarga y fuentes de respaldo con métricas ajustadas que genera Astro para evitar saltos de maquetación.

### Fotografía

- **14 fotografías de Unsplash** con licencia gratuita (no Unsplash+), elegidas tras revisar unas 70 candidatas en hojas de contacto. **12 se tomaron en República Dominicana** según su ficha (Isla Saona, Punta Cana y otras zonas); 2 no indican lugar y se usan como ilustración genérica (un puesto callejero de cocos y una avenida de palmeras).
- Criterio: luz natural, color real, mezcla de vistas aéreas y de detalle, sin marcas de agua. Se descartaron fotos de otros países que aparecían en las búsquedas (México, Tanzania, Granada, Australia) y otras de menor calidad.
- Sin pies de foto en la web: las imágenes no se explican ni se etiquetan. Los créditos van en una línea del pie y, completos, en el README.
- Textos alternativos que describen lo que se ve, sin atribuir lugares ni servicios a la marca.

### Sistema de componentes

- **Una acción principal**, botón píldora sólido en palma (versión clara sobre noche), y **un enlace secundario**, texto con flecha y subrayado.
- **Antetítulo de sección**: número en cursiva + raya + etiqueta en mayúsculas espaciadas.
- **Marco de foto** con recorte `object-fit: cover` y fondo arena mientras carga.
- **Tarjeta de experiencia**: foto, número, nombre, una frase y «Consultar»; toda la tarjeta es clicable.
- **Listas con filetes** para principios, canales de contacto y preguntas.
- **Pasos** como soles numerados sobre la línea del horizonte.
- **Campos y chips** del formulario con bordes de contraste 3:1 y estados de foco, error y selección.
- Esquinas: rectas en fotos y paneles (registro editorial) y de píldora en botones y chips. Sin sombras decorativas ni glassmorfismo.

### Movimiento

- **Entrada única del hero** al cargar: el antetítulo, las tres líneas del titular y el bloque lateral suben con un escalonado corto; la cortina se recoge y el sol sale. Solo se animan `transform` y `opacity`, que el navegador resuelve en la GPU.
- **Momento tipográfico** en Filosofía: las palabras del manifiesto se encienden a medida que se recorre la sección.
- **Microinteracciones**: los botones suben 2 px y se presionan al pulsarlos; los subrayados se retiran y se redibujan; las tarjetas se elevan 2 px mientras su foto se amplía un 3 % dentro del marco; el icono de cada pregunta gira al abrirse.
- Sin animaciones de aparición en cada sección, sin parallax y sin secuestro del desplazamiento.
- Con `prefers-reduced-motion: reduce` no hay ninguna animación y todo el texto se ve completo desde el principio (comprobado en la QA).

## 3. Stack implementado

| Categoría | Tecnología | Versión verificada | Papel en el proyecto |
| --- | --- | --- | --- |
| Lenguaje de programación | TypeScript y JavaScript (ES2023) | — | Scripts del navegador, datos y pruebas (TS); scripts de Node `.mjs` (JS) |
| Marcado | HTML generado desde componentes `.astro` | — | Estructura semántica de cada sección |
| Estilos | CSS propio | — | Variables, Grid, `clamp()`, consultas de contenedor, `:has()`; sin frameworks CSS |
| Framework | Astro | 7.4.13 | Generación estática: no envía JavaScript de framework al navegador |
| Imágenes | Servicio de imágenes de Astro con sharp | sharp 0.35.6 | AVIF y WebP en varios anchos, `srcset` y `sizes` |
| Fuentes | Newsreader y Hanken Grotesk (Fontsource 5.3.0) | instancia propia | Autoalojadas con la API de fuentes de Astro |
| QA y PDF | playwright-core | 1.65.1 | Controla Chrome o Edge ya instalados (no descarga navegadores) |
| Markdown | marked | 18.3.0 | Convierte este informe a HTML para imprimirlo en PDF |
| Pruebas unitarias | `node:test` | Node 26.13.1 | Node ejecuta TypeScript sin compilar |
| Entorno local | Node.js / npm / Git | 26.13.1 / 11.20.0 / 2.56.0 | Desarrollo, build y control de versiones |
| Integración continua | GitHub Actions con Node 24 | — | Pruebas, build, comprobaciones y despliegue |
| Herramientas puntuales | fontTools / Lighthouse | 4.69.1 / 13.6.0 | Instancia de la fuente (una vez) / auditoría (vía npx); no forman parte del proyecto |

**Por qué Astro.** La web es estática y de una sola página, así que no necesita React ni un framework de cliente. Astro aporta tres cosas que de otro modo habría que programar a mano: (1) plantillas a partir de **un único archivo de datos**, de modo que contacto, SEO y textos se editan en un solo sitio y se aplican a la vez en cabecera, contenido, pie y metadatos; (2) **imágenes responsivas automáticas** en AVIF y WebP con dimensiones declaradas; y (3) fuentes autoalojadas con precarga y una CSP con hashes. Además es el mismo stack de la demo anterior del portafolio, lo que simplifica el mantenimiento. El resultado publicado es HTML, CSS y unos 3 KB de JavaScript.

## 4. Arquitectura y estructura del proyecto

```text
brisa-caribe-experiences/
├── .github/workflows/deploy.yml   pruebas + build + check → GitHub Pages en cada push a main
├── astro.config.mjs               URL pública, fuentes, imágenes remotas, CSP
├── package.json / package-lock.json
├── README.md
├── docs/
│   ├── INFORME_TECNICO_BRISA_CARIBE.md / .pdf
│   └── capturas/                  capturas reales generadas por la QA
├── public/                        favicon.svg, apple-touch-icon.png, og-image.jpg
├── scripts/
│   ├── browser.mjs                servidor estático de dist/ y arranque de Chrome/Edge
│   ├── check-dist.mjs             32 comprobaciones estáticas del build
│   ├── qa.mjs                     43 comprobaciones en navegador real + capturas
│   ├── make-assets.mjs            imagen para compartir e icono táctil
│   └── build-report.mjs           este informe en PDF
├── src/
│   ├── assets/fonts/              3 archivos woff2 y sus licencias OFL
│   ├── components/                Header, Hero, Experiences, Philosophy, Process,
│   │                              Moments, Faq, Contact, Footer, Logo, Photo, Arrow
│   ├── data/
│   │   ├── site.ts                CONFIGURACIÓN CENTRAL: marca, SEO, URL, contacto
│   │   ├── content.ts             TODOS LOS TEXTOS Y LAS FOTOS
│   │   └── channels.ts            canales de contacto listos para mostrar
│   ├── layouts/Base.astro         <head>: título, descripción, canonical, Open Graph
│   ├── pages/index.astro          la página: orden de las secciones
│   ├── scripts/inquiry.ts         lógica del formulario (redacción y canal)
│   └── styles/global.css          paleta, tipografía, botones y piezas comunes
└── tests/inquiry.test.ts          pruebas unitarias
```

**Cómo funciona.** En el build, Astro lee `site.ts` y `content.ts`, renderiza los componentes a HTML estático, descarga las fotos de Unsplash una vez y genera sus variantes optimizadas (que quedan en caché), incrusta los scripts pequeños y emite la CSP con los hashes de scripts y estilos. En el navegador solo se ejecutan tres scripts breves: el menú móvil, el momento tipográfico y el formulario. Cada componente tiene sus estilos acotados en el propio archivo; `global.css` reúne los tokens y las piezas compartidas.

## 5. Secciones de la página

| Sección | Objetivo dentro de la experiencia | Contenido y decisiones |
| --- | --- | --- |
| Cabecera | Orientar y ofrecer la acción en todo momento | Logotipo, cinco anclas y botón «Consultar». Fija al desplazarse; en móvil, botón «Menú» que abre un menú a pantalla completa |
| Hero | Decir en segundos qué se ofrece, dónde y con qué carácter | Antetítulo geográfico, titular «Excursiones privadas en Punta Cana, *sin prisa.*», entradilla, acción principal «Planificar mi día», enlace «Ver experiencias» y nota de concepto demostrativo. La foto aérea de un banco de arena es el horizonte |
| 01 Experiencias | Presentar la oferta en cuatro líneas claras | Mar adentro, Tierra adentro, Agua dulce y Traslados privados, en un mosaico asimétrico de dos filas. Cada tarjeta lleva a la consulta con su experiencia ya marcada |
| 02 Filosofía | Dar personalidad a la marca y justificar el «sin prisa» | Titular-manifiesto, párrafo que se enciende al leerlo, tres principios y la foto de palmeras doblegadas por la brisa (Punta Cana) |
| 03 Cómo funciona | Quitar fricción al primer contacto | Tres pasos (contar la idea, elegir con calma, disfrutar el día) sin plazos ni promesas operativas, sobre fondo noche y cerrados con una foto aérea de costa |
| 04 Momentos | Hacer sentir el destino | Mosaico de seis fotos de la costa este en una rejilla editorial, sin pies de foto |
| 05 Preguntas | Resolver dudas sin inventar condiciones | Seis respuestas prudentes y generales, incluida la que aclara que la marca no es real; acordeón accesible |
| 06 Contacto | Convertir el interés en una consulta | Canales del negocio («pendiente de configurar» mientras sean ficticios), foto y formulario demostrativo |
| Pie | Cerrar la narrativa y aportar la información secundaria | Nombre a gran escala sobre el horizonte, navegación, canales, aviso de marca ficticia, créditos y «Volver arriba» |

## 6. Componentes y funcionalidades

- **Cabecera y navegación.** Cabecera fija con anclas a cada sección; la ancla compensa su altura con `scroll-padding-top`. Al desplazarse aparece un filete inferior mediante una animación ligada al scroll (CSS, sin JavaScript; si el navegador no la admite, simplemente no aparece).
- **Menú móvil.** Construido con `<dialog>`: el navegador lleva el foco dentro, inerta el fondo y cierra con Esc. El botón indica su estado con `aria-expanded` y elegir un destino cierra el menú y desplaza a la sección. El fondo no se desplaza mientras está abierto.
- **Llamadas a la acción.** «Planificar mi día», «Consultar» y «Ir a la consulta» llevan a Contacto; «Ver experiencias», a la oferta. El desplazamiento es suave salvo con movimiento reducido.
- **Tarjetas de experiencias.** Toda la tarjeta es un enlace; al pulsarla se marca la experiencia correspondiente en el formulario.
- **Momento tipográfico.** Unas 30 líneas de JavaScript dividen el párrafo en palabras y las encienden según el avance de la sección. Sin JavaScript o con movimiento reducido el texto se ve completo.
- **Galería.** Mosaico con CSS Grid: seis fotos de proporciones distintas en escritorio y una rejilla de dos columnas en móvil. Sin carrusel ni visor, por decisión de diseño.
- **Preguntas.** `<details>`/`<summary>` nativos con el atributo `name`, que mantiene abierta una sola pregunta a la vez sin JavaScript.
- **Formulario demostrativo.** Campos: nombre, intereses (chips), número de personas, fechas aproximadas y mensaje. Valida los obligatorios, muestra cada error junto a su campo, lo enfoca y lo enlaza con `aria-describedby` solo mientras es visible. Al enviar, redacta la consulta y:
  - **sin canales configurados** (situación actual): la muestra en pantalla, anuncia que no se ha enviado nada y no contacta con ningún servicio;
  - **con WhatsApp configurado**: abre `wa.me` con el texto listo, y es el visitante quien decide enviarlo;
  - **con correo configurado** (y sin WhatsApp): abre su programa de correo con asunto y texto.
  La lógica está en `src/scripts/inquiry.ts` y la cubren pruebas unitarias.
- **Accesos.** Enlace «Saltar al contenido» como primer elemento del tabulador; imagen para compartir (1200 × 630, capturada del hero real); favicon SVG e icono táctil para iOS.

## 7. Contenido y configuración

Todo lo que cambia de un negocio a otro está en **dos archivos**:

| Qué cambiar | Dónde | Notas |
| --- | --- | --- |
| Nombre, título, descripción, idioma | `src/data/site.ts` → `site` | Alimenta `<title>`, la descripción, Open Graph y el pie |
| Modo demostración | `src/data/site.ts` → `site.isDemo` | `true`: avisos de concepto y `noindex`. Cambiar a `false` solo con un negocio real |
| URL pública (canonical, Open Graph) | `src/data/site.ts` → `deploy.url` y `deploy.base` | GitHub Pages: base `/brisa-caribe-experiences`. Dominio propio: base `/` |
| WhatsApp, correo, redes, zona | `src/data/site.ts` → `contact` | Vacíos a propósito; ver «Activar el contacto real» |
| Textos de todas las secciones | `src/data/content.ts` | Un bloque por sección (`hero`, `experiences`, `philosophy`, `process`, `moments`, `faq`, `contactCopy`, `footerCopy`) |
| Fotografías | `src/data/content.ts` → `photos` | URL de Unsplash o archivo propio importado (ver README) |
| Colores y tipografía | `src/styles/global.css` → `:root` | Tokens de la paleta y escala tipográfica |

**Activar el contacto real.** En `src/data/site.ts`:

1. `whatsapp`: número internacional solo con dígitos (código de país + número, sin «+» ni espacios). Con él, el formulario abre WhatsApp con la consulta redactada y el canal aparece enlazado en Contacto y en el pie.
2. `email`: correo real del negocio. Si no hay WhatsApp, el formulario abre el correo con la consulta.
3. `instagram`, `facebook`, `tiktok`: URL completa del perfil. Aparecen enlazados.
4. `address`: la zona o calle que el negocio quiera mostrar.
5. Cambiar `site.isDemo` a `false` y quitar de `content.ts` la pregunta «¿Brisa Caribe Experiences es una empresa real?».
6. `npm run build && npm run check`, y publicar.

Mientras `whatsapp` y `email` estén vacíos, el aviso de demostración del formulario se mantiene y no se genera ningún enlace `wa.me`, `mailto:` ni `tel:` (lo verifica `npm run check`).

## 8. Responsive y accesibilidad

**Responsive (medidas implementadas).**

- Diseño *mobile-first* con puntos de cambio en 30, 36, 48 y 64 rem (480, 576, 768 y 1024 px) y un ajuste para móviles de 360 px o menos.
- Rejilla de 12 columnas en escritorio con márgenes laterales iguales (`--gutter`, de 16 a 48 px) y ancho máximo de 1312 px.
- Hero de una pantalla exacta (`100svh` menos la cabecera) en todos los anchos medidos salvo 320 × 640, donde el texto ocupa la primera pantalla y la foto empieza justo debajo; el titular se ajusta a su columna con unidades de contenedor.
- En móvil: una columna, botones a todo el ancho, menú a pantalla completa y objetivos táctiles de al menos 44 px (verificado en los cinco anchos).
- Altura de las secciones en 1440 × 900, en pantallas: hero 0,92 + cabecera, experiencias 1,96, filosofía 1,12, cómo funciona 1,31, momentos 1,77, preguntas 0,80 y contacto 1,41.

**Accesibilidad (medidas implementadas).**

- Estructura semántica: `header`, `nav` (con nombre), `main`, `section` con `aria-labelledby`, `footer`; un único `h1` y encabezados sin saltos de nivel.
- Teclado: el primer Tab llega a «Saltar al contenido», que mueve el foco al contenido principal; foco visible en todo elemento interactivo (contorno de 2 px, en color claro sobre fondo oscuro); orden lógico.
- Formulario: etiquetas visibles asociadas a cada campo, `fieldset`/`legend` para los intereses, errores junto al campo con `aria-invalid` y `aria-describedby`, y región `role="status"` que anuncia el resultado.
- Contraste AA en todo el texto (ver la paleta) y 3:1 en los bordes de los controles.
- Textos alternativos descriptivos en las 14 fotos; elementos decorativos (sol, raya, flechas) ocultos a los lectores de pantalla.
- Menú con `<dialog>` modal, botón con `aria-expanded` y `aria-controls`.
- `lang="es"`, texto escalable (sin bloquear el zoom) y movimiento reducido respetado.
- Lighthouse Accesibilidad: 100 en móvil y escritorio.

## 9. SEO y rendimiento

**SEO básico.** `<title>` y meta descripción propios; `lang="es"`; canonical generado desde `site.ts`; Open Graph y tarjeta de Twitter con imagen absoluta de 1200 × 630; `theme-color`; favicon SVG e icono táctil. **No** se incluyen datos estructurados de negocio local, porque serían información ficticia. Mientras sea una demo, la página lleva `noindex, nofollow` para que una empresa inexistente no aparezca en buscadores. Por eso Lighthouse marca la auditoría *is-crawlable* y puntúa SEO con 66: es una decisión deliberada que se revierte con `site.isDemo = false`.

**Rendimiento (implementado).**

- HTML estático de 50 KB, CSS de 26 KB y unos 3 KB de JavaScript incrustado; sin librerías en el navegador.
- Imágenes AVIF con WebP de respaldo, en varios anchos con `srcset` y `sizes`; dimensiones declaradas (sin saltos de maquetación); carga diferida salvo la del hero, que se pide con prioridad alta y se decodifica de forma asíncrona.
- Fuentes: tres archivos woff2 (105 KB en total), precargados y con respaldo métrico.
- Solo `transform` y `opacity` en las animaciones.
- Sin peticiones a terceros en tiempo de ejecución.

**Mediciones reales (Lighthouse 13.6.0, Microsoft Edge 158 sin interfaz, vista previa local del build, 29 de noviembre de 2026).**

| Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | TBT | CLS | Speed Index | Peso |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Escritorio | 100 | 100 | 100 | 66 | 0,3 s | 0,7 s | 0 ms | 0 | 0,5 s | 766 KiB |
| Móvil (mediana de 3 ejecuciones: 86, 90, 91) | 90 | 100 | 100 | 66 | 0,8 s | 2,3 s | 360 ms | 0 | 1,2 s | 597 KiB |

Ejecuciones entre las 07:22 y las 07:23 UTC. El perfil móvil es el predeterminado de Lighthouse (pantalla de móvil, red 4G lenta y CPU 4 veces más lenta, simuladas). El SEO de 66 se debe exclusivamente al `noindex` de la demo.

**Optimizaciones hechas a partir de las mediciones.** La primera auditoría móvil dio rendimiento 72 con 1.400 ms de bloqueo del hilo principal. Una prueba con movimiento reducido (92 puntos) confirmó que el coste estaba en la entrada del hero. Se corrigieron tres puntos: (1) el `clip-path` animado de la foto, que obligaba a repintar en cada fotograma, se sustituyó por una cortina que se recoge con `transform`; (2) la opción `priority` de Astro forzaba `decoding="sync"` en la foto del hero y se cambió a asíncrona; (3) se eliminó un zoom de asentamiento innecesario. Antes se habían reducido los anchos y la calidad de las variantes, porque algunas pesaban hasta 1 MB.

## 10. Seguridad y privacidad

- **Sin backend:** no hay servidor propio, base de datos, cuentas ni cookies. La web no hace peticiones a terceros al visitarla (lo verifica `npm run check`): fotos y fuentes se sirven desde el propio sitio.
- **Formulario:** los datos no salen del navegador. En modo demostración no se envían ni se guardan. En modo real solo se abre WhatsApp o el correo del propio visitante con el texto redactado, y es él quien decide enviarlo.
- **Content Security Policy** en `<meta>` con hashes generados por Astro: `default-src 'self'`, `img-src 'self' data:`, `font-src 'self'`, `form-action 'none'`, `object-src 'none'` y `base-uri 'self'`.
- **Repositorio:** sin secretos, tokens ni datos personales (se revisó antes del primer commit); `.env` está ignorado; los commits usan la dirección *noreply* de GitHub en lugar de un correo personal.
- **Integración continua:** acciones oficiales de GitHub fijadas a su SHA completo; permisos mínimos (`contents: read`; `pages: write` e `id-token: write` solo en el trabajo de despliegue).
- **Dependencias:** `npm audit` (29 de noviembre de 2026): 0 vulnerabilidades. Una dependencia de ejecución en build (Astro) y dos de desarrollo.
- **Honestidad de contenido:** sin teléfonos, correos, direcciones, precios, horarios, reseñas, premios, licencias ni datos de empresa inventados; avisos de concepto demostrativo en el hero, el formulario, las preguntas y el pie.
- **Límites conocidos:** GitHub Pages no permite cabeceras HTTP propias, así que no se pueden fijar `frame-ancestors` ni HSTS. En un hosting con cabeceras configurables (por ejemplo, un archivo `_headers` en Cloudflare) conviene añadirlas.

## 11. Pruebas ejecutadas

| Prueba | Comando | Resultado |
| --- | --- | --- |
| Instalación reproducible | `npm ci` (y `npm install` con lockfile) | Correcta: 190 paquetes, Node 26.13.1 |
| Pruebas unitarias | `npm test` | 6/6 superadas |
| Build de producción | `npm run build` | Correcto. Primer build en frío 3 min 48 s (descarga y codificación de 141 variantes); con caché, 1,5 s |
| Comprobaciones estáticas | `npm run check` | 32/32 superadas |
| QA en navegador | `npm run qa -- --capturas` | 43/43 superadas (Chrome 131 vía playwright-core) |
| Auditoría | Lighthouse 13.6.0 (npx) con Edge 158 | Ver sección 9 |
| Dependencias | `npm audit` | 0 vulnerabilidades |

**Qué comprueba `npm run check`.** Idioma; título; descripción; canonical; Open Graph y Twitter; favicon; CSP; ausencia de datos estructurados ficticios; `noindex` y aviso de marca ficticia en modo demostración; un único `h1` y jerarquía sin saltos; enlace para saltar al contenido; las 26 anclas internas con destino; etiqueta en cada campo; 14 imágenes con texto alternativo útil, dimensiones y carga diferida correcta; fuentes AVIF; que los 138 recursos locales referenciados existan; ningún recurso de terceros; ningún enlace `tel:`, `wa.me` ni `mailto:` sin datos reales; ningún texto de relleno; y menos de 30 KB de JavaScript.

**Qué comprueba `npm run qa`.** En **1440 × 900, 1024 × 768, 768 × 1024, 390 × 844 y 320 × 640**: que no haya desplazamiento horizontal, que carguen todas las imágenes, que no haya errores de consola ni peticiones fallidas, que los objetivos táctiles midan al menos 44 px y que el hero ocupe la primera pantalla. Además: teclado (Tab, foco visible, salto al contenido); momento tipográfico; acordeón de una pregunta a la vez; tarjeta → formulario con la experiencia marcada; resultado oculto antes de enviar; validación con error junto al campo y foco; consulta redactada; modo demostración que no abre ningún canal; menú móvil (apertura, foco dentro, `aria-expanded`, Esc, enlace que cierra y navega); movimiento reducido; y que encabezados y enlaces no peguen palabras.

**Revisión visual.** Se revisaron las capturas de los cinco anchos y de cada sección en escritorio y móvil, y la página en el panel de navegador integrado de la app de escritorio de Claude (estado final de las animaciones, foto del hero cargada).

**Errores detectados y corregidos.**

1. El recuadro de resultado del formulario se veía vacío antes de enviar, porque un `display: grid` anulaba el atributo `hidden`. Se añadió una regla global y una comprobación nueva en la QA.
2. El texto del titular salía pegado («privadasen») para buscadores y lectores, porque sus líneas son bloques sin espacio entre ellos. Se corrigió y la QA vigila ahora este fallo en encabezados y enlaces.
3. El nombre accesible del logotipo no coincidía con su texto visible (Lighthouse). Se eliminó la etiqueta sobrante.
4. El rendimiento móvil era bajo (72) por la animación del hero y la decodificación síncrona. Ver sección 9.
5. En 320 × 640, el borde de la primera pantalla cortaba la nota de demostración. Se ajustaron el titular y la entradilla en móviles muy estrechos.
6. En 1024 px el titular quedaba lejos del antetítulo; se alineó arriba.
7. La sección Experiencias medía 2,13 pantallas en escritorio y se redujo a 1,96.
8. La foto de «Cómo funciona» (un barco recreativo con tobogán) no estaba a la altura y se sustituyó por una vista aérea de la costa dominicana.
9. Falsos positivos de las propias herramientas: la palabra «todo» se confundía con «TODO»; el código del formulario incrustado contaba como enlace a WhatsApp; la carga diferida de la última imagen se interrumpía en el recorrido automático. Se corrigieron los scripts, no la web.

**Limitaciones de las pruebas.** Solo se probaron motores Chromium (Chrome y Edge): no se probó en Safari, Firefox ni dispositivos físicos iOS y Android. No hubo una prueba manual con lector de pantalla (NVDA o VoiceOver). Lighthouse se ejecutó en este equipo con limitación simulada, y sus resultados de rendimiento móvil varían entre ejecuciones.

## 12. Instalación y ejecución local

**Requisitos:** Node.js 22.18 o superior; Chrome o Edge para `qa`, `assets` y `report`; conexión a internet en el primer build (descarga de fotos).

**Ruta del proyecto en este equipo:** `%USERPROFILE%\Desktop\TRABAJO\PAGINAS WEB\Brisa Caribe\brisa-caribe-experiences`

```bash
npm ci              # instala las versiones exactas de package-lock.json
npm run dev         # desarrollo → http://localhost:4321/brisa-caribe-experiences/
npm run build       # genera dist/
npm run preview     # sirve dist/ → http://localhost:4321/brisa-caribe-experiences/
npm test            # pruebas unitarias
npm run check       # comprobaciones estáticas (tras el build)
npm run qa          # QA en navegador (tras el build); --capturas actualiza docs/capturas
npm run assets      # regenera imagen para compartir e icono táctil
npm run report      # regenera este PDF
```

## 13. GitHub

**Estado en la fecha de este informe.** El repositorio Git local está inicializado en la rama `main`, con commits descriptivos por bloques (configuración, página, pruebas, despliegue y documentación). Los commits usan la identidad `HaderCHR` con la dirección *noreply* de GitHub, para no publicar un correo personal. Antes del primer commit se revisó que no se incluyeran secretos, `node_modules`, `dist`, cachés ni datos personales.

**Repositorio remoto: pendiente.** El repositorio `HaderCHR/brisa-caribe-experiences` todavía no existe en GitHub. En este equipo no está instalada la CLI `gh` y el navegador de la sesión no tenía iniciada una sesión en GitHub, así que crearlo requiere que el propietario de la cuenta inicie sesión. Pasos exactos:

1. En https://github.com/new, crear el repositorio **público** `brisa-caribe-experiences`, sin README, `.gitignore` ni licencia.
2. En la carpeta del proyecto:

   ```bash
   git remote add origin https://github.com/HaderCHR/brisa-caribe-experiences.git
   git push -u origin main
   ```

   El gestor de credenciales de Git (ya configurado en este equipo) usa la sesión guardada de GitHub o pide iniciarla.

## 14. Publicación y hosting

**Proveedor previsto: GitHub Pages**, gratuito y con subdominio del proveedor; es una *preview*, no la producción de un cliente. El flujo `.github/workflows/deploy.yml` ejecuta `npm ci`, `npm test`, `npm run build` y `npm run check`, y publica `dist/` en cada push a `main`. Si alguna comprobación falla, no se publica.

**Estado: pendiente de crear el repositorio remoto** (sección 13). Después del primer push hay que activar *Settings → Pages → Build and deployment → Source: GitHub Actions* y relanzar el flujo. La web quedará en `https://haderchr.github.io/brisa-caribe-experiences/`. Esta URL no está publicada ni comprobada todavía.

**Vista previa local verificada:** `npm run build && npm run preview` sirve el sitio en `http://localhost:4321/brisa-caribe-experiences/`; es la versión auditada en las secciones 9 y 11.

**Dominio del cliente.** No hace falta comprar un dominio para la demo. En un proyecto real, el dominio debe registrarse **a nombre del cliente**. Para conectarlo: cambiar `deploy.url` al dominio y `deploy.base` a `/` en `src/data/site.ts`, compilar y configurar el dominio en el proveedor. En GitHub Pages se hace en *Settings → Pages → Custom domain*, más los registros DNS que indica GitHub y la opción «Enforce HTTPS».

**Alternativa: Cloudflare Workers con recursos estáticos.** Con `deploy.base` en `/` y `deploy.url` en la URL final, crear `wrangler.jsonc` en la raíz:

```jsonc
{
  "name": "brisa-caribe-experiences",
  "compatibility_date": "2026-11-01",
  "assets": { "directory": "./dist" }
}
```

Después, `npm run build` y `npx wrangler deploy`, que pide iniciar sesión en Cloudflare la primera vez y publica en un subdominio gratuito `*.workers.dev`. El dominio del cliente se conecta en *Workers & Pages → proyecto → Settings → Domains & Routes*. Esta alternativa no se ha ejecutado: son las instrucciones preparadas.

## 15. Mantenimiento

**Cambios que puede hacer una persona no técnica**, con cuidado de conservar comillas y comas:

- Textos de cualquier sección, preguntas y respuestas: `src/data/content.ts`.
- Datos de contacto y redes: `src/data/site.ts` → `contact`.
- Título y descripción para buscadores: `src/data/site.ts` → `site`.
- Cambiar una foto por otra de Unsplash: la ruta de su URL, el autor y el texto alternativo en `content.ts`.

Tras guardar, basta con hacer commit y push a `main`: GitHub Actions prueba, compila, comprueba y publica. Si algo falla (por ejemplo, un enlace roto o un dato inventado detectado por `check`), no se publica.

**Cambios que requieren desarrollo:** añadir o quitar secciones, cambiar la maquetación o la paleta, incorporar fotos propias como archivos, añadir otra página o idioma, integrar reservas, pagos, analítica o un CMS, y cambiar de hosting.

**Rutina recomendada tras cada cambio:** `npm run build && npm run check && npm run qa`; revisar las capturas de `qa-output/`; commit y push.

## 16. Limitaciones y próximos pasos

**Limitaciones actuales.**

- Marca, servicios, textos y fotos son ilustrativos; las fotos son de terceros (Unsplash) y dos no tienen ubicación indicada.
- Sin canales de contacto activos: el formulario no envía nada.
- Solo en español.
- Probado en motores Chromium; falta verificar Safari, Firefox y dispositivos reales.
- El primer build necesita descargar las fotos de Unsplash; con fotos propias en el repositorio desaparece esa dependencia.
- GitHub Pages no admite cabeceras HTTP propias.

**Para convertir la demo en el sitio de un negocio real.**

1. Sustituir las fotos por material propio del negocio (con permisos de las personas que aparezcan).
2. Escribir con el cliente la oferta real: experiencias, qué incluyen, políticas de cancelación y de clima, precios u horarios si se quieren publicar.
3. Configurar WhatsApp, correo y redes en `site.ts`; quitar el modo demostración y la pregunta sobre la marca ficticia.
4. Añadir la información legal y comercial verificable que corresponda (razón social, RNC, licencias de turismo si aplican).
5. Versión en inglés, dado el perfil internacional del visitante de Punta Cana.
6. Dominio a nombre del cliente, `sitemap.xml`, `robots.txt` y datos estructurados `LocalBusiness` o `TouristTrip` con información real.
7. Analítica respetuosa con la privacidad y, si usa cookies, aviso de consentimiento.
8. Hosting con cabeceras de seguridad (`frame-ancestors`, HSTS).
9. Pruebas en Safari iOS, Android y con lector de pantalla.

## 17. Skills y herramientas del entorno

Se inspeccionó qué estaba realmente instalado y se usó solo lo que aportaba algo:

| Skill / herramienta | Uso real |
| --- | --- |
| `superpowers:brainstorming` | Usada para explorar internamente conceptos visuales; sus puntos de aprobación se omitieron porque el encargo delega explícitamente las decisiones creativas |
| `design-taste-frontend` | Instalada solo como `SKILL.md`, **sin** sus referencias, scripts ni kit: su procedimiento (sorteos, comprobadores y *gate*) no podía ejecutarse. Se aplicaron sus reglas como criterio (una sección por pantalla, bordes iguales, sin pies de foto, microinteracciones, momento tipográfico, sin efectos en un negocio no tecnológico) |
| `anthropic-skills:built-in-browser` | Usada: búsqueda de fotos en la web pública de Unsplash, revisión visual de la vista previa y gestión de GitHub |
| `anthropic-skills:pdf` | Consultada. El PDF se crea con el motor de impresión de Edge (HTML + CSS) y se verifica con pypdf y renderizado de páginas, según su guía |
| `anthropic-skills:docs` | No aplicable: está pensada para documentos de Claude Docs en línea, y su propia regla deriva a la skill del formato cuando se pide un archivo concreto (aquí, `.md` y `.pdf` en el repositorio) |
| `ponytail` | Activa en toda la sesión: implementación mínima, sin dependencias ni abstracciones innecesarias |
| `superpowers:verification-before-completion` | Usada antes de dar el trabajo por terminado |
| GitHub CLI (`gh`) | No instalada. El repositorio se creó desde la web de GitHub y el push se hizo con Git y el gestor de credenciales de Git |

<div class="page-break"></div>

## 18. Anexo: capturas

Capturas reales del build, generadas por `npm run qa -- --capturas` en Chrome 131 con movimiento reducido (estado final, sin animaciones a medias).

<figure><img src="capturas/escritorio-hero.jpg" alt=""><figcaption>Escritorio, 1440 × 900: primera pantalla.</figcaption></figure>

<figure><img src="capturas/escritorio-experiencias.jpg" alt=""><figcaption>Escritorio: 01 Experiencias.</figcaption></figure>

<figure><img src="capturas/escritorio-filosofia.jpg" alt=""><figcaption>Escritorio: 02 Filosofía.</figcaption></figure>

<figure><img src="capturas/escritorio-como-funciona.jpg" alt=""><figcaption>Escritorio: 03 Cómo funciona.</figcaption></figure>

<figure><img src="capturas/escritorio-momentos.jpg" alt=""><figcaption>Escritorio: 04 Momentos.</figcaption></figure>

<figure><img src="capturas/escritorio-preguntas.jpg" alt=""><figcaption>Escritorio: 05 Preguntas.</figcaption></figure>

<figure><img src="capturas/escritorio-contacto.jpg" alt=""><figcaption>Escritorio: 06 Contacto.</figcaption></figure>

<figure><img src="capturas/formulario-demo.jpg" alt=""><figcaption>Formulario tras enviarlo en modo demostración: la consulta redactada y el aviso de que no se ha enviado nada.</figcaption></figure>

<figure><img src="capturas/escritorio-pie.jpg" alt=""><figcaption>Escritorio: pie.</figcaption></figure>

<figure class="pair"><img src="capturas/movil-hero.jpg" alt=""><img src="capturas/movil-menu.jpg" alt=""></figure>
<figure><figcaption>Móvil, 390 × 844: primera pantalla y menú a pantalla completa.</figcaption></figure>

<figure class="pair"><img src="capturas/movil-experiencias.jpg" alt=""><img src="capturas/movil-contacto.jpg" alt=""></figure>
<figure><figcaption>Móvil, 390 × 844: inicio de Experiencias y de Contacto.</figcaption></figure>
