/**
 * Contenido del sitio: cada texto de la página es editable.
 * Recorre los JSON de src/content y genera un formulario por campo.
 */
import { useMemo, useState } from 'react';
import { Search, Download, RotateCcw, Plus, Trash2, Save, Check } from 'lucide-react';
import asociacion from '../../content/asociacion.json';
import nosotros from '../../content/nosotros.json';
import programas from '../../content/programas.json';
import sitio from '../../content/sitio.json';
import junta from '../../content/junta.json';
import conjuntos from '../../content/conjuntos.json';
import { almacen, CLAVES, registrar, descargar, type Usuario } from './almacen';

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

const ARCHIVOS: { id: string; nombre: string; descripcion: string; datos: Json }[] = [
  { id: 'asociacion', nombre: 'Datos de la asociación', descripcion: 'Nombre, dirección, horario, WhatsApp, redes, cifras y barra de avisos.', datos: asociacion as Json },
  { id: 'nosotros', nombre: 'Quiénes somos y gestión', descripcion: 'Textos, misión, visión, valores, principios, políticas, hitos y logros.', datos: nosotros as Json },
  { id: 'programas', nombre: 'Programas', descripcion: 'Los programas, sus actividades, responsables y cómo participar.', datos: programas as Json },
  { id: 'junta', nombre: 'Junta y equipo', descripcion: 'Personas, cargos y el interruptor «publicado» de cada una.', datos: junta as Json },
  { id: 'conjuntos', nombre: 'Conjuntos afiliados', descripcion: 'Nombres, direcciones, unidades y ubicación.', datos: conjuntos as Json },
  { id: 'sitio', nombre: 'Preguntas, afiliación y contacto', descripcion: 'Preguntas frecuentes, beneficios, pasos, cuota, temas de contacto y documentos.', datos: sitio as Json },
];

/** Nombres legibles para las claves del JSON. */
const ETIQUETAS: Record<string, string> = {
  nombreLegal: 'Nombre legal', nit: 'NIT', nombreCorto: 'Nombre corto', lema: 'Lema', direccion: 'Dirección',
  telefonoFijo: 'Teléfono fijo', whatsapp: 'WhatsApp', numero: 'Número (con 57)', visible: 'Cómo se muestra',
  provisional: 'Es provisional', mensajeInicial: 'Mensaje inicial', correo: 'Correo', horario: 'Horario',
  dias: 'Días', franjas: 'Franjas de atención', festivo: 'Semana con festivo', nota: 'Nota', redes: 'Redes sociales',
  red: 'Red', nombre: 'Nombre', usuario: 'Usuario', url: 'Enlace', cifras: 'Cifras', valor: 'Valor', texto: 'Texto',
  prefijo: 'Prefijo', aviso: 'Barra de avisos', activo: 'Activo', enlace: 'Enlace', parrafos: 'Párrafos',
  mision: 'Misión', vision: 'Visión', valores: 'Valores', principios: 'Principios', politicas: 'Políticas',
  aliados: 'Aliados', hitos: 'Hitos', anio: 'Año', gestionHistorica: 'Gestión histórica',
  gestionPermanente: 'Gestión permanente', logros: 'Logros', programas: 'Programas', slug: 'Dirección web (slug)',
  icono: 'Ícono', resumen: 'Resumen', deQueSeTrata: 'De qué se trata', actividades: 'Actividades', lineas: 'Líneas',
  dato: 'Dato destacado', responsables: 'Responsables', comoParticipar: 'Cómo participar', cta: 'Botón',
  enDesarrollo: 'En desarrollo', proximamente: 'Próximamente', ciclo: 'Ciclo', eleccion: 'Elección', junta: 'Junta directiva',
  cargo: 'Cargo', conjunto: 'Conjunto', publicado: 'Publicado (autorizó)', foto: 'Foto', equipo: 'Equipo administrativo',
  revisoria: 'Revisoría fiscal', resumenTexto: 'Resumen', conjuntos: 'Conjuntos', unidades: 'Unidades',
  anioAfiliacion: 'Año de afiliación', coordenadas: 'Coordenadas', preguntas: 'Preguntas frecuentes', pregunta: 'Pregunta',
  respuesta: 'Respuesta', acciones: 'Botones', href: 'Enlace', transparencia: 'Transparencia', documentos: 'Documentos',
  tipo: 'Tipo', descripcion: 'Descripción', visibilidad: 'Visibilidad', archivos: 'Archivos', afiliacion: 'Afiliación',
  beneficios: 'Beneficios', pasos: 'Pasos', mostrarCuota: 'Mostrar la cuota', cuota: 'Cuota', contacto: 'Contacto',
  temas: 'Temas', responde: 'Quién responde', tiempoRespuesta: 'Tiempo de respuesta', eventos: 'Eventos',
  politicaVersion: 'Versión de la política', diasSemana: 'Días (números)', diasSemanaConFestivo: 'Días con festivo (números)',
  bloques: 'Bloques horarios', sinFormato: 'Sin formato',
};
const etiqueta = (k: string) => ETIQUETAS[k] ?? k;
const normal = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

