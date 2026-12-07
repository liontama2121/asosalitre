/**
 * Guía Ciudad Salitre: preguntas y respuestas con información oficial.
 * Sin IA: el bot busca palabras clave y responde con estos textos.
 * Regla: NO agregar datos que la asociación no haya entregado.
 */
import asociacion from '../content/asociacion.json';

export type Accion = { texto: string; href: string; externo?: boolean };
export type Entrada = {
  id: string;
  pregunta: string;
  claves: string[];
  respuesta: string[];
  acciones?: Accion[];
};

const { horario, whatsapp } = asociacion;
const urlWhatsapp = `https://wa.me/${whatsapp.numero}?text=${encodeURIComponent(whatsapp.mensajeInicial)}`;

export const entradas: Entrada[] = [
  {
    id: 'horario',
    pregunta: '¿Cuál es el horario de atención?',
    claves: ['horario', 'hora', 'atienden', 'atencion', 'abierto', 'abren', 'cierran', 'dias', 'festivo', 'cuando'],
    respuesta: [
      `Atendemos ${horario.dias.toLowerCase()} de ${horario.franjas[0]} y de ${horario.franjas[1]}.`,
      horario.festivo,
      horario.nota,
    ],
    acciones: [{ texto: 'Ver contacto', href: '/contacto' }],
  },
  {
    id: 'sede',
    pregunta: '¿Dónde queda la sede?',
    claves: ['donde', 'direccion', 'sede', 'oficina', 'ubicados', 'quedan', 'queda', 'visitar', 'llegar'],
    respuesta: [`Nuestra sede está en la ${asociacion.direccion}.`, `Atendemos ${horario.dias.toLowerCase()}.`],
    acciones: [{ texto: 'Ver contacto', href: '/contacto' }],
  },
  {
    id: 'reportar',
    pregunta: '¿Cómo reporto una situación del sector?',
    claves: [
      'reportar', 'reporte', 'reporto', 'problema', 'problematica', 'denuncia', 'denunciar', 'situacion', 'hueco',
      'basura', 'luz', 'alumbrado', 'arbol', 'queja', 'reclamo', 'peticion', 'apoyo', 'solicitar',
    ],
    respuesta: [
      'Llena el formulario «Reporta una situación» o escríbenos desde Contacto.',
      'Cuéntanos qué pasa, la dirección exacta, la hora y, si los tienes, fotos o soportes. Con eso la gerencia adelanta la gestión ante las entidades.',
    ],
    acciones: [
      { texto: 'Reportar una situación', href: '/reporta' },
      { texto: 'Contacto', href: '/contacto' },
    ],
  },
  {
    id: 'whatsapp',
    pregunta: '¿Cómo me uno a los grupos de WhatsApp?',
    claves: ['whatsapp', 'wasap', 'grupo', 'grupos', 'unirme', 'unir', 'inscribirme', 'canal', 'canales'],
    respuesta: [
      'Diligencia el formato de inscripción a los grupos institucionales de WhatsApp.',
      'Por esos grupos llega también el Periódico Ciudad Salitre.',
    ],
    acciones: [{ texto: 'Inscribirme a los grupos', href: '/whatsapp' }],
  },
  {
    id: 'afiliacion',
    pregunta: '¿Cómo afilio mi conjunto?',
    claves: ['afiliar', 'afilio', 'afiliacion', 'afiliarse', 'afiliarme', 'asamblea', 'copropiedad', 'administrador', 'consejo'],
    respuesta: [
      'La afiliación la aprueba la Asamblea de Copropietarios de tu conjunto. Estos son los pasos:',
      '1. Abre espacios con el consejo y la administración. 2. Comparte la iniciativa con los vecinos. 3. Pide que el rubro de afiliación se incluya en el presupuesto. 4. Solicita la presentación de Asosalitre. 5. Presenta y apoya la propuesta en la asamblea. 6. Vota para aprobar el ingreso.',
    ],
    acciones: [{ texto: 'Afilia tu conjunto', href: '/afiliate' }],
  },
  {
    id: 'cuota',
    pregunta: '¿Cuánto cuesta la afiliación?',
    claves: ['cuota', 'cuesta', 'valor', 'precio', 'pagar', 'cobran'],
    respuesta: ['La gerencia te informa directamente el valor de la cuota de afiliación. Escríbenos y te contamos.'],
    acciones: [{ texto: 'Escribir a la gerencia', href: '/contacto' }],
  },
  {
    id: 'conjuntos',
    pregunta: '¿Qué conjuntos están afiliados?',
    claves: ['conjuntos', 'afiliados', 'cuales conjuntos', 'unidades', 'residentes', 'cuantos'],
    respuesta: [
      'Hoy son 9 conjuntos afiliados, con 1.291 unidades residenciales y cerca de 3.873 residentes:',
      'CR Avenida Parque, CR Caicú, CR Balcones del Salitre, CR Plaza Real I, CR Plaza Real II, CR Pontoverdi, CR Portal del Salitre, CR Puerto Vallarta y CR Santa Mónica Club House.',
    ],
    acciones: [{ texto: 'Ver conjuntos', href: '/conjuntos' }],
  },
  {
    id: 'programas',
    pregunta: '¿Qué programas tienen?',
    claves: ['programa', 'programas', 'que hacen', 'servicios', 'proyectos'],
    respuesta: [
      'Tenemos cinco programas: Respuestas por lo Nuestro, el Plan Estratégico de Seguridad (PESA), Salitre Emprende, ATENTOS (atención y prevención de emergencias) y PICA (comunicaciones).',
      'Salitre Convive está en desarrollo, y pronto llegan AMA (Adulto Mayor Asosalitre), ZOOSALITRE y VIP Asosalitre.',
    ],
    acciones: [{ texto: 'Conocer los programas', href: '/programas' }],
  },
  {
    id: 'seguridad',
    pregunta: '¿Qué hacen por la seguridad del barrio?',
    claves: ['seguridad', 'pesa', 'policia', 'mebog', 'cai', 'cuadrante', 'robo', 'inseguridad', 'delincuencia'],
    respuesta: [
      'Con el Plan Estratégico de Seguridad (PESA) coordinamos con las autoridades y las entidades para identificar, hacer seguimiento y mitigar situaciones de ilegalidad en el sector.',
      'Apoyamos la labor de la Policía MEBOG y del CAI Salitre. Para participar, afíliate y regístrate en los canales institucionales de WhatsApp.',
    ],
    acciones: [
      { texto: 'Programa PESA', href: '/programas/pesa' },
      { texto: 'Reportar una situación', href: '/reporta' },
    ],
  },
  {
    id: 'emprende',
    pregunta: '¿Qué es Salitre Emprende?',
    claves: ['emprende', 'emprendimiento', 'emprendedor', 'emprendedores', 'negocio', 'vender', 'catalogo'],
    respuesta: [
      'Salitre Emprende respalda los emprendimientos de la comunidad residencial con tres líneas: organización, capacitación y operación.',
      'Ya cuenta con 35 emprendedores inscritos. Puedes inscribirte desde la página del programa.',
    ],
    acciones: [{ texto: 'Ir a Salitre Emprende', href: '/salitre-emprende' }],
  },
  {
    id: 'emergencias',
    pregunta: '¿Qué hacer ante una emergencia?',
    claves: ['emergencia', 'emergencias', 'atentos', 'simulacro', 'temblor', 'sismo', 'incendio', 'prevencion'],
    respuesta: [
      'ATENTOS es nuestro programa de atención y prevención de emergencias: hace procesos informativos, espacios de sensibilización y acompaña jornadas como el Simulacro Distrital.',
      'Si la emergencia está ocurriendo, comunícate con la línea de emergencias de Bogotá.',
    ],
    acciones: [{ texto: 'Programa ATENTOS', href: '/programas/atentos' }],
  },
  {
    id: 'periodico',
    pregunta: '¿Qué es el Periódico Ciudad Salitre?',
    claves: ['periodico', 'edicion', 'ediciones', 'noticias', 'pdf', 'leer'],
    respuesta: [
      'Es nuestro periódico comunitario. Lo fundamos en 1993 y hoy es bimestral y virtual.',
      'Se distribuye por los grupos institucionales de WhatsApp y puedes leerlo en esta página.',
    ],
    acciones: [
      { texto: 'Leer el periódico', href: '/periodico' },
      { texto: 'Recibirlo por WhatsApp', href: '/whatsapp' },
    ],
  },
  {
    id: 'contacto',
    pregunta: '¿Cómo contacto a la asociación?',
    claves: ['contacto', 'contactar', 'correo', 'email', 'mail', 'telefono', 'llamar', 'escribir', 'numero', 'celular', 'gerencia'],
    respuesta: [
      `Escríbenos a ${asociacion.correo} o por WhatsApp al ${whatsapp.visible}.`,
      'También puedes usar el formulario de Contacto. Te responderemos lo antes posible.',
    ],
    acciones: [
      { texto: 'Formulario de contacto', href: '/contacto' },
      { texto: 'Escribir por WhatsApp', href: urlWhatsapp, externo: true },
    ],
  },
  {
    id: 'que-es',
    pregunta: '¿Qué es ASOSALITRE?',
    claves: ['que es', 'asosalitre', 'quienes son', 'quienes somos', 'asociacion', 'mision', 'historia', '1993'],
    respuesta: [
      'Somos una organización comunitaria de carácter civil sin ánimo de lucro, creada por líderes de la comunidad en 1993.',
      'Trabajamos por el bien común de los conjuntos afiliados de Ciudad Salitre Occidental: bienestar, integración y defensa del sector, con gestión ante entidades públicas y privadas.',
    ],
    acciones: [{ texto: 'Quiénes somos', href: '/nosotros' }],
  },
  {
    id: 'actividades',
    pregunta: '¿Cómo me entero de las actividades?',
    claves: ['enterarme', 'entero', 'actividades', 'eventos', 'informacion', 'redes', 'facebook', 'instagram', 'novedades'],
    respuesta: ['Inscríbete en nuestros canales de comunicación institucional y síguenos en redes sociales.'],
    acciones: [
      { texto: 'Ver eventos', href: '/eventos' },
      { texto: 'Grupos de WhatsApp', href: '/whatsapp' },
    ],
  },
  {
    id: 'equipo',
    pregunta: '¿Quién está a cargo de la asociación?',
    claves: ['gerente', 'junta', 'directiva', 'presidente', 'quien', 'cargo', 'equipo', 'director'],
    respuesta: [
      'El gerente es David Cajicá Rincón.',
      'La Junta Directiva del ciclo 2026 – 2027 la elige la Asamblea General Ordinaria de Delegados.',
    ],
    acciones: [{ texto: 'Junta y equipo', href: '/nosotros/junta' }],
  },
  {
    id: 'transparencia',
    pregunta: '¿Dónde veo los informes de gestión?',
    claves: ['informe', 'informes', 'gestion', 'transparencia', 'estados financieros', 'documentos', 'estatutos', 'certificado'],
    respuesta: [
      'En Transparencia publicamos los informes de gestión mensuales, los estados financieros, el certificado de la Cámara de Comercio y la política de tratamiento de datos.',
      'Los estatutos están disponibles para vecinos registrados.',
    ],
    acciones: [{ texto: 'Ir a Transparencia', href: '/transparencia' }],
  },
  {
    id: 'letra',
    pregunta: '¿Cómo agrando la letra?',
    claves: ['letra', 'grande', 'agrandar', 'tamano', 'leer mejor', 'no veo', 'oscuro', 'contraste'],
    respuesta: [
      'Toca el botón «A+» en la parte de arriba de la página y toda la letra se agranda. Tócalo otra vez para volver al tamaño normal.',
      'El botón de la luna activa el modo oscuro.',
    ],
  },
];

export const sugeridas = ['horario', 'sede', 'reportar', 'whatsapp', 'afiliacion', 'programas'];

export const respuestaDesconocida = {
  respuesta: [
    'Todavía no tengo esa respuesta. Escríbele a la gerencia y te ayudamos.',
  ],
  acciones: [
    { texto: 'Formulario de contacto', href: '/contacto' },
    { texto: 'Escribir por WhatsApp', href: urlWhatsapp, externo: true },
  ] as Accion[],
};
