/**
 * Movimiento del sitio con anime.js.
 * Reglas:
 *  - El contenido es visible sin JavaScript; aquí solo se anima.
 *  - Con prefers-reduced-motion no se anima nada.
 *  - Nada en bucle infinito. Duraciones de interfaz 200-300 ms; las
 *    entradas de escena pueden durar más porque no bloquean la lectura.
 */
import { animate, stagger, onScroll, splitText, createTimeline, utils } from 'animejs';

export const hayMovimiento = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;

const EASE = 'outExpo';

/** Entrada al hacer scroll: [data-revelar] y sus hijos [data-revelar-hijo]. */
export function revelarAlScroll(raiz: ParentNode = document) {
  raiz.querySelectorAll<HTMLElement>('[data-revelar]').forEach((el) => {
    const hijos = el.querySelectorAll<HTMLElement>('[data-revelar-hijo]');
    const objetivos = hijos.length ? hijos : [el];
    const tipo = el.dataset.revelar || 'subir';
    const desde =
      tipo === 'izquierda'
        ? { translateX: [-40, 0] }
        : tipo === 'escala'
          ? { scale: [0.94, 1] }
          : { translateY: [32, 0] };
    animate(objetivos, {
      opacity: [0, 1],
      ...desde,
      filter: ['blur(6px)', 'blur(0px)'],
      duration: 900,
      delay: stagger(80),
      ease: EASE,
      autoplay: onScroll({ target: el, enter: 'bottom-=8% top' }),
    });
  });
}

/** Cifras que cuentan desde cero: <span data-contador="1291">1.291</span> */
export function contadores(raiz: ParentNode = document) {
  const formato = new Intl.NumberFormat('es-CO');
  raiz.querySelectorAll<HTMLElement>('[data-contador]').forEach((el) => {
    const final = Number(el.dataset.contador);
    const sinFormato = el.dataset.sinFormato !== undefined;
    const desde = sinFormato ? Math.max(0, final - 40) : 0;
    const estado = { v: desde };
    animate(estado, {
      v: final,
      duration: 1800,
      ease: 'outQuart',
      modifier: utils.round(0),
      onUpdate: () => {
        el.textContent = sinFormato ? String(estado.v) : formato.format(estado.v);
      },
      autoplay: onScroll({ target: el, enter: 'bottom-=10% top' }),
    });
  });
}

/** Titulares que se levantan palabra por palabra: [data-titular]. */
export function titulares(raiz: ParentNode = document) {
  raiz.querySelectorAll<HTMLElement>('[data-titular]').forEach((el) => {
    const inmediato = el.dataset.titular === 'ya';
    const { words } = splitText(el, {
      words: { wrap: 'clip' },
      accessible: true,
    });
    animate(words, {
      translateY: ['110%', '0%'],
      rotate: [4, 0],
      duration: 1000,
      delay: stagger(60, { start: inmediato ? 150 : 0 }),
      ease: EASE,
      autoplay: inmediato ? true : onScroll({ target: el, enter: 'bottom-=10% top' }),
    });
  });
}

/**
 * La ciudad se construye: cada edificio crece desde el suelo, primero la
 * capa de atrás y luego la de adelante, saliendo desde el centro. Al final
 * el domo y el techo a dos aguas se asientan y se encienden las ventanas.
 */
export function levantarSilueta(contenedor: Element | null, opciones: { retraso?: number; ritmo?: number } = {}) {
  if (!contenedor) return null;
  const ritmo = opciones.ritmo ?? 1;
  const atras = contenedor.querySelectorAll('.skyline-atras .edificio');
  const adelante = contenedor.querySelectorAll('.skyline-adelante .edificio');
  const especiales = contenedor.querySelectorAll('.edificio-domo, .edificio-pico');
  const ventanas = contenedor.querySelectorAll('.ventana');
  // Las ventanas arrancan apagadas para que se enciendan después.
  utils.set(ventanas, { opacity: 0 });
  const tl = createTimeline({ delay: opciones.retraso ?? 0 });
  if (atras.length)
    tl.add(
      atras,
      {
        scaleY: [0, 1],
        duration: 1100 * ritmo,
        delay: stagger(55 * ritmo, { from: 'center' }),
        ease: 'outExpo',
      },
      0,
    );
  if (adelante.length)
    tl.add(
      adelante,
      {
        scaleY: [0, 1],
        duration: 900 * ritmo,
        delay: stagger(70 * ritmo, { from: 'center' }),
        ease: 'outBack(1.7)',
      },
      350 * ritmo,
    );
  if (especiales.length)
    tl.add(
      especiales,
      {
        scaleX: [1, 1.08, 1],
        scaleY: [1, 0.92, 1],
        duration: 600 * ritmo,
        ease: 'inOutQuad',
      },
      1300 * ritmo,
    );
  if (ventanas.length)
    tl.add(
      ventanas,
      {
        opacity: [0, (_: unknown, i: number) => (i % 3 === 0 ? 0.95 : 0.55)],
        duration: 420,
        delay: stagger(22 * ritmo, { from: 'random' }),
        ease: 'outQuad',
      },
      1250 * ritmo,
    );
  return tl;
}

/** Silueta del pie: se levanta al llegar al final de la página. */
function siluetaPie() {
  const pie = document.querySelector('[data-animar="pie-silueta"]');
  if (!pie) return;
  const tl = levantarSilueta(pie, { ritmo: 0.8 });
  tl?.pause();
  onScroll({ target: pie, enter: 'bottom top', onEnter: () => tl?.play() });
}

/** Botones magnéticos suaves (solo con puntero fino). */
function botonesMagneticos() {
  if (!matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-magnetico]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.28;
      animate(el, { x, y, duration: 300, ease: 'outQuad' });
    });
    el.addEventListener('pointerleave', () => {
      animate(el, { x: 0, y: 0, duration: 600, ease: 'outElastic(1, .5)' });
    });
  });
}

/** Las líneas de periódico se trazan al aparecer. */
function filetes() {
  document.querySelectorAll<HTMLElement>('.filete-doble, .filete-simple').forEach((f) => {
    animate(f, {
      scaleX: [0, 1],
      duration: 1100,
      ease: 'inOutExpo',
      autoplay: onScroll({ target: f, enter: 'bottom-=4% top' }),
    });
  });
}

export function iniciarMovimiento() {
  if (!hayMovimiento()) return;
  filetes();
  revelarAlScroll();
  contadores();
  titulares();
  siluetaPie();
  botonesMagneticos();
}
