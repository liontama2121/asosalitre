/**
 * Almacén del panel en MODO DEMOSTRACIÓN: guarda en localStorage de este
 * navegador. En la fase 3 cada función se reemplaza por una llamada a la
 * API (Hono + D1) con permisos verificados en el servidor.
 */
export type Rol = 'Gerencia' | 'Editor' | 'Tesorería' | 'Logística';
export type Usuario = { nombre: string; rol: Rol };

export type EntradaBitacora = { fecha: string; usuario: string; rol: Rol; accion: string };

const leer = <T,>(clave: string, porDefecto: T): T => {
  try {
    const v = localStorage.getItem(clave);
    return v ? (JSON.parse(v) as T) : porDefecto;
  } catch {
    return porDefecto;
  }
};
const escribir = (clave: string, valor: unknown) => {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {}
};

export const almacen = { leer, escribir };

export const CLAVES = {
  usuario: 'asosalitre-admin-usuario',
  contenido: 'asosalitre-admin-contenido',
  movimientos: 'asosalitre-admin-movimientos',
  presupuestos: 'asosalitre-admin-presupuestos',
  noticias: 'asosalitre-admin-noticias',
  bitacora: 'asosalitre-admin-bitacora',
};

export function registrar(usuario: Usuario, accion: string) {
  const lista = leer<EntradaBitacora[]>(CLAVES.bitacora, []);
  lista.unshift({ fecha: new Date().toISOString(), usuario: usuario.nombre, rol: usuario.rol, accion });
  escribir(CLAVES.bitacora, lista.slice(0, 500));
}

/** Permisos por módulo (en la fase 3 se verifican también en el servidor). */
export const PERMISOS: Record<string, Rol[]> = {
  tablero: ['Gerencia', 'Editor', 'Tesorería', 'Logística'],
  contenido: ['Gerencia'],
  noticias: ['Gerencia', 'Editor'],
  finanzas: ['Gerencia', 'Tesorería'],
  bitacora: ['Gerencia'],
  eventos: ['Gerencia', 'Editor', 'Logística'],
  encuestas: ['Gerencia', 'Editor'],
  otros: ['Gerencia'],
};

export const puede = (rol: Rol, modulo: string) => (PERMISOS[modulo] ?? ['Gerencia']).includes(rol);

export const fechaCorta = (iso: string) =>
  new Date(iso).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' });

export const pesos = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

/** Descarga un archivo desde el navegador (JSON o CSV). */
export function descargar(nombre: string, contenido: string, tipo: string) {
  const blob = new Blob([contenido], { type: tipo });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
