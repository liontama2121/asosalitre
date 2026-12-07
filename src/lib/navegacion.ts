export type Enlace = { href: string; texto: string; desc?: string };

/** Enlaces visibles en la barra en pantallas grandes. */
export const navPrincipal: Enlace[] = [
  { href: '/nosotros', texto: 'Nosotros' },
  { href: '/programas', texto: 'Programas' },
  { href: '/periodico', texto: 'Periódico' },
  { href: '/eventos', texto: 'Eventos' },
  { href: '/contacto', texto: 'Contacto' },
];

/** Mapa completo, agrupado, para el menú amplio y el pie. */
export const grupos: { titulo: string; enlaces: Enlace[] }[] = [
  {
    titulo: 'La asociación',
    enlaces: [
      { href: '/nosotros', texto: 'Quiénes somos' },
      { href: '/nosotros/gestion', texto: 'Nuestra gestión' },
      { href: '/nosotros/junta', texto: 'Junta directiva y equipo' },
      { href: '/conjuntos', texto: 'Conjuntos afiliados' },
      { href: '/transparencia', texto: 'Transparencia' },
      { href: '/afiliate', texto: 'Afilia tu conjunto' },
    ],
  },
  {
    titulo: 'Para el vecino',
    enlaces: [
      { href: '/reporta', texto: 'Reporta una situación' },
      { href: '/programas', texto: 'Programas' },
      { href: '/salitre-emprende', texto: 'Salitre Emprende' },
      { href: '/eventos', texto: 'Eventos' },
      { href: '/encuestas', texto: 'Encuestas' },
      { href: '/cuenta', texto: 'Mi cuenta' },
    ],
  },
  {
    titulo: 'Infórmate',
    enlaces: [
      { href: '/periodico', texto: 'Periódico Ciudad Salitre' },
      { href: '/whatsapp', texto: 'Grupos de WhatsApp' },
      { href: '/preguntas', texto: 'Preguntas frecuentes' },
      { href: '/contacto', texto: 'Contacto' },
    ],
  },
];