function contiene(v: Json, q: string): boolean {
  if (!q) return true;
  if (typeof v === 'string') return normal(v).includes(q);
  if (Array.isArray(v)) return v.some((x) => contiene(x, q));
  if (v && typeof v === 'object') return Object.values(v).some((x) => contiene(x, q));
  return false;
}

function Campo({ ruta, valor, onCambio, filtro }: { ruta: string[]; valor: Json; onCambio: (v: Json) => void; filtro: string }) {
  const clave = ruta.at(-1) ?? '';
  if (clave.startsWith('_')) return null;
  if (filtro && !contiene(valor, filtro)) return null;
  const id = `campo-${ruta.join('-')}`;

  if (typeof valor === 'boolean') {
    return (
      <label htmlFor={id} className="flex min-h-12 items-center justify-between gap-4 rounded-xl bg-superficie-2 px-4">
        <span className="font-display text-[0.95rem] font-semibold">{etiqueta(clave)}</span>
        <input id={id} type="checkbox" className="casilla" checked={valor} onChange={(e) => onCambio(e.target.checked)} />
      </label>
    );
  }
  if (typeof valor === 'number') {
    return (
      <div className="campo">
        <label htmlFor={id}>{etiqueta(clave)}</label>
        <input id={id} type="number" className="entrada" value={valor} onChange={(e) => onCambio(Number(e.target.value))} />
      </div>
    );
  }
  if (typeof valor === 'string' || valor === null) {
    const texto = valor ?? '';
    const largo = texto.length > 90;
    return (
      <div className="campo">
        <label htmlFor={id}>
          {/^\d+$/.test(clave) ? `${etiqueta(ruta.at(-2) ?? '')} ${Number(clave) + 1}` : etiqueta(clave)}
          {valor === null && <span className="ml-2 font-normal text-texto-2">(vacío, no se muestra)</span>}
        </label>
        {largo ? (
          <textarea id={id} className="entrada" rows={Math.min(8, Math.ceil(texto.length / 80) + 1)} value={texto} onChange={(e) => onCambio(e.target.value || null)} />
        ) : (
          <input id={id} className="entrada" value={texto} onChange={(e) => onCambio(e.target.value === '' && valor === null ? null : e.target.value)} />
        )}
      </div>
    );
  }
  if (Array.isArray(valor)) {
    const plantilla = valor[0];
    const nuevo = (): Json =>
      typeof plantilla === 'string' || plantilla === undefined
        ? ''
        : Array.isArray(plantilla)
          ? []
          : plantilla && typeof plantilla === 'object'
            ? Object.fromEntries(Object.entries(plantilla).map(([k, v]) => [k, typeof v === 'boolean' ? false : typeof v === 'number' ? 0 : typeof v === 'string' ? '' : null]))
            : '';
    return (
      <fieldset className="rounded-2xl border border-linea p-4">
        <legend className="font-display px-2 text-[1rem] font-bold">{etiqueta(clave)}</legend>
        <div className="grid gap-3">
          {valor.map((item, i) => (
            <div key={i} className="relative rounded-xl bg-fondo p-3 pr-14">
              <Campo ruta={[...ruta, String(i)]} valor={item} filtro={filtro} onCambio={(v) => onCambio(valor.map((x, j) => (j === i ? v : x)))} />
              <button
                type="button"
                className="absolute top-3 right-3 grid h-10 w-10 place-items-center rounded-full text-error hover:bg-[#fde8e6]"
                aria-label={`Quitar ${etiqueta(clave)} ${i + 1}`}
                onClick={() => onCambio(valor.filter((_, j) => j !== i))}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-secundario mt-3 !min-h-11 !text-[0.88rem]" onClick={() => onCambio([...valor, nuevo()])}>
          <Plus size={18} /> Agregar
        </button>
      </fieldset>
    );
  }
  // Objeto
  return (
    <div className={ruta.length > 1 ? 'grid gap-3' : 'grid gap-4'}>
      {ruta.length > 1 && !/^\d+$/.test(clave) && <p className="font-display text-[1rem] font-bold">{etiqueta(clave)}</p>}
      {Object.entries(valor).map(([k, v]) => (
        <Campo key={k} ruta={[...ruta, k]} valor={v} filtro={filtro} onCambio={(nv) => onCambio({ ...valor, [k]: nv })} />
      ))}
    </div>
  );
}

export default function Contenido({ usuario }: { usuario: Usuario }) {
  const guardados = useMemo(() => almacen.leer<Record<string, Json>>(CLAVES.contenido, {}), []);
  const [actual, setActual] = useState(ARCHIVOS[0].id);
  const [datos, setDatos] = useState<Record<string, Json>>(() => Object.fromEntries(ARCHIVOS.map((a) => [a.id, guardados[a.id] ?? a.datos])));
  const [busqueda, setBusqueda] = useState('');
  const [aviso, setAviso] = useState('');
  const archivo = ARCHIVOS.find((a) => a.id === actual)!;
  const q = normal(busqueda.trim());

  const guardar = () => {
    almacen.escribir(CLAVES.contenido, { ...almacen.leer(CLAVES.contenido, {}), [actual]: datos[actual] });
    registrar(usuario, `Editó el contenido: ${archivo.nombre}`);
    setAviso('Cambios guardados en este navegador.');
    setTimeout(() => setAviso(''), 3000);
  };
  const restaurar = () => {
    setDatos({ ...datos, [actual]: archivo.datos });
    const g = almacen.leer<Record<string, Json>>(CLAVES.contenido, {});
    delete g[actual];
    almacen.escribir(CLAVES.contenido, g);
    registrar(usuario, `Restauró el contenido original: ${archivo.nombre}`);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[17rem_minmax(0,1fr)]">
      <nav aria-label="Archivos de contenido" className="grid content-start gap-2">
        {ARCHIVOS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setActual(a.id)}
            aria-current={a.id === actual ? 'true' : undefined}
            className="rounded-2xl p-4 text-left transition-colors hover:bg-superficie-2 aria-[current=true]:bg-[var(--verde-salitre)] aria-[current=true]:text-tinta"
          >
            <span className="font-display block font-bold">{a.nombre}</span>
            <span className="mt-1 block text-[0.85rem] opacity-80">{a.descripcion}</span>
          </button>
        ))}
      </nav>

      <section className="tarjeta p-5 md:p-7" aria-labelledby="contenido-titulo">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="contenido-titulo" className="text-[1.5rem]">{archivo.nombre}</h2>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-secundario !min-h-11 !text-[0.88rem]" onClick={restaurar}>
              <RotateCcw size={18} /> Original
            </button>
            <button
              type="button"
              className="btn btn-secundario !min-h-11 !text-[0.88rem]"
              onClick={() => descargar(`${actual}.json`, JSON.stringify(datos[actual], null, 2), 'application/json')}
            >
              <Download size={18} /> Descargar JSON
            </button>
            <button type="button" className="btn btn-primario !min-h-11 !text-[0.88rem]" onClick={guardar}>
              <Save size={18} /> Guardar
            </button>
          </div>
        </div>
        {aviso && (
          <p role="status" className="mt-4 flex items-center gap-2 rounded-xl bg-[#e6f2e7] px-4 py-3 text-[0.92rem] font-medium text-exito">
            <Check size={18} /> {aviso}
          </p>
        )}
        <div className="relative mt-5">
          <label htmlFor="buscar-texto" className="sr-only">Buscar una palabra en este contenido</label>
          <Search size={20} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-texto-2" />
          <input
            id="buscar-texto"
            className="entrada !pl-12"
            placeholder="Busca una palabra para encontrar dónde aparece"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div className="mt-6">
          {q && !contiene(datos[actual], q) ? (
            <p className="text-texto-2">«{busqueda}» no aparece en {archivo.nombre}. Prueba en otro archivo.</p>
          ) : (
            <Campo ruta={[actual]} valor={datos[actual]} filtro={q} onCambio={(v) => setDatos({ ...datos, [actual]: v })} />
          )}
        </div>
      </section>
    </div>
  );
}
