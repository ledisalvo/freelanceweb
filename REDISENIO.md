# Web personal — portfolio profesional

Sitio estático sin build: HTML + CSS + un JS vanilla. Se sirve tal cual desde
GitHub Pages (rama `master`, raíz del repo). Sin dependencias de terceros en
runtime: la tipografía (Manrope) está self-hosted en `assets/fonts/`.

## Dominio

`https://leodisalvo.dev` (registrado en Cloudflare). El archivo `CNAME` de la
raíz le indica a GitHub Pages el dominio; `ledisalvo.github.io/freelanceweb`
redirige ahí. DNS en Cloudflare, todos en modo **DNS only** (nube gris) para
que GitHub pueda emitir el certificado HTTPS:

| Tipo | Nombre | Valor |
|---|---|---|
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| CNAME | `www` | `ledisalvo.github.io` |

Si cambia el dominio: actualizar `CNAME`, `siteUrl` y `ogImage` en
`assets/js/config.js`, y el canonical y los metadatos Open Graph/Twitter de
`index.html`.

## Público y tono

Reclutadores y líderes técnicos que buscan un desarrollador senior en relación
de dependencia. Objetivo: que en 30 segundos se entienda "Desarrollador Senior
.NET / React con trayectoria estable en empresas" y descarguen el CV o
escriban.

Tono sobrio, sin lenguaje de ventas. Sin planes, precios, "pedí presupuesto",
WhatsApp ni agenda; sin menciones a freelance, emprender o clientes propios.
Los proyectos personales se cuentan por lo técnico (stack y qué se resolvió),
sin métricas de negocio.

(Hasta diciembre de 2026 el sitio le hablaba a dueños de negocios y ofrecía
servicios; esa versión está en el historial de git, antes del PR "Portfolio
profesional".)

## Estructura

```
index.html                     única página
assets/css/fonts.css           @font-face de Manrope
assets/css/site.css            sistema visual
assets/js/config.js            URLs, mail, CV y foto
assets/js/translations.js      copy ES/EN
assets/js/site.js              i18n, links desde config, menú
images/empresas/               logos de Experiencia (SVG/PNG transparentes)
images/leo-bn.webp             retrato del hero
images/og-v5.png               imagen Open Graph
Di Salvo - CV Español.pdf      CV que baja el botón en ES
Di Salvo - Resume English.pdf  CV que baja el botón en EN
```

Orden de secciones: Nav → Hero → Experiencia → Stack → Proyectos personales →
Contacto → Footer.

- **Hero**: nombre, "Desarrollador Senior .NET / React", una línea de
  trayectoria y dos botones: Descargar CV (PDF del idioma activo) y LinkedIn.
- **Experiencia**: una tarjeta por empresa, de la más reciente a la más vieja,
  con logo en monocromo (filtro CSS, `.job__logo`), rol, fechas y dos logros.
  Los textos salen del CV: si cambia el CV, actualizar `translations.js`. En
  pantallas angostas el logo se oculta y las fechas suben arriba.
- **Stack**: cuatro grupos de chips (Backend, Datos, Frontend, Arquitectura).
- **Proyectos personales**: Festivy y Ámbar, tarjetas de texto con stack.
- **Contacto**: mail (el botón muestra la dirección), LinkedIn, GitHub y link
  al CV.

## Sistema visual

Oscuro, un solo acento lima (`#DDF26B`), Manrope en todo el sitio, píldoras y
tarjetas muy redondeadas, estrellitas ✦ como ornamento. Un solo botón principal
(lima) por bloque; el resto en contorno. Todos los colores y medidas en `:root`
de `site.css`.

### Imagen Open Graph

`images/og-v5.png` (1200×630): nombre, rol con el resaltado lima, rubros,
dominio y retrato. Se generó con Chromium headless desde un HTML que usa
`assets/css/fonts.css` (servido por HTTP para que cargue Manrope).

Si se regenera, usar un nombre de archivo nuevo (`og-v6.png`, …) y actualizar
`ogImage` y los metadatos: las redes cachean la imagen por URL. Después, pasar
la URL por el Post Inspector de LinkedIn para refrescar su caché.

## Idiomas

Español por defecto. El switch ES/EN (dentro del menú) cambia el copy, los
metadatos (`title`, `description`, Open Graph, Twitter), el `lang` del `<html>`
y el PDF que bajan los botones de CV. La elección se guarda en `localStorage`
(si está bloqueado, el sitio igual funciona en la visita actual). Nombres
propios (empresas, tecnologías, proyectos) están directo en el HTML.

## Accesibilidad y motion

- Foco visible de 2 px en lima.
- Targets táctiles de 44 px mínimo; botones principales de 56 px.
- El menú abre con el botón redondo, cierra con Escape o al elegir un link.
- Una sola animación (entrada del hero), dentro de
  `@media (prefers-reduced-motion: no-preference)`.

## Verificación

Chromium headless sobre el sitio servido localmente (diciembre 2026): render a
1440 px y 390 px; todas las claves `data-i18n` del HTML existen en ES y EN.

```bash
python3 -m http.server 8000          # desde la raíz del repo
npx lighthouse http://localhost:8000 --view
```
