/** Datos puros del periódico (sin íconos): se pueden usar en React y en Astro. */
export const seccionesDatos = [
  { slug: 'comunidad', nombre: 'Comunidad' },
  { slug: 'seguridad', nombre: 'Seguridad' },
  { slug: 'movilidad', nombre: 'Movilidad' },
  { slug: 'medio-ambiente', nombre: 'Medio ambiente' },
  { slug: 'cultura-y-deporte', nombre: 'Cultura y deporte' },
  { slug: 'opinion', nombre: 'Opinión' },
  { slug: 'adulto-mayor', nombre: 'Adulto mayor' },
  { slug: 'salud', nombre: 'Salud' },
  { slug: 'mascotas', nombre: 'Mascotas' },
] as const;

export type SlugSeccion = (typeof seccionesDatos)[number]['slug'];

export type Nota = {
  slug: string;
  seccion: SlugSeccion;
  titular: string;
  bajada: string;
  cuerpo: string[];
  enlaces?: { texto: string; href: string }[];
};

/**
 * NOTAS DE EJEMPLO para ver cómo se verá el periódico.
 * Están armadas SOLO con hechos que entregó la asociación (programas,
 * gestión, cifras). No tienen fechas, citas ni datos inventados.
 * Las notas reales llegan desde D1 (fase 4) y reemplazan esta lista.
 */
