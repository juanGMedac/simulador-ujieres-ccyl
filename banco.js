// banco.js — Banco de preguntas del simulador (esqueleto inicial)
// Formato: sección 3 del prompt del simulador.
// Los títulos de TEMAS son un RESUMEN provisional: sustituirlos por el título literal del Anexo I.
// Los pesos son provisionales (todos 1): ajustarlos en la fase 0 según la extensión de cada tema.

const CONFIG = {
  id: "ujieres_ccyl_2026",       // prefijo para lo que se guarda en el navegador
  titulo: "Ujieres · Cortes de Castilla y León",
  convocatoria: "BOCCL n.º 43 · 8/10/2026",
  nTemario: 100, reservaTemario: 10, minTemario: 120,   // segundo ejercicio
  nPsico: 50, minPsico: 60,                             // primer ejercicio (el nº no lo fijan las bases: ajustable)
  penalizacion: 1/3, notaMax: 100, notaMin: 50,
  pie: ""                        // vacío = texto por defecto
};

const TEMAS = {
  // Bloque I. Derecho constitucional
  1:  { nombre: "Tema 1 · Constitución de 1978: caracteres, valores superiores y principios, reforma constitucional", normas: "CE (Título Preliminar y X)", peso: 1 },
  2:  { nombre: "Tema 2 · Derechos fundamentales y su protección. Tribunal Constitucional y Defensor del Pueblo", normas: "CE (Títulos I y IX); LO 2/1979; LO 3/1981", peso: 1 },
  3:  { nombre: "Tema 3 · Corona, Cortes Generales, Gobierno y Poder Judicial", normas: "CE (Títulos II a VI)", peso: 1 },
  // Bloque II. Derecho administrativo
  4:  { nombre: "Tema 4 · Fuentes del Derecho público. La ley y sus clases. El reglamento. Otras fuentes", normas: "CE arts. 81-97; CC art. 1; Ley 39/2015 arts. 128-133", peso: 1 },
  5:  { nombre: "Tema 5 · Ley 39/2015: principios, ámbito, interesados, capacidad de obrar, derechos", normas: "Ley 39/2015 (Títulos Preliminar y I)", peso: 1 },
  6:  { nombre: "Tema 6 · Procedimiento administrativo: garantías, iniciación, ordenación, instrucción y terminación", normas: "Ley 39/2015 (Título IV)", peso: 1 },
  7:  { nombre: "Tema 7 · Revisión de oficio, recursos administrativos, idea del contencioso-administrativo", normas: "Ley 39/2015 (Título V); Ley 29/1998", peso: 1 },
  8:  { nombre: "Tema 8 · Protección de datos: principios, derechos, responsabilidad activa, responsable, encargado y delegado", normas: "LO 3/2018; RGPD", peso: 1 },
  // Bloque III. Castilla y León y sus Cortes
  9:  { nombre: "Tema 9 · Estatuto de Autonomía: caracteres, instituciones básicas y propias", normas: "LO 14/2007", peso: 1 },
  10: { nombre: "Tema 10 · La Junta de Castilla y León, su Presidente y los consejeros", normas: "Estatuto (Título II); Ley 3/2001", peso: 1 },
  11: { nombre: "Tema 11 · Las Cortes: elección, composición, funciones. Procuradores. Grupos parlamentarios", normas: "Estatuto; Ley 3/1987; Reglamento Cortes", peso: 1 },
  12: { nombre: "Tema 12 · El Reglamento de las Cortes: estructura, aprobación y reforma", normas: "Reglamento Cortes", peso: 1 },
  13: { nombre: "Tema 13 · Pleno, comisiones y Diputación Permanente", normas: "Reglamento Cortes", peso: 1 },
  14: { nombre: "Tema 14 · Presidente, Mesa y Junta de Portavoces", normas: "Reglamento Cortes", peso: 1 },
  15: { nombre: "Tema 15 · Legislatura, sesión constitutiva, disolución, sesiones, orden del día, debates y votaciones", normas: "Reglamento Cortes; Estatuto", peso: 1 },
  16: { nombre: "Tema 16 · Investidura, moción de censura y cuestión de confianza", normas: "Estatuto; Reglamento Cortes", peso: 1 },
  17: { nombre: "Tema 17 · Función de control: preguntas, interpelaciones, PNL, mociones, comparecencias, documentación", normas: "Reglamento Cortes", peso: 1 },
  18: { nombre: "Tema 18 · Organización administrativa de las Cortes: cuerpos, escalas, Secretaría General, servicios", normas: "Normas de organización de la Secretaría General", peso: 1 },
  19: { nombre: "Tema 19 · Estatuto de Personal de las Cortes: clases, derechos y deberes, retribuciones, Junta de Personal", normas: "Estatuto de Personal de las Cortes", peso: 1 },
  // Bloque IV. Protocolo y riesgos laborales
  20: { nombre: "Tema 20 · Precedencias en actos oficiales, ordenación de las CCAA, uso de la bandera de España", normas: "RD 2099/1983; Ley 39/1981", peso: 1 },
  21: { nombre: "Tema 21 · Símbolos de Castilla y León. Uso protocolario. Tratamientos de los cargos del Parlamento", normas: "Estatuto art. 6; Decreto 104/1983", peso: 1 },
  22: { nombre: "Tema 22 · Riesgos laborales del puesto de ujier", normas: "Ley 31/1995; RD 487/1997; RD 488/1997", peso: 1 }
};

// Se rellenan en los siguientes pasos (por bloques de temas).
const TEST = [];
const PSICO = [];
const FICHAS = [];
