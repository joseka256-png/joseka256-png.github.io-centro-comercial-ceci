// =========================================================
//  TEMPORADAS — calendario automático y textos por defecto.
//  Lo normal es manejarlo desde el panel: centrocomercialcecis.com/admin
//  (ahí se elige Automático o Manual y se cambian los mensajes sin publicar código).
//  Este archivo es el respaldo: si el panel no responde, se usa este calendario.
//
//  Fechas "MM-DD" (hora de Costa Rica). Si dos fechas se cruzan, gana la que está más arriba.
// =========================================================
export const CALENDARIO = [
  { tema: "navidad",       desde: "12-01", hasta: "12-31" },
  { tema: "amor",          desde: "02-07", hasta: "02-15" },
  { tema: "madres",        desde: "08-08", hasta: "08-16" },
  { tema: "independencia", desde: "09-08", hasta: "09-16" },   // gana sobre el Día del Niño del 8 al 10
  { tema: "nino",          desde: "09-04", hasta: "09-10" }
];

export const NOMBRES = {
  navidad: "Navidad",
  amor: "Día del Amor y la Amistad",
  madres: "Día de la Madre",
  independencia: "15 de setiembre",
  nino: "Día del Niño"
};

export const MENSAJES = {
  navidad: "¡Feliz Navidad les desea Ceci's! 🎄",
  amor: "¡Feliz Día del Amor y la Amistad! 💕",
  madres: "¡Feliz Día de la Madre! 🌷",
  independencia: "¡Viva Costa Rica! 🇨🇷",
  nino: "¡Feliz Día del Niño! 🎈"
};

// Tema que toca hoy según el calendario ("" si ninguno). fecha: Date (por defecto, hoy).
export function temaDelCalendario(fecha = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Costa_Rica", month: "2-digit", day: "2-digit" })
    .formatToParts(fecha).map(x => [x.type, x.value]));
  const hoy = `${p.month}-${p.day}`;
  const t = CALENDARIO.find(c => c.desde <= c.hasta ? (hoy >= c.desde && hoy <= c.hasta) : (hoy >= c.desde || hoy <= c.hasta));
  return t ? t.tema : "";
}
