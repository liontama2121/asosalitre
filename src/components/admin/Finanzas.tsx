/**
 * Finanzas: cada movimiento de dinero (ingreso o gasto) por programa,
 * con presupuesto, saldos y exportación a Excel (CSV).
 * Solo Gerencia y Tesorería. NUNCA se publica en el sitio.
 */
import { useMemo, useState, type FormEvent } from 'react';
import { Plus, Download, Trash2, TrendingUp, TrendingDown, Wallet, Lock, X, Check, Paperclip } from 'lucide-react';
import programas from '../../content/programas.json';
import { almacen, CLAVES, registrar, descargar, pesos, type Usuario } from './almacen';

export type Movimiento = {
  id: string;
  fecha: string;
  tipo: 'ingreso' | 'gasto';
  programa: string;
  rubro: string;
  concepto: string;
  valor: number;
  medio: string;
  soporte: string;
  registradoPor: string;
  registradoEl: string;
};

/** Programas a los que se asigna dinero, más las cuentas generales. */
export const CUENTAS = [
  ...programas.programas.map((p) => ({ id: p.slug, nombre: p.nombre })),
  { id: 'general', nombre: 'Gastos generales de la asociación' },
  { id: 'cuotas', nombre: 'Cuotas de afiliación' },
];
const nombreCuenta = (id: string) => CUENTAS.find((c) => c.id === id)?.nombre ?? id;
const RUBROS = ['Cuotas de conjuntos', 'Donaciones', 'Convenios', 'Papelería', 'Comunicaciones', 'Eventos', 'Transporte', 'Honorarios', 'Servicios', 'Otros'];
const MEDIOS = ['Transferencia', 'Efectivo', 'Consignación', 'Otro'];

const hoy = () => new Date().toISOString().slice(0, 10);

