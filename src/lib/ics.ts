import { aFecha, type Evento } from '../data/fechas';

const f = (d: Date) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;

export function descargarIcs(lista: Evento[], nombre = 'matricula-dmi') {
  const ahora = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const bloques = lista.map((e) => {
    const fin = aFecha(e.fin ?? e.inicio);
    fin.setDate(fin.getDate() + 1);
    return [
      'BEGIN:VEVENT',
      `UID:${e.id}@guia-matricula-dmi`,
      `DTSTAMP:${ahora}`,
      `DTSTART;VALUE=DATE:${f(aFecha(e.inicio))}`,
      `DTEND;VALUE=DATE:${f(fin)}`,
      `SUMMARY:${e.titulo} (${e.periodo})`,
      'DESCRIPTION:Calendario académico Icesi. Guía de matrícula DMI.',
      'END:VEVENT',
    ].join('\r\n');
  });
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DMI//Guia matricula//ES', 'CALSCALE:GREGORIAN', ...bloques, 'END:VCALENDAR'].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${nombre}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
