/**
 * Formularios públicos (fase 2: solo interfaz).
 * Valida en el navegador y muestra un estado claro. El envío real a la API
 * (Hono + D1 + Turnstile) se conecta en la fase 3: basta con quitar
 * `data-sin-servidor` del <form>.
 */
export function prepararFormularios() {
  document.querySelectorAll<HTMLFormElement>('form[data-formulario]').forEach((form) => {
    const estado = form.querySelector<HTMLElement>('[data-estado]');
    form.addEventListener('submit', (e) => {
      if (!form.hasAttribute('data-sin-servidor')) return;
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (estado) {
        estado.hidden = false;
        estado.focus();
      }
    });
  });
}
