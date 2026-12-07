/**
 * Panel administrativo de ASOSALITRE (MODO DEMOSTRACIÓN).
 * Todo se guarda en este navegador. En la fase 3 se conecta a la API con
 * autenticación real (correo + contraseña + código) y permisos en el servidor.
 */
import { useEffect, useState, type FormEvent } from 'react';
import {
  LayoutDashboard, PencilLine, Newspaper, Wallet, ScrollText, CalendarDays, ClipboardList, Vote, Users, Megaphone,
  Store, Inbox, FileText, LogOut, Menu, X, ShieldAlert, TriangleAlert, ExternalLink, Construction,
} from 'lucide-react';
import { almacen, CLAVES, registrar, puede, fechaCorta, pesos, type Rol, type Usuario, type EntradaBitacora } from './almacen';
import Contenido from './Contenido';
import Finanzas, { type Movimiento } from './Finanzas';
import Noticias, { type NotaPanel } from './Noticias';

type Modulo = { id: string; texto: string; Icono: typeof LayoutDashboard; permiso: string; listo: boolean };
const MODULOS: Modulo[] = [
  { id: 'tablero', texto: 'Tablero', Icono: LayoutDashboard, permiso: 'tablero', listo: true },
  { id: 'contenido', texto: 'Contenido del sitio', Icono: PencilLine, permiso: 'contenido', listo: true },
  { id: 'noticias', texto: 'Noticias y periódico', Icono: Newspaper, permiso: 'noticias', listo: true },
  { id: 'finanzas', texto: 'Presupuesto y movimientos', Icono: Wallet, permiso: 'finanzas', listo: true },
  { id: 'bitacora', texto: 'Usuarios y bitácora', Icono: ScrollText, permiso: 'bitacora', listo: true },
  { id: 'eventos', texto: 'Eventos e inscripciones', Icono: CalendarDays, permiso: 'eventos', listo: false },
  { id: 'reportes', texto: 'Reportes de situaciones', Icono: Megaphone, permiso: 'otros', listo: false },
  { id: 'encuestas', texto: 'Encuestas', Icono: Vote, permiso: 'encuestas', listo: false },
  { id: 'vecinos', texto: 'Vecinos', Icono: Users, permiso: 'otros', listo: false },
  { id: 'emprende', texto: 'Salitre Emprende', Icono: Store, permiso: 'otros', listo: false },
  { id: 'mensajes', texto: 'Mensajes', Icono: Inbox, permiso: 'otros', listo: false },
  { id: 'transparencia', texto: 'Transparencia', Icono: FileText, permiso: 'otros', listo: false },
  { id: 'informes', texto: 'Informes y descargas', Icono: ClipboardList, permiso: 'otros', listo: false },
];

const ROLES: { rol: Rol; texto: string }[] = [
  { rol: 'Gerencia', texto: 'Todo el panel' },
  { rol: 'Editor', texto: 'Contenido del periódico, eventos y encuestas' },
  { rol: 'Tesorería', texto: 'Presupuesto y movimientos' },
  { rol: 'Logística', texto: 'Eventos e inscripciones' },
];