export default function Finanzas({ usuario }: { usuario: Usuario }) {
  const [movs, setMovs] = useState<Movimiento[]>(() => almacen.leer(CLAVES.movimientos, []));
  const [presupuestos, setPresupuestos] = useState<Record<string, number>>(() => almacen.leer(CLAVES.presupuestos, {}));
  const [abierto, setAbierto] = useState(false);
  const [filtroCuenta, setFiltroCuenta] = useState('todas');
  const [filtroTipo, setFiltroTipo] = useState('todos');
  const [filtroMes, setFiltroMes] = useState('');
  const [porBorrar, setPorBorrar] = useState<string | null>(null);
  const [aviso, setAviso] = useState('');

  const guardarMovs = (lista: Movimiento[]) => {
    setMovs(lista);
    almacen.escribir(CLAVES.movimientos, lista);
  };

  const filtrados = useMemo(
    () =>
      movs
        .filter((m) => filtroCuenta === 'todas' || m.programa === filtroCuenta)
        .filter((m) => filtroTipo === 'todos' || m.tipo === filtroTipo)
        .filter((m) => !filtroMes || m.fecha.startsWith(filtroMes))
        .sort((a, b) => b.fecha.localeCompare(a.fecha)),
    [movs, filtroCuenta, filtroTipo, filtroMes],
  );

  const totales = useMemo(() => {
    const t: Record<string, { ingresos: number; gastos: number }> = {};
    for (const c of CUENTAS) t[c.id] = { ingresos: 0, gastos: 0 };
    for (const m of movs) {
      t[m.programa] ??= { ingresos: 0, gastos: 0 };
      if (m.tipo === 'ingreso') t[m.programa].ingresos += m.valor;
      else t[m.programa].gastos += m.valor;
    }
    return t;
  }, [movs]);
  const totalIngresos = movs.filter((m) => m.tipo === 'ingreso').reduce((a, m) => a + m.valor, 0);
  const totalGastos = movs.filter((m) => m.tipo === 'gasto').reduce((a, m) => a + m.valor, 0);

  const agregar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const archivo = f.get('soporte') as File | null;
    const m: Movimiento = {
      id: crypto.randomUUID(),
      fecha: String(f.get('fecha')),
      tipo: f.get('tipo') === 'ingreso' ? 'ingreso' : 'gasto',
      programa: String(f.get('programa')),
      rubro: String(f.get('rubro')),
      concepto: String(f.get('concepto')).trim(),
      valor: Math.round(Number(f.get('valor'))),
      medio: String(f.get('medio')),
      soporte: archivo && archivo.size ? archivo.name : '',
      registradoPor: `${usuario.nombre} (${usuario.rol})`,
      registradoEl: new Date().toISOString(),
    };
    guardarMovs([m, ...movs]);
    registrar(usuario, `Registró un ${m.tipo} de ${pesos(m.valor)} en ${nombreCuenta(m.programa)}: ${m.concepto}`);
    setAbierto(false);
    setAviso('Movimiento registrado.');
    setTimeout(() => setAviso(''), 3000);
  };

  const borrar = (id: string) => {
    const m = movs.find((x) => x.id === id);
    guardarMovs(movs.filter((x) => x.id !== id));
    if (m) registrar(usuario, `Eliminó un ${m.tipo} de ${pesos(m.valor)} en ${nombreCuenta(m.programa)}: ${m.concepto}`);
    setPorBorrar(null);
  };

  const cambiarPresupuesto = (id: string, valor: number) => {
    const p = { ...presupuestos, [id]: valor };
    setPresupuestos(p);
    almacen.escribir(CLAVES.presupuestos, p);
  };

  const exportar = () => {
    const filas = [
      ['Fecha', 'Tipo', 'Programa', 'Rubro', 'Concepto', 'Valor', 'Medio', 'Soporte', 'Registrado por', 'Registrado el'],
      ...filtrados.map((m) => [m.fecha, m.tipo, nombreCuenta(m.programa), m.rubro, m.concepto, String(m.valor), m.medio, m.soporte, m.registradoPor, m.registradoEl]),
    ];
    const csv = filas.map((f) => f.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\r\n');
    descargar(`movimientos-asosalitre-${hoy()}.csv`, '﻿' + csv, 'text/csv;charset=utf-8');
    registrar(usuario, `Exportó ${filtrados.length} movimientos a Excel`);
  };

  return (
    <div className="grid gap-6">
      <p className="flex items-start gap-2 rounded-xl bg-superficie-2 px-4 py-3 text-[0.92rem]">
        <Lock size={18} className="mt-0.5 shrink-0 text-accion" />
        Solo Gerencia y Tesorería ven este módulo. La información financiera nunca se publica en el sitio.
      </p>

      {/* Resumen */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="tarjeta p-5">
          <p className="flex items-center gap-2 text-[0.92rem] text-texto-2"><TrendingUp size={18} className="text-exito" /> Ingresos</p>
          <p className="font-display mt-1 text-[1.8rem] font-bold tabular-nums">{pesos(totalIngresos)}</p>
        </div>
        <div className="tarjeta p-5">
          <p className="flex items-center gap-2 text-[0.92rem] text-texto-2"><TrendingDown size={18} className="text-error" /> Gastos</p>
          <p className="font-display mt-1 text-[1.8rem] font-bold tabular-nums">{pesos(totalGastos)}</p>
        </div>
        <div className="tarjeta p-5">
          <p className="flex items-center gap-2 text-[0.92rem] text-texto-2"><Wallet size={18} className="text-accion" /> Saldo</p>
          <p className={`font-display mt-1 text-[1.8rem] font-bold tabular-nums ${totalIngresos - totalGastos < 0 ? 'text-error' : ''}`}>
            {pesos(totalIngresos - totalGastos)}
          </p>
        </div>
      </div>

      {/* Por programa */}
      <section className="tarjeta overflow-hidden" aria-labelledby="por-programa">
        <h2 id="por-programa" className="p-5 pb-0 text-[1.3rem]">Por programa</h2>
        <div className="overflow-x-auto p-5">
          <table className="w-full min-w-[44rem] text-left text-[0.95rem]">
            <thead className="text-[0.85rem] text-texto-2">
              <tr>
                <th className="py-2 pr-3 font-semibold">Programa o cuenta</th>
                <th className="py-2 pr-3 font-semibold">Presupuesto</th>
                <th className="py-2 pr-3 text-right font-semibold">Ingresos</th>
                <th className="py-2 pr-3 text-right font-semibold">Gastos</th>
                <th className="py-2 pr-3 text-right font-semibold">Saldo</th>
                <th className="py-2 font-semibold">Ejecución del presupuesto</th>
              </tr>
            </thead>
            <tbody>
              {CUENTAS.map((c) => {
                const t = totales[c.id];
                const pres = presupuestos[c.id] ?? 0;
                const ejec = pres > 0 ? Math.round((t.gastos / pres) * 100) : null;
                return (
                  <tr key={c.id} className="border-t border-linea">
                    <td className="py-3 pr-3 font-medium">{c.nombre}</td>
                    <td className="py-3 pr-3">
                      <label className="sr-only" htmlFor={`pres-${c.id}`}>Presupuesto de {c.nombre}</label>
                      <input
                        id={`pres-${c.id}`}
                        type="number"
                        min="0"
                        step="1000"
                        className="entrada !min-h-10 !w-36 !py-1 tabular-nums"
                        value={pres || ''}
                        placeholder="0"
                        onChange={(e) => cambiarPresupuesto(c.id, Number(e.target.value))}
                        onBlur={() => registrar(usuario, `Actualizó el presupuesto de ${c.nombre}: ${pesos(pres)}`)}
                      />
                    </td>
                    <td className="py-3 pr-3 text-right tabular-nums text-exito">{pesos(t.ingresos)}</td>
                    <td className="py-3 pr-3 text-right tabular-nums text-error">{pesos(t.gastos)}</td>
                    <td className="py-3 pr-3 text-right font-semibold tabular-nums">{pesos(t.ingresos - t.gastos)}</td>
                    <td className="py-3">
                      {ejec === null ? (
                        <span className="text-[0.85rem] text-texto-2">Sin presupuesto</span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <span className="h-2.5 w-28 overflow-hidden rounded-full bg-superficie-2" aria-hidden="true">
                            <span className="block h-full rounded-full" style={{ width: `${Math.min(ejec, 100)}%`, background: ejec > 100 ? 'var(--error)' : 'var(--verde-hoja)' }} />
                          </span>
                          <span className={`text-[0.88rem] tabular-nums ${ejec > 100 ? 'font-semibold text-error' : ''}`}>
                            {ejec}% {ejec > 100 && '· excedido'}
                          </span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Movimientos */}
      <section className="tarjeta p-5" aria-labelledby="movs-titulo">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="movs-titulo" className="text-[1.3rem]">Movimientos</h2>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-secundario !min-h-11 !text-[0.88rem]" onClick={exportar} disabled={!filtrados.length}>
              <Download size={18} /> Exportar a Excel
            </button>
            <button type="button" className="btn btn-primario !min-h-11 !text-[0.88rem]" onClick={() => setAbierto(true)} aria-expanded={abierto}>
              <Plus size={18} /> Registrar movimiento
            </button>
          </div>
        </div>
        {aviso && (
          <p role="status" className="mt-4 flex items-center gap-2 rounded-xl bg-[#e6f2e7] px-4 py-3 text-[0.92rem] font-medium text-exito">
            <Check size={18} /> {aviso}
          </p>
        )}

        {abierto && (
          <form onSubmit={agregar} className="mt-5 grid gap-4 rounded-2xl border-2 border-[var(--verde-medio)] p-5 md:grid-cols-2" aria-label="Nuevo movimiento">
            <fieldset className="campo md:col-span-2">
              <legend>Tipo</legend>
              <div className="flex gap-3">
                <label className="flex min-h-12 flex-1 items-center gap-3 rounded-xl bg-superficie-2 px-4">
                  <input type="radio" name="tipo" value="ingreso" className="casilla" /> <TrendingUp size={18} className="text-exito" /> Ingreso
                </label>
                <label className="flex min-h-12 flex-1 items-center gap-3 rounded-xl bg-superficie-2 px-4">
                  <input type="radio" name="tipo" value="gasto" className="casilla" defaultChecked /> <TrendingDown size={18} className="text-error" /> Gasto
                </label>
              </div>
            </fieldset>
            <div className="campo">
              <label htmlFor="m-fecha">Fecha</label>
              <input id="m-fecha" name="fecha" type="date" className="entrada" defaultValue={hoy()} required />
            </div>
            <div className="campo">
              <label htmlFor="m-valor">Valor en pesos</label>
              <input id="m-valor" name="valor" type="number" min="1" step="1" inputMode="numeric" className="entrada tabular-nums" required />
            </div>
            <div className="campo">
              <label htmlFor="m-programa">Programa o cuenta</label>
              <select id="m-programa" name="programa" className="entrada" required>
                {CUENTAS.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
            </div>
            <div className="campo">
              <label htmlFor="m-rubro">Rubro</label>
              <input id="m-rubro" name="rubro" className="entrada" list="rubros" required />
              <datalist id="rubros">{RUBROS.map((r) => <option key={r} value={r} />)}</datalist>
            </div>
            <div className="campo md:col-span-2">
              <label htmlFor="m-concepto">Concepto</label>
              <input id="m-concepto" name="concepto" className="entrada" required maxLength={200} placeholder="Ej.: impresión de volantes para la jornada" />
            </div>
            <div className="campo">
              <label htmlFor="m-medio">Medio de pago</label>
              <select id="m-medio" name="medio" className="entrada">{MEDIOS.map((m) => <option key={m}>{m}</option>)}</select>
            </div>
            <div className="campo">
              <label htmlFor="m-soporte">Soporte (factura o recibo)</label>
              <input id="m-soporte" name="soporte" type="file" accept="image/*,application/pdf" className="entrada !py-2" />
              <p className="ayuda">Imagen o PDF de máximo 10 MB. En la versión final se guarda en R2.</p>
            </div>
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <button type="submit" className="btn btn-primario"><Check size={18} /> Guardar movimiento</button>
              <button type="button" className="btn btn-secundario" onClick={() => setAbierto(false)}><X size={18} /> Cancelar</button>
            </div>
          </form>
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="campo">
            <label htmlFor="f-cuenta">Programa</label>
            <select id="f-cuenta" className="entrada" value={filtroCuenta} onChange={(e) => setFiltroCuenta(e.target.value)}>
              <option value="todas">Todos</option>
              {CUENTAS.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="f-tipo">Tipo</label>
            <select id="f-tipo" className="entrada" value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
              <option value="todos">Ingresos y gastos</option>
              <option value="ingreso">Solo ingresos</option>
              <option value="gasto">Solo gastos</option>
            </select>
          </div>
          <div className="campo">
            <label htmlFor="f-mes">Mes</label>
            <input id="f-mes" type="month" className="entrada" value={filtroMes} onChange={(e) => setFiltroMes(e.target.value)} />
          </div>
        </div>

        {filtrados.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-superficie-2 p-8 text-center">
            <Wallet size={36} className="mx-auto text-accion" />
            <p className="font-display mt-3 text-[1.15rem] font-semibold">
              {movs.length ? 'Ningún movimiento coincide con los filtros.' : 'Aún no hay movimientos registrados.'}
            </p>
            {!movs.length && <p className="mt-1 text-texto-2">Registra el primer ingreso o gasto con el botón «Registrar movimiento».</p>}
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[52rem] text-left text-[0.95rem]">
              <thead className="text-[0.85rem] text-texto-2">
                <tr>
                  <th className="py-2 pr-3 font-semibold">Fecha</th>
                  <th className="py-2 pr-3 font-semibold">Programa</th>
                  <th className="py-2 pr-3 font-semibold">Concepto</th>
                  <th className="py-2 pr-3 font-semibold">Rubro</th>
                  <th className="py-2 pr-3 text-right font-semibold">Valor</th>
                  <th className="py-2 pr-3 font-semibold">Registró</th>
                  <th className="py-2"><span className="sr-only">Acciones</span></th>
                </tr>
              </thead>
              <tbody>
                {filtrados.map((m) => (
                  <tr key={m.id} className="border-t border-linea align-top">
                    <td className="py-3 pr-3 whitespace-nowrap tabular-nums">{m.fecha}</td>
                    <td className="py-3 pr-3">{nombreCuenta(m.programa)}</td>
                    <td className="py-3 pr-3">
                      {m.concepto}
                      <span className="block text-[0.82rem] text-texto-2">
                        {m.medio}
                        {m.soporte && (
                          <span className="ml-2 inline-flex items-center gap-1"><Paperclip size={12} /> {m.soporte}</span>
                        )}
                      </span>
                    </td>
                    <td className="py-3 pr-3">{m.rubro}</td>
                    <td className={`py-3 pr-3 text-right font-semibold whitespace-nowrap tabular-nums ${m.tipo === 'ingreso' ? 'text-exito' : 'text-error'}`}>
                      <span className="inline-flex items-center gap-1">
                        {m.tipo === 'ingreso' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {m.tipo === 'ingreso' ? '+' : '−'}{pesos(m.valor)}
                      </span>
                      <span className="sr-only">{m.tipo}</span>
                    </td>
                    <td className="py-3 pr-3 text-[0.85rem] text-texto-2">{m.registradoPor}</td>
                    <td className="py-3">
                      {porBorrar === m.id ? (
                        <span className="flex gap-1">
                          <button type="button" className="rounded-full bg-error px-3 py-2 text-[0.82rem] font-semibold text-white" onClick={() => borrar(m.id)}>Eliminar</button>
                          <button type="button" className="rounded-full px-3 py-2 text-[0.82rem]" onClick={() => setPorBorrar(null)}>Cancelar</button>
                        </span>
                      ) : (
                        <button type="button" className="grid h-10 w-10 place-items-center rounded-full text-error hover:bg-[#fde8e6]" aria-label={`Eliminar movimiento: ${m.concepto}`} onClick={() => setPorBorrar(m.id)}>
                          <Trash2 size={18} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
