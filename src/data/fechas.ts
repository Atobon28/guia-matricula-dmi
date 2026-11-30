export type Perfil = 'nuevo' | 'antiguo' | 'readmitido';
export type Periodo = '2027-1' | '2027-2';

export type Evento = {
  id: string;
  periodo: Periodo;
  inicio: string;
  fin?: string;
  titulo: string;
  corto: string;
  para: Perfil[];
  tipo: 'matricula' | 'induccion' | 'clases' | 'ajustes' | 'extemporanea';
};

const todos: Perfil[] = ['nuevo', 'antiguo', 'readmitido'];

export const eventos: Evento[] = [
  { id: 'nuevos-1', periodo: '2027-1', inicio: '2027-01-05', fin: '2027-02-05', titulo: 'Matrícula de primer semestre', corto: 'Matrícula primer semestre', para: ['nuevo'], tipo: 'matricula' },
  { id: 'antiguos-1', periodo: '2027-1', inicio: '2027-01-20', fin: '2027-01-21', titulo: 'Matrícula de estudiantes antiguos', corto: 'Matrícula antiguos', para: ['antiguo'], tipo: 'matricula' },
  { id: 'induccion-1', periodo: '2027-1', inicio: '2027-01-26', fin: '2027-01-29', titulo: 'Inducción de primer semestre', corto: 'Inducción', para: ['nuevo'], tipo: 'induccion' },
  { id: 'clases-1', periodo: '2027-1', inicio: '2027-02-01', titulo: 'Inicio de clases de estudiantes antiguos', corto: 'Inicio de clases', para: ['antiguo'], tipo: 'clases' },
  { id: 'ajustes-1', periodo: '2027-1', inicio: '2027-02-01', fin: '2027-02-12', titulo: 'Adiciones y cancelaciones', corto: 'Adiciones y cancelaciones', para: todos, tipo: 'ajustes' },
  { id: 'extemp-1', periodo: '2027-1', inicio: '2027-02-13', fin: '2027-05-07', titulo: 'Cancelación extemporánea', corto: 'Cancelación extemporánea', para: todos, tipo: 'extemporanea' },

  { id: 'nuevos-2', periodo: '2027-2', inicio: '2027-07-06', fin: '2027-07-30', titulo: 'Matrícula de primer semestre', corto: 'Matrícula primer semestre', para: ['nuevo'], tipo: 'matricula' },
  { id: 'antiguos-2', periodo: '2027-2', inicio: '2027-07-14', fin: '2027-07-15', titulo: 'Matrícula de estudiantes antiguos y readmitidos', corto: 'Matrícula antiguos y readmitidos', para: ['antiguo', 'readmitido'], tipo: 'matricula' },
  { id: 'induccion-2', periodo: '2027-2', inicio: '2027-07-21', fin: '2027-07-23', titulo: 'Inducción de primer semestre', corto: 'Inducción', para: ['nuevo'], tipo: 'induccion' },
  { id: 'clases-2', periodo: '2027-2', inicio: '2027-07-26', titulo: 'Inicio de clases de estudiantes antiguos', corto: 'Inicio de clases', para: ['antiguo'], tipo: 'clases' },
  { id: 'ajustes-2', periodo: '2027-2', inicio: '2027-07-26', fin: '2027-08-06', titulo: 'Adiciones y cancelaciones', corto: 'Adiciones y cancelaciones', para: todos, tipo: 'ajustes' },
  { id: 'extemp-2', periodo: '2027-2', inicio: '2027-08-07', fin: '2027-10-22', titulo: 'Cancelación extemporánea', corto: 'Cancelación extemporánea', para: todos, tipo: 'extemporanea' },
];

export const meses: Record<Periodo, { anio: number; mes: number }[]> = {
  '2027-1': [{ anio: 2027, mes: 0 }, { anio: 2027, mes: 1 }],
  '2027-2': [{ anio: 2027, mes: 6 }, { anio: 2027, mes: 7 }],
};

export const fuentes = {
  '2027-1': 'Resolución de Rectoría 1750 de 2026',
  '2027-2': 'Resolución de Rectoría 1751 de 2026',
};

export const actualizado = '30 de noviembre de 2026';

// Cambiar cuando Johanna confirme
export const pendientes = {
  enlaceGuia: '',
  canal: '',
};

const nombresMes = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const cortosMes = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export const aFecha = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const nombreMes = (m: number) => nombresMes[m];

export function rango(e: Evento, largo = false) {
  const a = aFecha(e.inicio);
  const lista = largo ? nombresMes : cortosMes;
  if (!e.fin) return largo ? `${a.getDate()} de ${lista[a.getMonth()]}` : `${a.getDate()} ${lista[a.getMonth()]}`;
  const b = aFecha(e.fin);
  const unoMas = b.getDate() - a.getDate() === 1 && a.getMonth() === b.getMonth();
  if (a.getMonth() === b.getMonth()) {
    const sep = unoMas ? ' y ' : ' – ';
    return largo ? `${a.getDate()}${unoMas ? ' y ' : ' al '}${b.getDate()} de ${lista[b.getMonth()]}` : `${a.getDate()}${sep}${b.getDate()} ${lista[b.getMonth()]}`;
  }
  return largo
    ? `${a.getDate()} de ${lista[a.getMonth()]} al ${b.getDate()} de ${lista[b.getMonth()]}`
    : `${a.getDate()} ${lista[a.getMonth()]} – ${b.getDate()} ${lista[b.getMonth()]}`;
}

export function cubre(e: Evento, d: Date) {
  const a = aFecha(e.inicio).getTime();
  const b = aFecha(e.fin ?? e.inicio).getTime();
  const t = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return t >= a && t <= b;
}
