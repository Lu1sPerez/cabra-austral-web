import { NEGOCIO } from "./negocio";
import { TEXTOS } from "@/i18n/textos";
import type { Idioma } from "@/i18n/idiomas";

// Horarios de atención. Todo sale de FILAS: la web, el "Abierto ahora / Cerrado" y los datos para Google.
// Minutos desde la medianoche: h(8) = 8:00, h(9, 30) = 9:30.
type Turno = [abre: number, cierra: number];
const h = (horas: number, minutos = 0) => horas * 60 + minutos;

const SEMANA: Turno[] = [
  [h(8), h(12)],
  [h(17), h(22)],
];
const FINDE: Turno[] = [
  [h(9, 30), h(12)],
  [h(17), h(22)],
];
const CERRADO: Turno[] = [];

// Cada fila es un renglón de la tabla de horarios, en este orden.
// "dias": 0 = domingo, 1 = lunes … 6 = sábado. Cada día tiene que estar en una sola fila.
// "texto": qué nombre de src/i18n/textos.ts (horarios) se muestra.
const FILAS: { texto: "semana" | "miercoles" | "finde"; dias: number[]; turnos: Turno[] }[] = [
  { texto: "semana", dias: [1, 2, 4, 5], turnos: SEMANA },
  { texto: "miercoles", dias: [3], turnos: CERRADO },
  { texto: "finde", dias: [6, 0], turnos: FINDE },
];

const hora = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;

/** Turnos de un día (0 = domingo … 6 = sábado). Sin turnos = cerrado todo el día. */
export function turnosDelDia(dia: number): Turno[] {
  return FILAS.find((f) => f.dias.includes(dia))?.turnos ?? CERRADO;
}

const rango = (turnos: Turno[]) => turnos.map(([a, c]) => `${hora(a)} – ${hora(c)}`).join(" · ");

/** Horarios para mostrar en la web: un renglón por fila de FILAS */
export function horariosTexto(idioma: Idioma = "es") {
  const t = TEXTOS[idioma].horarios;
  return FILAS.map((f) => ({
    dias: t[f.texto],
    horas: f.turnos.length > 0 ? rango(f.turnos) : t.cerrado,
    cerrado: f.turnos.length === 0,
  }));
}

// Para los datos estructurados de Google (schema.org). Los días que no figuran, Google los toma como cerrados.
const DIAS_EN_INGLES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const horaGoogle = (m: number) => hora(m).padStart(5, "0");
export const HORARIOS_SCHEMA = FILAS.flatMap((f) =>
  f.turnos.map(([abre, cierra]) => ({
    dayOfWeek: f.dias.map((d) => DIAS_EN_INGLES[d]),
    opens: horaGoogle(abre),
    closes: horaGoogle(cierra),
  })),
);

const DIAS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Día y minutos actuales en la hora de Perito Moreno, sin importar dónde esté quien visita. */
function ahoraLocal(fecha: Date) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: NEGOCIO.zonaHoraria,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(fecha);
  const val = (t: string) => partes.find((p) => p.type === t)?.value ?? "0";
  return { dia: DIAS.indexOf(val("weekday")), minutos: Number(val("hour")) * 60 + Number(val("minute")) };
}

/** Qué renglón de la tabla de horarios corresponde a hoy en Perito Moreno (posición en FILAS) */
export function filaDeHoy(fecha = new Date()): number {
  const { dia } = ahoraLocal(fecha);
  return FILAS.findIndex((f) => f.dias.includes(dia));
}

export function estadoAhora(idioma: Idioma = "es", fecha = new Date()): { abierto: boolean; texto: string } {
  const t = TEXTOS[idioma].horarios;
  const { dia, minutos } = ahoraLocal(fecha);
  const hoy = turnosDelDia(dia);

  const actual = hoy.find(([a, c]) => minutos >= a && minutos < c);
  if (actual) return { abierto: true, texto: t.abierto(hora(actual[1])) };

  const proximoHoy = hoy.find(([a]) => minutos < a);
  if (proximoHoy) return { abierto: false, texto: t.abreHoy(hora(proximoHoy[0])) };

  // El próximo día que abre (se saltea el miércoles)
  for (let i = 1; i <= 7; i++) {
    const otro = (dia + i) % 7;
    const turnos = turnosDelDia(otro);
    if (turnos.length > 0) return { abierto: false, texto: t.abreOtroDia(t.dias[otro], hora(turnos[0][0])) };
  }
  return { abierto: false, texto: t.cerrado };
}