export const muestra: Nota[] = [
  {
    slug: 'pesa-cinco-lineas-seguridad',
    seccion: 'seguridad',
    titular: 'PESA: cinco líneas de trabajo para la seguridad de Ciudad Salitre Occidental',
    bajada:
      'El Plan Estratégico de Seguridad coordina a la comunidad con las autoridades y las entidades locales, distritales y nacionales para identificar, hacer seguimiento y mitigar situaciones de ilegalidad.',
    cuerpo: [
      'El Plan Estratégico de Seguridad, PESA, es un programa unificado de estrategias y procedimientos de ASOSALITRE. Se coordina con las autoridades y con el trabajo conjunto entre entidades nacionales, distritales y locales y la comunidad, para identificar, hacer seguimiento, controlar y mitigar situaciones de ilegalidad y delincuencia en el sector.',
      'El programa se organiza en cinco líneas. La organizacional se ocupa de la planeación, la participación, la dirección y el seguimiento. La de operación caracteriza el territorio y sus problemáticas. La de sensibilización y promoción hace pedagogía para replicar el proyecto. La de prevención trabaja en seguimiento, disuasión y espacios informativos. Y la de reacción mantiene canales unificados que respaldan a las autoridades.',
      'Al frente están la Gerencia, la Vicepresidencia y la Comisión Institucional y de Seguridad, junto con los administradores, la comunidad afiliada y las entidades. La asociación apoya además la labor de la Policía MEBOG y del CAI Salitre.',
      'Para participar, los vecinos de los conjuntos afiliados pueden registrarse en los canales institucionales de WhatsApp.',
    ],
    enlaces: [
      { texto: 'Conoce el programa PESA', href: '/programas/pesa' },
      { texto: 'Reporta una situación', href: '/reporta' },
    ],
  },
  {
    slug: 'salitre-emprende-35-emprendedores',
    seccion: 'comunidad',
    titular: 'Salitre Emprende ya reúne a 35 emprendedores del sector',
    bajada: 'El programa respalda las iniciativas de la comunidad residencial con tres líneas: organización, capacitación y operación.',
    cuerpo: [
      'Salitre Emprende es el programa con el que ASOSALITRE respalda las iniciativas de emprendimiento de la comunidad residencial. Hoy cuenta con 35 emprendedores inscritos.',
      'El programa trabaja en tres líneas: organización, capacitación y operación. Sus actividades incluyen la planeación del programa, convenios estratégicos con actores del sector, herramientas de posicionamiento y divulgación entre la comunidad salitrense, una comunidad organizada de emprendedores y la meta de ser un programa autosostenible.',
      'Lo lideran la Gerencia, la Vicepresidencia y la Comisión de Bienestar, junto con los emprendedores registrados. Muy pronto la página tendrá el catálogo de emprendimientos, con buscador por categoría y botón para escribirle a cada emprendedor por WhatsApp.',
    ],
    enlaces: [{ texto: 'Ir a Salitre Emprende', href: '/salitre-emprende' }],
  },
  {
    slug: 'huerta-uaque-maloka',
    seccion: 'medio-ambiente',
    titular: 'Huerta Uaque Maloka: un espacio verde que apoyamos desde su creación',
    bajada: 'En 2023 la asociación apoyó la creación de la huerta, junto al cuidado permanente del arbolado y las zonas ambientales.',
    cuerpo: [
      'En 2023 ASOSALITRE apoyó la creación de la huerta Uaque Maloka – Ambiente, un espacio verde para el sector.',
      'El cuidado del ambiente hace parte de la gestión permanente de la asociación: cada año se trabaja en la siembra y el cuidado del arbolado y las zonas ambientales, y los conjuntos afiliados cuentan con un cronograma de mantenimiento de zonas verdes, poda y procesos ambientales.',
      'Entre los aliados de la asociación están la Secretaría de Ambiente, Ciudad Limpia y Maloka.',
    ],
  },
  {
    slug: 'seguimiento-regiotram',
    seccion: 'movilidad',
    titular: 'Seguimos de cerca las obras del Regiotram',
    bajada:
      'La asociación hace seguimiento y veeduría a los proyectos de infraestructura distrital que pasan por el sector, como lo hizo con TransMilenio.',
    cuerpo: [
      'Entre las tareas permanentes de ASOSALITRE está el seguimiento y la veeduría a los proyectos de infraestructura distrital que impactan a Ciudad Salitre Occidental. Lo hizo con TransMilenio y hoy lo hace con el Regiotram.',
      'La asociación también hace seguimiento al mantenimiento de la malla vial y a los operativos de movilidad, y sirve de enlace institucional para los conjuntos afiliados.',
      'Si notas una situación de movilidad que requiere atención, puedes reportarla para que la gerencia la gestione ante las entidades.',
    ],
    enlaces: [{ texto: 'Reporta una situación', href: '/reporta' }],
  },
  {
    slug: 'megatomas-recuperacion-espacios',
    seccion: 'comunidad',
    titular: 'Megatomas interinstitucionales para recuperar los espacios del barrio',
    bajada: 'Desde 2023 apoyamos las jornadas de la Alcaldía Local, la Terminal, la Policía y otras entidades.',
    cuerpo: [
      'Desde 2023 ASOSALITRE gestiona y apoya las megatomas interinstitucionales de la Alcaldía Local, la Terminal, la Policía y otras entidades para la recuperación de espacios en el sector.',
      'Estas jornadas se suman a la gestión permanente de la asociación: recuperación de infraestructura del espacio público, mantenimiento de malla vial y mobiliario, y lavado de puentes peatonales.',
    ],
  },
  {
    slug: 'pista-patinaje-calle-25',
    seccion: 'cultura-y-deporte',
    titular: 'La pista de patinaje de la Calle 25, recuperada con gestión comunitaria',
    bajada: 'Uno de los logros de la gestión histórica de la asociación para el disfrute de todos los vecinos.',
    cuerpo: [
      'La recuperación de la pista de patinaje de la Calle 25 hace parte de la gestión histórica de ASOSALITRE.',
      'En la misma línea, la asociación acompañó la cancha de fútbol 10 del IDRD en el Parque del Fuego. Pronto llegará Salitre Convive, un programa de integración comunitaria en torno a la cultura, la música, la recreación y el deporte.',
    ],
    enlaces: [{ texto: 'Nuestra gestión', href: '/nosotros/gestion' }],
  },
  {
    slug: 'ama-adulto-mayor',
    seccion: 'adulto-mayor',
    titular: 'AMA, el programa para el adulto mayor, viene en camino',
    bajada: 'Adulto Mayor Asosalitre hace parte de los programas que la asociación presentará próximamente.',
    cuerpo: [
      'AMA, Adulto Mayor Asosalitre, es uno de los programas que la asociación presentará próximamente.',
      'Mientras tanto, recuerda que en esta página puedes tocar el botón «A+» para agrandar la letra, y que la Guía Salitre responde las preguntas más comunes.',
    ],
  },
  {
    slug: 'zoosalitre-mascotas',
    seccion: 'mascotas',
    titular: 'ZOOSALITRE: mascotas y defensa animal, muy pronto',
    bajada: 'Un nuevo programa de la asociación dedicado a los animales de compañía del sector.',
    cuerpo: ['ZOOSALITRE, el programa de mascotas y defensa animal, hace parte de los programas que ASOSALITRE presentará próximamente.'],
  },
];

export const notaPorSlug = (slug: string) => muestra.find((n) => n.slug === slug);
export const urlNota = (n: Nota) => `/periodico/${n.seccion}/${n.slug}`;

export const ediciones = [
  { numero: 3, estado: 'borrador' },
  { numero: 2, estado: 'borrador' },
  { numero: 1, estado: 'borrador' },
] as const;
