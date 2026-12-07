/**
 * El plano vivo de Ciudad Salitre: se traza, tiene tráfico sobre las
 * avenidas reales, profundidad con el scroll y sigue al puntero.
 * Requiere en el DOM: .fondo-mapa (con <MapaSalitre trafico />),
 * .ciudad-entrada (con <Skyline />) y .btn-pausa.
 */
import { animate, onScroll, createDrawable, createMotionPath, stagger } from 'animejs';
import { hayMovimiento, levantarSilueta } from './movimiento';

export function iniciarPlano(opciones: { contenedor: string; zonaPuntero: string }) {
  if (!hayMovimiento()) return;

  // El plano se traza: primero parques y calles, luego las vías.
  animate('.fondo-mapa .mapa-parques, .fondo-mapa .mapa-agua, .fondo-mapa .mapa-calles', {
    opacity: [0, 1],
    duration: 1800,
    delay: stagger(250, { start: 200 }),
    ease: 'outQuad',
  });
  animate(createDrawable('.fondo-mapa .mapa-vias, .mapa-en-portada .mapa-vias'), {
    draw: ['0 0', '0 1'],
    duration: 4200,
    delay: 300,
    ease: 'inOutQuad',
  });

  // La ciudad se construye.
  levantarSilueta(document.querySelector('.ciudad-entrada'), { retraso: 250, ritmo: 1.15 });

  // Tráfico sobre avenidas reales (Calle 26, Cra. 68, Cra. 72, Calle 24, Cra. 68D…).
  const autos: ReturnType<typeof animate>[] = [];
  document.querySelectorAll<SVGCircleElement>('.fondo-mapa .mapa-auto').forEach((auto) => {
    const ruta = document.getElementById(auto.dataset.ruta!) as unknown as SVGPathElement;
    const largo = Number(auto.dataset.largo);
    const duracion = largo * (auto.dataset.sentido === '1' ? 13 : 17);
    const { translateX, translateY } = createMotionPath(ruta);
    const a = animate(auto, {
      translateX,
      translateY,
      opacity: [
        { to: 0.95, duration: 900 },
        { to: 0.95, duration: duracion - 1800 },
        { to: 0, duration: 900 },
      ],
      duration: duracion,
      ease: 'linear',
      loop: true,
      reversed: auto.dataset.sentido === '-1',
      autoplay: false,
    });
    a.seek(Math.random() * duracion);
    autos.push(a);
  });

  let pausado = false;
  try {
    pausado = localStorage.getItem('asosalitre-plano-pausado') === '1';
  } catch {}
  let visible = true;
  const sincronizar = () => autos.forEach((a) => (visible && !pausado ? a.play() : a.pause()));
  setTimeout(sincronizar, 2600);
  const fondo = document.querySelector('.fondo-mapa');
  if (fondo)
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sincronizar();
    }).observe(fondo);

  // Botón de pausa (WCAG 2.2.2: todo movimiento continuo se puede detener).
  const btn = document.querySelector<HTMLButtonElement>('.btn-pausa');
  if (btn) {
    const pintar = () => {
      btn.setAttribute('aria-pressed', String(pausado));
      btn.querySelector('span')!.textContent = pausado ? 'Reanudar movimiento del plano' : 'Pausar movimiento del plano';
      btn.querySelector('.icono-pausa')?.classList.toggle('hidden', pausado);
      btn.querySelector('.icono-play')?.classList.toggle('hidden', !pausado);
    };
    btn.hidden = false;
    pintar();
    btn.addEventListener('click', () => {
      pausado = !pausado;
      try {
        localStorage.setItem('asosalitre-plano-pausado', pausado ? '1' : '0');
      } catch {}
      pintar();
      sincronizar();
    });
  }

  // Profundidad: el plano se mueve más lento que la página.
  animate('.fondo-mapa > svg', {
    translateY: ['-4%', '10%'],
    scale: [1.16, 1.16],
    ease: 'linear',
    autoplay: onScroll({ target: opciones.contenedor, enter: 'top top', leave: 'bottom top', sync: 0.3 }),
  });

  // El plano sigue suavemente al puntero.
  const zona = document.querySelector<HTMLElement>(opciones.zonaPuntero);
  if (zona && matchMedia('(pointer: fine)').matches) {
    zona.addEventListener('pointermove', (e) => {
      const px = e.clientX / innerWidth - 0.5;
      const py = e.clientY / innerHeight - 0.5;
      animate('.fondo-mapa .mapa-g', { translateX: px * -40, translateY: py * -28, duration: 1400, ease: 'outQuad' });
    });
  }
}
