/** Noticias del periódico: lista, edición, estado y nota destacada. */
import { useState, type FormEvent } from 'react';
import { Plus, Pencil, Star, Eye, Check, X, FileText, Clock, Send } from 'lucide-react';
import { muestra, seccionesDatos as secciones } from '../../lib/periodico-datos';
import { almacen, CLAVES, registrar, type Usuario } from './almacen';

type Estado = 'borrador' | 'programada' | 'publicada';
export type NotaPanel = {
  slug: string;
  seccion: string;
  titular: string;
  bajada: string;
  cuerpo: string;
  estado: Estado;
  destacada: boolean;
  autor: string;
  ejemplo?: boolean;
};

const inicial = (): NotaPanel[] =>
  muestra.map((n, i) => ({
    slug: n.slug,
    seccion: n.seccion,
    titular: n.titular,
    bajada: n.bajada,
    cuerpo: n.cuerpo.join('\n\n'),
    estado: 'borrador',
    destacada: i === 0,
    autor: 'Gerencia Asosalitre',
    ejemplo: true,
  }));

const ESTADOS: Record<Estado, { texto: string; Icono: typeof FileText; clase: string }> = {
  borrador: { texto: 'Borrador', Icono: FileText, clase: 'bg-superficie-2 text-texto' },
  programada: { texto: 'Programada', Icono: Clock, clase: 'bg-[#fff6e5] text-[#5a3600]' },
  publicada: { texto: 'Publicada', Icono: Send, clase: 'bg-[#e6f2e7] text-exito' },
};

const slugDe = (t: string) =>
  t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);

export default function Noticias({ usuario }: { usuario: Usuario }) {
  const [notas, setNotas] = useState<NotaPanel[]>(() => almacen.leer(CLAVES.noticias, inicial()));
  const [editando, setEditando] = useState<NotaPanel | null>(null);

  const guardarTodo = (lista: NotaPanel[]) => {
    setNotas(lista);
    almacen.escribir(CLAVES.noticias, lista);
  };

  const guardar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editando) return;
    const f = new FormData(e.currentTarget);
    const titular = String(f.get('titular')).trim();
    const nota: NotaPanel = {
      ...editando,
      titular,
      slug: editando.slug || slugDe(titular),
      seccion: String(f.get('seccion')),
      bajada: String(f.get('bajada')).trim(),
      cuerpo: String(f.get('cuerpo')).trim(),
      estado: f.get('estado') as Estado,
      destacada: f.get('destacada') === 'on',
    };
    const existe = notas.some((n) => n.slug === editando.slug && editando.slug);
    let lista = existe ? notas.map((n) => (n.slug === editando.slug ? nota : n)) : [nota, ...notas];
    if (nota.destacada) lista = lista.map((n) => (n.slug === nota.slug ? n : { ...n, destacada: false }));
    guardarTodo(lista);
    registrar(usuario, `${existe ? 'Editó' : 'Creó'} la nota «${nota.titular}» (${ESTADOS[nota.estado].texto.toLowerCase()})`);
    setEditando(null);
  };

  if (editando) {
    return (
      <form onSubmit={guardar} className="tarjeta grid gap-5 p-5 md:p-7" aria-label="Editar nota">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[1.5rem]">{editando.slug ? 'Editar nota' : 'Nueva nota'}</h2>
          <button type="button" className="btn btn-secundario !min-h-11" onClick={() => setEditando(null)}><X size={18} /> Cancelar</button>
        </div>
        <div className="campo">
          <label htmlFor="n-titular">Titular</label>
          <input id="n-titular" name="titular" className="entrada font-display !text-[1.15rem] font-semibold" defaultValue={editando.titular} required maxLength={160} />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="campo">
            <label htmlFor="n-seccion">Sección</label>
            <select id="n-seccion" name="seccion" className="entrada" defaultValue={editando.seccion}>
              {secciones.map((s) => <option key={s.slug} value={s.slug}>{s.nombre}</option>)}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="n-estado">Estado</label>
            <select id="n-estado" name="estado" className="entrada" defaultValue={editando.estado}>
              <option value="borrador">Borrador</option>
              <option value="programada">Programada</option>
              <option value="publicada">Publicada</option>
            </select>
          </div>
          <label className="flex min-h-12 items-center gap-3 self-end rounded-xl bg-superficie-2 px-4">
            <input type="checkbox" name="destacada" className="casilla" defaultChecked={editando.destacada} />
            <Star size={18} className="text-accion" /> Nota destacada
          </label>
        </div>
        <div className="campo">
          <label htmlFor="n-bajada">Bajada (resumen de 1 o 2 líneas)</label>
          <textarea id="n-bajada" name="bajada" className="entrada !min-h-24" defaultValue={editando.bajada} required maxLength={300} />
        </div>
        <div className="campo">
          <label htmlFor="n-cuerpo">Texto de la nota</label>
          <textarea id="n-cuerpo" name="cuerpo" className="entrada !min-h-72" defaultValue={editando.cuerpo} required />
          <p className="ayuda">Deja una línea en blanco entre párrafos. La foto y el PDF se suben en la versión con servidor (R2).</p>
        </div>
        <button type="submit" className="btn btn-primario justify-self-start"><Check size={18} /> Guardar nota</button>
      </form>
    );
  }

  return (
    <section className="tarjeta p-5 md:p-7" aria-labelledby="noticias-titulo">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="noticias-titulo" className="text-[1.5rem]">Notas del periódico</h2>
        <button
          type="button"
          className="btn btn-primario !min-h-11"
          onClick={() => setEditando({ slug: '', seccion: 'comunidad', titular: '', bajada: '', cuerpo: '', estado: 'borrador', destacada: false, autor: 'Gerencia Asosalitre' })}
        >
          <Plus size={18} /> Nueva nota
        </button>
      </div>
      <ul className="mt-5 divide-y divide-linea">
        {notas.map((n) => {
          const est = ESTADOS[n.estado];
          return (
            <li key={n.slug} className="flex flex-wrap items-center gap-4 py-4">
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-[0.82rem]">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold ${est.clase}`}><est.Icono size={13} /> {est.texto}</span>
                  <span className="text-texto-2">{secciones.find((s) => s.slug === n.seccion)?.nombre}</span>
                  {n.destacada && <span className="inline-flex items-center gap-1 font-semibold text-accion"><Star size={13} /> Destacada</span>}
                  {n.ejemplo && <span className="text-texto-2">· Ejemplo</span>}
                </p>
                <p className="font-display mt-1 text-[1.05rem] leading-snug font-semibold">{n.titular}</p>
              </div>
              <div className="flex gap-2">
                {n.ejemplo && (
                  <a href={`/periodico/${n.seccion}/${n.slug}`} target="_blank" rel="noopener" className="btn btn-secundario !min-h-11 !px-4 !text-[0.85rem]">
                    <Eye size={16} /> Ver
                  </a>
                )}
                <button type="button" className="btn btn-secundario !min-h-11 !px-4 !text-[0.85rem]" onClick={() => setEditando(n)}>
                  <Pencil size={16} /> Editar
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
