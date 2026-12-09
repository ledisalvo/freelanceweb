/* ---------------------------------------------------------------------------
   TRADUCCIONES
   Todo el copy traducible del sitio vive acá. Idioma por defecto: es.
   El switch persiste en localStorage.

   Público: reclutadores y líderes técnicos que buscan un desarrollador senior
   en relación de dependencia. Tono sobrio, sin lenguaje de ventas. Los logros
   de Experiencia salen del CV (Di Salvo - CV Español.pdf / Resume English.pdf):
   si cambia el CV, actualizar acá también.

   Los nombres propios (empresas, tecnologías, Festivy, Ámbar) no se traducen y
   están directo en index.html.

   Algunos valores llevan HTML a propósito (se aplican con innerHTML):
   <span class="hl"> es el resaltado en píldora y <span class="job__via"> el
   "vía consultora" en gris.
--------------------------------------------------------------------------- */

window.TRANSLATIONS = {
  es: {
    /* --- Metadatos ------------------------------------------------------- */
    'meta.title':       'Leonardo Di Salvo · Desarrollador Senior .NET / React',
    'meta.description': 'Desarrollador Senior .NET / React con más de 15 años construyendo sistemas en banca, salud, telecomunicaciones y retail.',
    'meta.locale':      'es_AR',

    /* --- Navegación ------------------------------------------------------ */
    'nav.cta':          'CV',
    'nav.experience':   'Experiencia',
    'nav.stack':        'Stack',
    'nav.projects':     'Proyectos personales',
    'nav.contact':      'Contacto',
    'nav.skip':         'Ir al contenido',
    'nav.aria':         'Navegación principal',
    'nav.menu_open':    'Abrir menú de navegación',
    'nav.menu_close':   'Cerrar menú de navegación',
    'nav.lang_aria':    'Seleccionar idioma',

    /* --- Hero ------------------------------------------------------------ */
    'hero.kicker':      'Buenos Aires, Argentina',
    'hero.role':        'Desarrollador Senior <span class="hl">.NET / React</span>',
    'hero.lead':        'Más de 15 años construyendo sistemas en banca, salud, telecomunicaciones y retail.',
    'hero.cta_cv':      'Descargar CV (PDF)',
    'hero.photo_alt':   'Retrato de Leonardo Di Salvo',

    /* --- Experiencia ----------------------------------------------------- */
    'exp.label':        'Experiencia',
    'exp.title':        'Más de 15 años en sistemas de banca, salud, telecomunicaciones y retail',

    'exp.1_role':       'Desarrollador .NET',
    'exp.1_period':     'Feb 2026 – Sep 2026',
    'exp.1_a':          'Lideré la entrega de evolutivos y soportes con un flujo de desarrollo basado en agentes de IA (Claude Code): definía el alcance, orquestaba a los agentes y validaba cada cambio hasta su deploy en producción.',
    'exp.1_b':          'Backend en .NET y frontend en Vue, coordinando con otros equipos y con clientes.',

    'exp.2_company':    'Grimoldi <span class="job__via">· vía consultora</span>',
    'exp.2_role':       'Desarrollador .NET Full Stack · Analista funcional',
    'exp.2_period':     'May 2025 – Ene 2026',
    'exp.2_a':          'Refactoricé un módulo crítico de devoluciones en .NET Framework 4.7, con alta concurrencia de usuarios.',
    'exp.2_b':          'Eliminé un cuello de botella grave (transacciones abiertas a nivel controller que bloqueaban la base) rediseñando el manejo transaccional: mejor performance y menos bugs en un flujo ligado a ingresos.',

    'exp.3_company':    'Telmex · Monex <span class="job__via">· vía consultora</span>',
    'exp.3_role':       'Desarrollador .NET Full Stack · Analista funcional',
    'exp.3_period':     'Ene 2023 – Mar 2025',
    'exp.3_a':          'Desarrollé HOLO, plataforma low-code para crear subsistemas empresariales, con componentes reutilizables en Blazor.',
    'exp.3_b':          'Implementé funcionalidades en tiempo real con SignalR (chat por módulo y subastas con proveedores) y una solución de IA que extrae datos clave de contratos.',

    'exp.4_role':       'Desarrollador .NET Full Stack · Analista funcional',
    'exp.4_period':     'Jun 2020 – Dic 2022',
    'exp.4_a':          'Lideré la migración de ASP.NET legacy a .NET Core, React y SQL Server sin impacto en la operación.',
    'exp.4_b':          'Único desarrollador del sistema de pagos a profesionales médicos; optimicé la base de datos y los stored procedures críticos.',

    'exp.5_role':       'Desarrollador .NET Full Stack',
    'exp.5_period':     'Sep 2014 – Jun 2020',
    'exp.5_a':          'Desarrollé +CHE, plataforma de gestión de clientes para ejecutivos de sucursal (.NET y Angular): datos personales, préstamos, tarjetas y trámites.',
    'exp.5_b':          'Participé en la creación y validación de un algoritmo de cálculo de riesgo crediticio, en un entorno regulado con foco en calidad y trazabilidad.',

    'exp.6_role':       'Desarrollador .NET Full Stack',
    'exp.6_period':     'Feb 2010 – Sep 2014',
    'exp.6_a':          'Desarrollé SEGAT, sistema de gestión de órdenes de trabajo que reemplazó procesos en papel y Excel.',
    'exp.6_b':          'Participé en su arquitectura inicial en Silverlight y en la migración posterior a .NET y AngularJS.',

    /* --- Stack ----------------------------------------------------------- */
    'stack.label':      'Stack',
    'stack.title':      'Con qué trabajo',
    'stack.data':       'Datos',
    'stack.arch':       'Arquitectura',

    /* --- Proyectos personales -------------------------------------------- */
    'projects.label':        'Proyectos personales',
    'projects.title':        'Fuera del trabajo',
    'projects.festivy_body': 'Aplicación web multi-evento para invitaciones digitales: cada usuario crea su evento desde un panel y los invitados confirman asistencia con un link público. Resolví el modelo de datos con seguridad a nivel de fila (RLS), la lógica de servidor en Edge Functions y el cobro con Mercado Pago verificando la firma de cada webhook antes de activar un plan.',
    'projects.ambar_body':   'Tienda online para una marca de fragancias, en desarrollo: catálogo, recomendador de perfume y checkout como invitado con control de stock. Reutiliza de Festivy la integración con Mercado Pago y los mails transaccionales, copiando módulos chicos en lugar de crear un paquete compartido prematuro.',

    /* --- Contacto -------------------------------------------------------- */
    'contact.title':    'Contacto',
    'contact.lead':     'Si buscás un desarrollador .NET / React para tu equipo, escribime o descargá mi CV.',
    'contact.cv':       'Descargar CV (PDF)',

    /* --- Footer ---------------------------------------------------------- */
    'footer.copy':      '© 2026 Leonardo A. Di Salvo · Buenos Aires',
    'footer.aria':      'Enlaces y redes',

    /* --- UI -------------------------------------------------------------- */
    'ui.pending':       'pendiente',
  },

  en: {
    /* --- Metadata -------------------------------------------------------- */
    'meta.title':       'Leonardo Di Salvo · Senior .NET / React Developer',
    'meta.description': 'Senior .NET / React developer with 15+ years building systems in banking, healthcare, telecom and retail.',
    'meta.locale':      'en_US',

    /* --- Navigation ------------------------------------------------------ */
    'nav.cta':          'Résumé',
    'nav.experience':   'Experience',
    'nav.stack':        'Stack',
    'nav.projects':     'Side projects',
    'nav.contact':      'Contact',
    'nav.skip':         'Skip to content',
    'nav.aria':         'Main navigation',
    'nav.menu_open':    'Open navigation menu',
    'nav.menu_close':   'Close navigation menu',
    'nav.lang_aria':    'Select language',

    /* --- Hero ------------------------------------------------------------ */
    'hero.kicker':      'Buenos Aires, Argentina',
    'hero.role':        'Senior <span class="hl">.NET / React</span> Developer',
    'hero.lead':        '15+ years building systems in banking, healthcare, telecom and retail.',
    'hero.cta_cv':      'Download résumé (PDF)',
    'hero.photo_alt':   'Portrait of Leonardo Di Salvo',

    /* --- Experience ------------------------------------------------------ */
    'exp.label':        'Experience',
    'exp.title':        '15+ years on systems for banking, healthcare, telecom and retail',

    'exp.1_role':       '.NET Developer',
    'exp.1_period':     'Feb 2026 – Sep 2026',
    'exp.1_a':          'Led the delivery of enhancements and support fixes through an AI-agent-driven workflow (Claude Code): defined scope, orchestrated the agents and validated every change through to production deployment.',
    'exp.1_b':          '.NET on the backend and Vue on the frontend, coordinating with other teams and with clients.',

    'exp.2_company':    'Grimoldi <span class="job__via">· via consultancy</span>',
    'exp.2_role':       'Full Stack .NET Developer · Functional Analyst',
    'exp.2_period':     'May 2025 – Jan 2026',
    'exp.2_a':          'Refactored a critical returns module in .NET Framework 4.7 under high user concurrency.',
    'exp.2_b':          'Removed a severe bottleneck (transactions opened at controller level were locking the database) by redesigning transaction handling: better performance and fewer bugs in a revenue-critical flow.',

    'exp.3_company':    'Telmex · Monex <span class="job__via">· via consultancy</span>',
    'exp.3_role':       'Full Stack .NET Developer · Functional Analyst',
    'exp.3_period':     'Jan 2023 – Mar 2025',
    'exp.3_a':          'Built HOLO, a low-code platform for creating custom enterprise subsystems, with reusable Blazor components.',
    'exp.3_b':          'Built real-time features with SignalR (per-module chat and vendor auctions) and an AI solution that extracts key data from contracts.',

    'exp.4_role':       'Full Stack .NET Developer · Functional Analyst',
    'exp.4_period':     'Jun 2020 – Dec 2022',
    'exp.4_a':          'Led the migration from legacy ASP.NET to .NET Core, React and SQL Server with no operational impact.',
    'exp.4_b':          'Sole developer of the medical staff payments system; tuned the database and critical stored procedures.',

    'exp.5_role':       'Full Stack .NET Developer',
    'exp.5_period':     'Sep 2014 – Jun 2020',
    'exp.5_a':          'Built +CHE, a customer management platform for branch account executives (.NET and Angular): personal data, loans, cards and banking procedures.',
    'exp.5_b':          'Took part in designing and validating a credit risk scoring algorithm, in a highly regulated environment focused on quality and traceability.',

    'exp.6_role':       'Full Stack .NET Developer',
    'exp.6_period':     'Feb 2010 – Sep 2014',
    'exp.6_a':          'Built SEGAT, a work order management system that replaced paper and spreadsheet processes.',
    'exp.6_b':          'Contributed to its initial Silverlight architecture and its later migration to .NET and AngularJS.',

    /* --- Stack ----------------------------------------------------------- */
    'stack.label':      'Stack',
    'stack.title':      'What I work with',
    'stack.data':       'Data',
    'stack.arch':       'Architecture',

    /* --- Side projects --------------------------------------------------- */
    'projects.label':        'Side projects',
    'projects.title':        'Outside of work',
    'projects.festivy_body': 'Multi-event web app for digital invitations: each user sets up their event from a dashboard and guests RSVP through a public link. I designed the data model with row-level security (RLS), server logic in Edge Functions, and Mercado Pago payments that verify each webhook signature before activating a plan.',
    'projects.ambar_body':   'Online store for a fragrance brand, in progress: catalog, perfume recommender and guest checkout with stock control. It reuses the Mercado Pago integration and transactional emails from Festivy by copying small modules instead of building a premature shared package.',

    /* --- Contact --------------------------------------------------------- */
    'contact.title':    'Contact',
    'contact.lead':     'If you are looking for a .NET / React developer for your team, email me or download my résumé.',
    'contact.cv':       'Download résumé (PDF)',

    /* --- Footer ---------------------------------------------------------- */
    'footer.copy':      '© 2026 Leonardo A. Di Salvo · Buenos Aires',
    'footer.aria':      'Links and profiles',

    /* --- UI -------------------------------------------------------------- */
    'ui.pending':       'pending',
  },
};
