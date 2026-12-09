/* ---------------------------------------------------------------------------
   CONFIGURACIÓN DEL SITIO
   Único lugar donde viven las URLs y los datos externos.
   Cambiar algo acá no requiere tocar ningún componente ni el HTML.

   Un valor en  PENDIENTE  (o vacío) deja el link en estado "placeholder"
   visible en vez de romper la página (ver REDISENIO.md).
--------------------------------------------------------------------------- */

window.SITE_CONFIG = {
  /* --- Contacto ---------------------------------------------------------- */
  // Se muestra en el botón principal de Contacto (mailto:).
  email: 'ledisalvo@gmail.com',
  linkedin: 'https://www.linkedin.com/in/leonardo-di-salvo/',
  github: 'https://github.com/ledisalvo',

  /* --- CV / résumé por idioma -------------------------------------------- */
  // El botón "Descargar CV" baja el PDF del idioma activo.
  cv: {
    es: 'Di Salvo - CV Español.pdf',
    en: 'Di Salvo - Resume English.pdf',
  },

  /* --- Proyectos personales ---------------------------------------------- */
  festivy: {
    url: 'https://festivy.app/',
  },

  /* --- Foto del hero ----------------------------------------------------- */
  // Retrato recortado (fondo transparente) en blanco y negro, 1079x1025.
  heroImage: 'images/leo-bn.webp',

  /* --- Logos de Experiencia ---------------------------------------------- */
  // Están directo en index.html (images/empresas/). Se muestran en monocromo
  // con CSS (.job__logo), así que cualquier SVG/PNG con fondo transparente
  // sirve.

  /* --- Metadatos --------------------------------------------------------- */
  siteUrl: 'https://leodisalvo.dev/',
  ogImage: 'https://leodisalvo.dev/images/og-v5.png',
};
