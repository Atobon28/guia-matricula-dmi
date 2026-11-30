import { useEffect, useMemo, useState } from 'react';
import Calendario from './components/Calendario';
import Preguntas from './components/Preguntas';
import { actualizado, aFecha, eventos, pendientes, rango, type Perfil } from './data/fechas';
import { descargarIcs } from './lib/ics';

type Opcion = Perfil | 'todos';

const perfiles: { id: Opcion; label: string }[] = [
  { id: 'nuevo', label: 'Entro a primer semestre' },
  { id: 'antiguo', label: 'Ya estudio en Icesi' },
  { id: 'readmitido', label: 'Me readmitieron' },
  { id: 'todos', label: 'Ver todo' },
];

const etiquetaPerfil: Record<Perfil, string> = { nuevo: 'primer semestre', antiguo: 'antiguos', readmitido: 'readmitidos' };

function leerPerfil(): Opcion {
  try {
    const p = localStorage.getItem('perfil-dmi');
    if (p && perfiles.some((x) => x.id === p)) return p as Opcion;
  } catch {}
  return 'todos';
}

export default function App() {
  const [perfil, setPerfil] = useState<Opcion>(leerPerfil);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });
  const hoy = useMemo(() => new Date(), []);

  useEffect(() => {
    try { localStorage.setItem('perfil-dmi', perfil); } catch {}
  }, [perfil]);

  const mios = useMemo(
    () => eventos.filter((e) => perfil === 'todos' || e.para.includes(perfil)).sort((a, b) => a.inicio.localeCompare(b.inicio)),
    [perfil]
  );

  const proximo = mios.find((e) => aFecha(e.fin ?? e.inicio) >= new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()));
  const faltan = proximo ? Math.ceil((aFecha(proximo.inicio).getTime() - hoy.getTime()) / 86400000) : 0;
  const enCurso = proximo && faltan <= 0;

  return (
    <>
      <header className="barra">
        <img src={`${import.meta.env.BASE_URL}logo-icesi-blanco.svg`} alt="Universidad Icesi" className="barra-logo" />
        <nav className="mono">
          <a href="#calendario">calendario</a>
          <a href="#linea">todo en orden</a>
          <a href="#preguntas">preguntas</a>
        </nav>
      </header>

      <section
        className="hero"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setCursor({ x: e.clientX - r.left, y: e.clientY - r.top, visible: true });
        }}
        onMouseLeave={() => setCursor((c) => ({ ...c, visible: false }))}
      >
        <p className="mono hero-meta">guía de matrícula 2027 · diseño de medios interactivos</p>
        <h1>
          ¿Cuándo me <span className="seleccion">matriculo?<i /><i /><i /><i /><b className="mono">pregunta frecuente</b></span>
        </h1>
        <p className="hero-bajada">Elige tu caso y te mostramos solo lo que te toca.</p>
        <div className="perfiles" role="radiogroup" aria-label="Tu caso">
          {perfiles.map((p) => (
            <button key={p.id} role="radio" aria-checked={perfil === p.id} className={perfil === p.id ? 'on' : ''} onClick={() => setPerfil(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        <div className="cursor mono" style={{ transform: `translate(${cursor.x + 14}px, ${cursor.y + 18}px)`, opacity: cursor.visible ? 1 : 0 }} aria-hidden>
          tú
        </div>
      </section>

      <div className="cinta" aria-hidden>
        <div className="cinta-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {mios.map((e) => (
                <span key={e.id + k} className="cinta-item">{rango(e)} <em>{e.corto}</em></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="proximo">
        <span className="mono">lo próximo{perfil !== 'todos' ? ` · ${etiquetaPerfil[perfil]}` : ''}</span>
        {proximo ? (
          <div className="proximo-cuerpo">
            <div className="contador">
              {enCurso ? <span className="ya">hoy</span> : <><strong>{faltan}</strong><span>{faltan === 1 ? 'día' : 'días'}</span></>}
            </div>
            <div>
              <h3>{proximo.titulo}</h3>
              <p>{enCurso ? `Va hasta el ${rango({ ...proximo, inicio: proximo.fin ?? proximo.inicio, fin: undefined }, true)}` : `Empieza el ${rango({ ...proximo, fin: undefined }, true)}`} · {proximo.periodo}</p>
              <button className="boton" onClick={() => descargarIcs([proximo], proximo.id)}>Agregar a mi calendario</button>
            </div>
          </div>
        ) : (
          <p>Ya pasaron todas las fechas de 2027 para tu caso.</p>
        )}
      </section>

      <Calendario perfil={perfil} hoy={hoy} />

      <section className="linea" id="linea">
        <div className="seccion-cabeza">
          <span className="mono">02 / todo en orden</span>
          <h2>Tu año, fecha por fecha.</h2>
          <button className="boton claro" onClick={() => descargarIcs(mios, 'matricula-dmi-2027')}>Descargar todas (.ics)</button>
        </div>
        {(['2027-1', '2027-2'] as const).map((per) => (
          <div className="linea-periodo" key={per}>
            <div className="linea-per mono">{per}</div>
            <ol>
              {mios.filter((e) => e.periodo === per).map((e) => (
                <li key={e.id}>
                  <span className="l-fecha">{rango(e)}</span>
                  <span className="l-titulo">{e.titulo}</span>
                  <span className="l-para mono">{e.para.length === 3 ? 'todos' : e.para.map((p) => etiquetaPerfil[p]).join(' · ')}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
        {perfil === 'nuevo' && <p className="mono nota-linea">Todavía no tenemos la fecha de inicio de clases de primer semestre.</p>}
        {perfil === 'readmitido' && <p className="mono nota-linea">Para 2027-1 la resolución no separa a los readmitidos. Lo estamos confirmando.</p>}
      </section>

      <Preguntas perfil={perfil} />

      <section className="decide">
        <span className="mono">04 / antes de escribir</span>
        <h2>Las fechas las pone Rectoría para toda la Universidad. El programa no puede moverlas.</h2>
        <p>Salen de las Resoluciones de Rectoría 1750 (2027-1) y 1751 (2027-2) de 2026.</p>
        <div className="canal">
          <span className="mono">¿tu caso no aparece?</span>
          {pendientes.canal ? <p>{pendientes.canal}</p> : <p className="por-confirmar">Canal de consulta por confirmar con la Dirección del Programa.</p>}
        </div>
      </section>

      <footer className="pie">
        <img src={`${import.meta.env.BASE_URL}logo-icesi-blanco.svg`} alt="Universidad Icesi" />
        <div className="pie-txt">
          <span className="descriptor">Diseño de Medios Interactivos</span>
          <p className="mono">Hecho en la monitoría del programa · actualizado el {actualizado}</p>
        </div>
      </footer>
    </>
  );
}
