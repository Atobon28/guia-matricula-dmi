import { useMemo, useState } from 'react';
import { cubre, eventos, fuentes, meses, nombreMes, rango, type Perfil, type Periodo } from '../data/fechas';

const dias = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

type Props = { perfil: Perfil | 'todos'; hoy: Date };

export default function Calendario({ perfil, hoy }: Props) {
  const [periodo, setPeriodo] = useState<Periodo>('2027-1');
  const [elegido, setElegido] = useState<Date | null>(null);

  const visibles = useMemo(
    () => eventos.filter((e) => e.periodo === periodo && (perfil === 'todos' || e.para.includes(perfil))),
    [periodo, perfil]
  );

  const delDia = (d: Date) => visibles.filter((e) => cubre(e, d));
  const seleccion = elegido ? delDia(elegido) : [];
  const mismoDia = (a: Date, b: Date) => a.toDateString() === b.toDateString();

  return (
    <section className="calendario" id="calendario">
      <div className="seccion-cabeza">
        <span className="mono">01 / calendario</span>
        <h2>Toca un día y mira qué pasa.</h2>
        <div className="toggle" role="tablist">
          {(['2027-1', '2027-2'] as Periodo[]).map((p) => (
            <button key={p} role="tab" aria-selected={periodo === p} className={periodo === p ? 'on' : ''} onClick={() => { setPeriodo(p); setElegido(null); }}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="cal-cuerpo">
        <div className="cal-meses">
          {meses[periodo].map(({ anio, mes }) => {
            const primero = new Date(anio, mes, 1);
            const offset = (primero.getDay() + 6) % 7;
            const total = new Date(anio, mes + 1, 0).getDate();
            return (
              <div className="mes" key={`${anio}-${mes}`}>
                <div className="mes-nombre">{nombreMes(mes)} <span>{anio}</span></div>
                <div className="mes-grid">
                  {dias.map((d, i) => <div className="dia-sem mono" key={i}>{d}</div>)}
                  {Array.from({ length: offset }).map((_, i) => <div key={`v${i}`} />)}
                  {Array.from({ length: total }).map((_, i) => {
                    const fecha = new Date(anio, mes, i + 1);
                    const ev = delDia(fecha);
                    const tipos = Array.from(new Set(ev.map((e) => e.tipo)));
                    return (
                      <button
                        key={i}
                        className={[
                          'dia',
                          ...tipos.map((t) => `t-${t}`),
                          ev.length ? 'con' : '',
                          elegido && mismoDia(elegido, fecha) ? 'sel' : '',
                          mismoDia(hoy, fecha) ? 'hoy' : '',
                        ].join(' ')}
                        onClick={() => setElegido(fecha)}
                        aria-label={`${i + 1} de ${nombreMes(mes)}${ev.length ? ': ' + ev.map((e) => e.titulo).join(', ') : ''}`}
                      >
                        <span>{i + 1}</span>
                        {ev.length > 1 && <i className="mono">+{ev.length - 1}</i>}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <aside className="cal-panel">
          {elegido ? (
            <>
              <div className="mono panel-fecha">{elegido.getDate()} de {nombreMes(elegido.getMonth())}</div>
              {seleccion.length ? (
                <ul>
                  {seleccion.map((e) => (
                    <li key={e.id} className={`t-${e.tipo}`}>
                      <strong>{e.titulo}</strong>
                      <span>{rango(e, true)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="vacio">Nada de matrícula este día{perfil !== 'todos' ? ' para tu caso' : ''}.</p>
              )}
            </>
          ) : (
            <p className="vacio">Elige un día del calendario.</p>
          )}
          <div className="leyenda">
            <span className="t-matricula">Matrícula</span>
            <span className="t-induccion">Inducción</span>
            <span className="t-clases">Clases</span>
            <span className="t-ajustes">Adiciones y cancelaciones</span>
            <span className="t-extemporanea">Cancelación extemporánea</span>
          </div>
          <p className="mono nota">
            {periodo === '2027-1' ? 'La cancelación extemporánea sigue hasta el 7 de mayo.' : 'La cancelación extemporánea sigue hasta el 22 de octubre.'}
            <br />Fuente: {fuentes[periodo]}.
          </p>
        </aside>
      </div>
    </section>
  );
}
