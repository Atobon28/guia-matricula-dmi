import { useEffect, useMemo, useState } from 'react';
import { preguntas } from '../data/preguntas';
import type { Perfil } from '../data/fechas';

const normal = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function Preguntas({ perfil }: { perfil: Perfil | 'todos' }) {
  const [busca, setBusca] = useState('');
  const [abierta, setAbierta] = useState<string | null>(null);
  const [copiado, setCopiado] = useState<string | null>(null);

  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (preguntas.some((p) => p.id === id)) {
      setAbierta(id);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200);
    }
  }, []);

  const lista = useMemo(() => {
    const q = normal(busca.trim());
    return preguntas.filter(
      (p) =>
        (perfil === 'todos' || p.para.includes(perfil)) &&
        (!q || normal(p.pregunta + ' ' + p.respuesta.join(' ')).includes(q))
    );
  }, [busca, perfil]);

  const copiar = async (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt('Copia este enlace', url);
    }
    setCopiado(id);
    setTimeout(() => setCopiado(null), 1800);
  };

  return (
    <section className="preguntas" id="preguntas">
      <div className="seccion-cabeza">
        <span className="mono">03 / preguntas</span>
        <h2>Lo que más nos preguntan.</h2>
      </div>
      <label className="buscador">
        <span className="mono">buscar</span>
        <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="matrícula, inducción, cancelar…" />
      </label>

      <ul className="lista-preguntas">
        {lista.map((p, i) => {
          const open = abierta === p.id;
          return (
            <li key={p.id} id={p.id} className={open ? 'open' : ''}>
              <button className="pregunta" aria-expanded={open} onClick={() => setAbierta(open ? null : p.id)}>
                <span className="mono num">{String(i + 1).padStart(2, '0')}</span>
                <span className="txt">{p.pregunta}</span>
                {p.porConfirmar && <span className="chip-pendiente mono">por confirmar</span>}
                <span className="mas" aria-hidden>{open ? '–' : '+'}</span>
              </button>
              {open && (
                <div className="respuesta">
                  {p.respuesta.map((r) => <p key={r}>{r}</p>)}
                  <div className="respuesta-pie mono">
                    {p.fuente && <span>Fuente: {p.fuente}</span>}
                    <button onClick={() => copiar(p.id)}>{copiado === p.id ? 'enlace copiado' : 'copiar enlace'}</button>
                  </div>
                </div>
              )}
            </li>
          );
        })}
        {!lista.length && <li className="sin-resultados">No encontramos esa pregunta. Prueba con otra palabra.</li>}
      </ul>
    </section>
  );
}