function Ingreso({ onEntrar }: { onEntrar: (u: Usuario) => void }) {
  const entrar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    onEntrar({ nombre: String(f.get('nombre')).trim(), rol: f.get('rol') as Rol });
  };
  return (
    <div className="grid min-h-dvh place-items-center bg-fondo p-4">
      <form onSubmit={entrar} className="tarjeta grid w-full max-w-md gap-5 p-7 md:p-9">
        <div>
          <p className="font-display text-[0.95rem] font-semibold text-accion">ASOSALITRE</p>
          <h1 className="mt-1 text-[1.9rem]">Panel administrativo</h1>
        </div>
        <p className="flex items-start gap-2 rounded-xl bg-[#fff6e5] p-4 text-[0.9rem] text-[#5a3600]" role="note">
          <TriangleAlert size={18} className="mt-0.5 shrink-0" />
          Modo demostración: eliges un rol para probar el panel y los cambios se guardan solo en este navegador. El ingreso con
          correo, contraseña y código de verificación se activa con el servidor.
        </p>
        <div className="campo">
          <label htmlFor="i-nombre">Tu nombre</label>
          <input id="i-nombre" name="nombre" className="entrada" required defaultValue="David Cajicá Rincón" autoComplete="name" />
        </div>
        <fieldset className="campo">
          <legend>Rol</legend>
          <div className="grid gap-2">
            {ROLES.map((r, i) => (
              <label key={r.rol} className="flex min-h-14 items-center gap-3 rounded-xl bg-superficie-2 px-4 py-2">
                <input type="radio" name="rol" value={r.rol} defaultChecked={i === 0} className="casilla" />
                <span>
                  <span className="font-display block font-semibold">{r.rol}</span>
                  <span className="block text-[0.85rem] text-texto-2">{r.texto}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <button type="submit" className="btn btn-primario">Entrar al panel</button>
        <a href="/" className="enlace justify-self-center text-[0.95rem]">Volver al sitio</a>
      </form>
    </div>
  );
}

function Tablero({ usuario, ir }: { usuario: Usuario; ir: (m: string) => void }) {
  const notas = almacen.leer<NotaPanel[]>(CLAVES.noticias, []);
  const movs = almacen.leer<Movimiento[]>(CLAVES.movimientos, []);
  const bitacora = almacen.leer<EntradaBitacora[]>(CLAVES.bitacora, []);
  const saldo = movs.reduce((a, m) => a + (m.tipo === 'ingreso' ? m.valor : -m.valor), 0);
  const tarjetas = [
    { texto: 'Notas del periódico', valor: String(notas.length || 8), modulo: 'noticias', Icono: Newspaper },
    ...(puede(usuario.rol, 'finanzas')
      ? [{ texto: 'Saldo registrado', valor: pesos(saldo), modulo: 'finanzas', Icono: Wallet }, { texto: 'Movimientos', valor: String(movs.length), modulo: 'finanzas', Icono: ClipboardList }]
      : []),
    { texto: 'Reportes abiertos', valor: '0', modulo: 'reportes', Icono: Megaphone },
    { texto: 'Mensajes sin responder', valor: '0', modulo: 'mensajes', Icono: Inbox },
  ];
  return (
    <div className="grid gap-6">
      <h2 className="text-[1.7rem]">Hola, {usuario.nombre.split(' ')[0]}</h2>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tarjetas.filter((t) => puede(usuario.rol, MODULOS.find((m) => m.id === t.modulo)!.permiso)).map((t) => (
          <li key={t.texto}>
            <button type="button" onClick={() => ir(t.modulo)} className="tarjeta flex w-full items-center gap-4 p-5 text-left transition-transform hover:-translate-y-0.5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--verde-salitre)] text-tinta"><t.Icono size={22} /></span>
              <span>
                <span className="block text-[0.9rem] text-texto-2">{t.texto}</span>
                <span className="font-display block text-[1.5rem] font-bold tabular-nums">{t.valor}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <section className="tarjeta p-5" aria-labelledby="ultimas">
        <h3 id="ultimas" className="text-[1.2rem]">Últimas acciones</h3>
        {bitacora.length ? (
          <ul className="mt-3 divide-y divide-linea">
            {bitacora.slice(0, 6).map((b, i) => (
              <li key={i} className="py-3 text-[0.95rem]">
                {b.accion}
                <span className="block text-[0.82rem] text-texto-2">{b.usuario} ({b.rol}) · {fechaCorta(b.fecha)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-texto-2">Aún no hay acciones registradas.</p>
        )}
      </section>
    </div>
  );
}

function Bitacora() {
  const lista = almacen.leer<EntradaBitacora[]>(CLAVES.bitacora, []);
  return (
    <section className="tarjeta p-5 md:p-7" aria-labelledby="bitacora-titulo">
      <h2 id="bitacora-titulo" className="text-[1.5rem]">Bitácora</h2>
      <p className="mt-1 text-texto-2">Registro de quién hizo qué en el panel. No se puede borrar.</p>
      {lista.length ? (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-[0.95rem]">
            <thead className="text-[0.85rem] text-texto-2">
              <tr><th className="py-2 pr-3 font-semibold">Fecha</th><th className="py-2 pr-3 font-semibold">Usuario</th><th className="py-2 font-semibold">Acción</th></tr>
            </thead>
            <tbody>
              {lista.map((b, i) => (
                <tr key={i} className="border-t border-linea align-top">
                  <td className="py-3 pr-3 whitespace-nowrap">{fechaCorta(b.fecha)}</td>
                  <td className="py-3 pr-3">{b.usuario} <span className="text-texto-2">({b.rol})</span></td>
                  <td className="py-3">{b.accion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-4 text-texto-2">Aún no hay acciones registradas.</p>
      )}
    </section>
  );
}

function Pronto({ modulo }: { modulo: Modulo }) {
  return (
    <section className="tarjeta max-w-2xl p-8">
      <modulo.Icono size={36} className="text-accion" />
      <h2 className="mt-3 text-[1.5rem]">{modulo.texto}</h2>
      <p className="mt-2 flex items-center gap-2 font-semibold text-atencion"><Construction size={18} /> Se activa con el servidor</p>
      <p className="mt-2 text-texto-2">
        Este módulo trabaja con datos que envían los vecinos (formularios, inscripciones, votos), así que se conecta cuando
        esté la base de datos.
      </p>
    </section>
  );
}

export default function Panel() {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [actual, setActual] = useState('tablero');
  const [menu, setMenu] = useState(false);

  useEffect(() => setUsuario(almacen.leer<Usuario | null>(CLAVES.usuario, null)), []);

  if (!usuario)
    return (
      <Ingreso
        onEntrar={(u) => {
          almacen.escribir(CLAVES.usuario, u);
          registrar(u, 'Entró al panel');
          setUsuario(u);
        }}
      />
    );

  const mod = MODULOS.find((m) => m.id === actual)!;
  const permitido = puede(usuario.rol, mod.permiso);
  const ir = (id: string) => {
    setActual(id);
    setMenu(false);
    window.scrollTo({ top: 0 });
  };
  const salir = () => {
    registrar(usuario, 'Salió del panel');
    almacen.escribir(CLAVES.usuario, null);
    setUsuario(null);
  };

  return (
    <div className="min-h-dvh bg-fondo lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className={`${menu ? 'block' : 'hidden'} fixed inset-0 z-40 overflow-y-auto bg-tinta p-5 text-niebla lg:sticky lg:top-0 lg:block lg:h-dvh`} aria-label="Módulos del panel">
        <div className="flex items-center justify-between">
          <p className="font-display text-[1.15rem] font-bold text-[var(--verde-salitre)]">ASOSALITRE · Panel</p>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-full lg:hidden" aria-label="Cerrar menú" onClick={() => setMenu(false)}><X size={22} /></button>
        </div>
        <nav className="mt-6">
          <ul className="grid gap-1">
            {MODULOS.filter((m) => puede(usuario.rol, m.permiso)).map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => ir(m.id)}
                  aria-current={m.id === actual ? 'page' : undefined}
                  className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left text-[0.95rem] font-medium hover:bg-white/10 aria-[current=page]:bg-[var(--verde-salitre)] aria-[current=page]:text-tinta"
                >
                  <m.Icono size={20} className="shrink-0" />
                  <span className="flex-1">{m.texto}</span>
                  {!m.listo && <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.7rem]">pronto</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 border-t border-white/10 pt-5 text-[0.9rem]">
          <p className="font-semibold">{usuario.nombre}</p>
          <p className="text-[#c9d3ae]">{usuario.rol}</p>
          <a href="/" className="mt-4 flex min-h-11 items-center gap-2 rounded-xl px-3 hover:bg-white/10" target="_blank" rel="noopener">
            <ExternalLink size={18} /> Ver el sitio
          </a>
          <button type="button" onClick={salir} className="flex min-h-11 w-full items-center gap-2 rounded-xl px-3 text-left hover:bg-white/10">
            <LogOut size={18} /> Salir
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex min-h-16 items-center gap-3 border-b border-linea bg-fondo/95 px-4 backdrop-blur md:px-8">
          <button type="button" className="icono-btn lg:hidden" aria-label="Abrir menú" onClick={() => setMenu(true)}><Menu size={22} /></button>
          <h1 className="text-[1.25rem] md:text-[1.45rem]">{mod.texto}</h1>
          <span className="ml-auto hidden rounded-full bg-[#fff6e5] px-3 py-1.5 text-[0.8rem] font-semibold text-[#5a3600] sm:inline">Modo demostración</span>
        </header>
        <main className="p-4 md:p-8">
          {!permitido ? (
            <section className="tarjeta max-w-xl p-8">
              <ShieldAlert size={36} className="text-error" />
              <h2 className="mt-3 text-[1.4rem]">No tienes permiso para este módulo</h2>
              <p className="mt-2 text-texto-2">Pídele a la gerencia que revise tu rol.</p>
            </section>
          ) : actual === 'tablero' ? (
            <Tablero usuario={usuario} ir={ir} />
          ) : actual === 'contenido' ? (
            <Contenido usuario={usuario} />
          ) : actual === 'noticias' ? (
            <Noticias usuario={usuario} />
          ) : actual === 'finanzas' ? (
            <Finanzas usuario={usuario} />
          ) : actual === 'bitacora' ? (
            <Bitacora />
          ) : (
            <Pronto modulo={mod} />
          )}
        </main>
      </div>
    </div>
  );
}
