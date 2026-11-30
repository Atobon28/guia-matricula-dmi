import type { Perfil } from './fechas';

export type Pregunta = {
  id: string;
  pregunta: string;
  respuesta: string[];
  para: Perfil[];
  fuente?: string;
  porConfirmar?: boolean;
};

const todos: Perfil[] = ['nuevo', 'antiguo', 'readmitido'];

export const preguntas: Pregunta[] = [
  {
    id: 'matricula-primer-semestre',
    pregunta: 'Entro a primer semestre, ¿cuándo me matriculo?',
    respuesta: ['En 2027-1, del 5 de enero al 5 de febrero.', 'En 2027-2, del 6 al 30 de julio.'],
    para: ['nuevo'],
    fuente: 'Res. 1750 y 1751 de 2026',
  },
  {
    id: 'induccion',
    pregunta: '¿Cuándo es la inducción?',
    respuesta: ['En 2027-1, del 26 al 29 de enero.', 'En 2027-2, del 21 al 23 de julio.', 'Es para quienes entran a primer semestre.'],
    para: ['nuevo'],
    fuente: 'Res. 1750 y 1751 de 2026',
  },
  {
    id: 'clases-primer-semestre',
    pregunta: 'Soy de primer semestre, ¿cuándo empiezo clases?',
    respuesta: ['Las resoluciones del calendario solo dicen cuándo empiezan clases los estudiantes antiguos. Estamos confirmando la fecha de primer semestre y la ponemos acá apenas la tengamos.'],
    para: ['nuevo'],
    porConfirmar: true,
  },
  {
    id: 'matricula-antiguos',
    pregunta: 'Ya estudio en Icesi, ¿cuándo me matriculo?',
    respuesta: ['En 2027-1, el 20 y 21 de enero.', 'En 2027-2, el 14 y 15 de julio.'],
    para: ['antiguo'],
    fuente: 'Res. 1750 y 1751 de 2026',
  },
  {
    id: 'clases-antiguos',
    pregunta: '¿Cuándo empiezan clases?',
    respuesta: ['Para estudiantes antiguos: el 1 de febrero en 2027-1 y el 26 de julio en 2027-2.'],
    para: ['antiguo'],
    fuente: 'Res. 1750 y 1751 de 2026',
  },
  {
    id: 'readmitidos',
    pregunta: 'Me readmitieron, ¿cuándo me toca matricular?',
    respuesta: ['En 2027-2 te matriculas con los antiguos, el 14 y 15 de julio.', 'Para 2027-1 la resolución no separa a los readmitidos. Lo estamos confirmando con la Dirección del Programa.'],
    para: ['readmitido'],
    fuente: 'Res. 1751 de 2026',
  },
  {
    id: 'adiciones-cancelaciones',
    pregunta: '¿Hasta cuándo puedo adicionar o cancelar materias?',
    respuesta: ['En 2027-1, del 1 al 12 de febrero.', 'En 2027-2, del 26 de julio al 6 de agosto.'],
    para: todos,
    fuente: 'Res. 1750 y 1751 de 2026',
  },
  {
    id: 'cancelacion-extemporanea',
    pregunta: '¿Y si necesito cancelar después de esas fechas?',
    respuesta: ['Eso es cancelación extemporánea.', 'En 2027-1 va del 13 de febrero al 7 de mayo.', 'En 2027-2, del 7 de agosto al 22 de octubre.'],
    para: todos,
    fuente: 'Res. 1750 y 1751 de 2026',
  },
  {
    id: 'pago',
    pregunta: '¿Hasta cuándo pago sin recargo?',
    respuesta: ['Esa fecha no está en las resoluciones del calendario académico 2027. La estamos confirmando.'],
    para: todos,
    porConfirmar: true,
  },
  {
    id: 'quien-decide',
    pregunta: '¿Quién pone estas fechas? ¿El programa las puede mover?',
    respuesta: ['Las pone Rectoría para toda la Universidad, en las Resoluciones 1750 y 1751 de 2026.', 'El programa no puede modificarlas.'],
    para: todos,
    fuente: 'Res. 1750 y 1751 de 2026',
  },
  {
    id: 'mi-caso',
    pregunta: 'Mi caso no aparece acá, ¿a quién le escribo?',
    respuesta: ['Estamos definiendo con la Dirección del Programa cuál es el canal para casos especiales. Mientras tanto, revisa primero si tu pregunta está en esta guía.'],
    para: todos,
    porConfirmar: true,
  },
];
