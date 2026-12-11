// Adornos de temporada. Se manejan desde el panel /admin (Firestore: sitio/temporada).
// Si el panel no responde, se usa el calendario de js/temporada-activa.js.
// Vista previa sin guardar nada: agregar ?temporada=amor (o navidad, madres, independencia, nino, apagado) a cualquier página.
// Es decorativo: no bloquea clics (pointer-events: none) y respeta "reducir movimiento".
import { MENSAJES, temaDelCalendario } from "./temporada-activa.js";

const PROYECTO = "cecis-cartago";
const TEMAS = ["navidad", "amor", "madres", "independencia", "nino"];
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

async function leerPanel() {
  try {
    const guardado = JSON.parse(sessionStorage.getItem("cecis-temporada") || "null");
    if (guardado && Date.now() - guardado.t < 5 * 60e3) return guardado.d;       // 5 min: menos lecturas
  } catch (e) {}
  try {
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROYECTO}/databases/(default)/documents/sitio/temporada`);
    let d = null;
    if (r.ok) {
      const f = (await r.json()).fields || {};
      const msj = {};
      for (const [k, v] of Object.entries(f.mensajes?.mapValue?.fields || {})) msj[k] = v.stringValue || "";
      d = { modo: f.modo?.stringValue || "auto", manual: f.manual?.stringValue || "", mensajes: msj };
    } else if (r.status !== 404) return null;                                     // error: usar calendario
    try { sessionStorage.setItem("cecis-temporada", JSON.stringify({ t: Date.now(), d })); } catch (e) {}
    return d;                                                                       // null si nunca se guardó
  } catch (e) { return null; }
}

async function decidir() {
  const prueba = new URLSearchParams(location.search).get("temporada");
  if (prueba !== null) return { tema: TEMAS.includes(prueba) ? prueba : "", mensaje: MENSAJES[prueba] || "" };
  const d = await leerPanel();
  const tema = d && d.modo === "manual" ? d.manual : temaDelCalendario();
  const mensaje = tema ? ((d && d.mensajes && d.mensajes[tema]) ?? MENSAJES[tema]) : "";
  return { tema: TEMAS.includes(tema) ? tema : "", mensaje };
}

const LETRAS = {   // tipografías libres (OFL) en /assets/fuentes/temporadas/
  navidad: ["Temporada Navidad", "navidad", "1.15rem"],
  amor: ["Temporada Amor", "amor", "1.2rem"],
  madres: ["Temporada Madres", "madres", "1.45rem"],
  independencia: ["Temporada Independencia", "independencia", "1.25rem"],
  nino: ["Temporada Nino", "nino", "1.05rem"]
};

const css = `
.tmp-capa{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden}
.tmp-cinta{position:relative;z-index:61;text-align:center;font:700 .92rem/1.3 system-ui,sans-serif;padding:8px 14px;color:#fff;letter-spacing:.01em}
/* Navidad: luces */
.tmp-luces{position:absolute;top:0;left:0;right:0;height:30px;pointer-events:none;display:flex;justify-content:space-around;overflow:hidden}
.tmp-luces::before{content:"";position:absolute;left:-2%;right:-2%;top:-14px;height:24px;border-bottom:2px solid #1B3A1B;border-radius:0 0 50% 50%/0 0 100% 100%}
.tmp-cinta.con-luces{padding-top:32px}
.tmp-luces i{position:relative;top:6px;width:10px;height:15px;border-radius:50% 50% 45% 45%;box-shadow:0 0 10px 2px currentColor;background:currentColor}
.tmp-luces i::before{content:"";position:absolute;top:-5px;left:2px;width:6px;height:6px;background:#1B3A1B;border-radius:2px}
.tmp-luces i:nth-child(odd){top:11px}
.tmp-luces i:nth-child(5n+1){color:#E53935}.tmp-luces i:nth-child(5n+2){color:#FDD835}.tmp-luces i:nth-child(5n+3){color:#43A047}
.tmp-luces i:nth-child(5n+4){color:#1E88E5}.tmp-luces i:nth-child(5n){color:#FB8C00}
@keyframes tmp-brillo{0%,100%{opacity:1;filter:brightness(1.15)}50%{opacity:.45;filter:brightness(.8)}}
.tmp-luces i{animation:tmp-brillo 1.6s ease-in-out infinite}
.tmp-luces i:nth-child(3n){animation-delay:.5s}.tmp-luces i:nth-child(3n+1){animation-delay:1s}
/* partículas que caen o suben */
.tmp-p{position:absolute;top:-30px;opacity:.85;will-change:transform;user-select:none}
@keyframes tmp-cae{to{transform:translate3d(var(--dx),110vh,0) rotate(var(--rot))}}
@keyframes tmp-sube{from{transform:translate3d(0,0,0)}to{transform:translate3d(var(--dx),-115vh,0) rotate(var(--rot))}}
/* Independencia: cinta tricolor */
.tmp-tricolor{position:fixed;top:0;left:0;right:0;height:8px;z-index:70;pointer-events:none;
  background:linear-gradient(#002B7F 0 18%,#fff 18% 36%,#CE1126 36% 64%,#fff 64% 82%,#002B7F 82%)}
@media (prefers-reduced-motion: reduce){.tmp-luces i,.tmp-p{animation:none!important}}
`;

function particulas(capa, simbolos, { cantidad, sube = false, tam = [14, 26] }) {
  for (let i = 0; i < cantidad; i++) {
    const p = document.createElement("span");
    p.className = "tmp-p";
    p.textContent = simbolos[i % simbolos.length];
    const dur = 9 + Math.random() * 10;
    p.style.cssText = `left:${Math.random() * 100}%;font-size:${tam[0] + Math.random() * (tam[1] - tam[0])}px;` +
      `--dx:${(Math.random() * 80 - 40).toFixed(0)}px;--rot:${(Math.random() * 360 - 180).toFixed(0)}deg;` +
      (sube ? `top:auto;bottom:-30px;` : "") +
      (quieto ? "display:none;" : `animation:${sube ? "tmp-sube" : "tmp-cae"} ${dur.toFixed(1)}s linear ${(-Math.random() * dur).toFixed(1)}s infinite;`);
    capa.appendChild(p);
  }
}

function cintilla(texto, fondo, luces = 0, tema = "") {
  if (!texto && !luces) return;
  const c = document.createElement("div");
  c.className = "tmp-cinta" + (luces ? " con-luces" : "");
  c.style.background = fondo;
  if (!texto) c.style.padding = "30px 0 0";
  c.textContent = texto || "";
  const L = LETRAS[tema];
  if (L && texto) {
    const f = new FontFace(L[0], `url(/assets/fuentes/temporadas/${L[1]}.woff2) format("woff2")`, { display: "swap" });
    document.fonts.add(f);
    f.load().catch(() => {});
    c.style.fontFamily = `"${L[0]}", system-ui, sans-serif`;
    c.style.fontSize = L[2];
    c.style.fontWeight = "400";
  }
  if (luces) {
    const l = document.createElement("div");
    l.className = "tmp-luces";
    l.setAttribute("aria-hidden", "true");
    l.innerHTML = "<i></i>".repeat(luces);
    c.prepend(l);
  }
  document.body.prepend(c);
}

const { tema, mensaje } = await decidir();
if (tema) {
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);
  const capa = document.createElement("div");
  capa.className = "tmp-capa";
  capa.setAttribute("aria-hidden", "true");
  const movil = innerWidth < 700;

  if (tema === "navidad") {
    particulas(capa, ["❄", "❅", "❆"], { cantidad: movil ? 14 : 26, tam: [10, 20] });
    capa.style.color = "#BFD9F2";
    cintilla(mensaje, "#B71C1C", movil ? 14 : 30, tema);
  } else if (tema === "amor") {
    particulas(capa, ["❤", "💕", "❤", "💖"], { cantidad: movil ? 10 : 18, sube: true, tam: [14, 28] });
    capa.style.color = "#E91E63";
    cintilla(mensaje, "#C2185B", 0, tema);
  } else if (tema === "independencia") {
    const t = document.createElement("div");
    t.className = "tmp-tricolor";
    t.setAttribute("aria-hidden", "true");
    document.body.appendChild(t);
    cintilla(mensaje, "#002B7F", 0, tema);
  } else if (tema === "madres") {
    particulas(capa, ["🌸", "🌷", "🌼"], { cantidad: movil ? 9 : 16, tam: [14, 24] });
    cintilla(mensaje, "#AD1457", 0, tema);
  } else if (tema === "nino") {
    particulas(capa, ["🎈", "⭐", "🎈", "🪁"], { cantidad: movil ? 9 : 16, sube: true, tam: [16, 28] });
    cintilla(mensaje, "#1565C0", 0, tema);
  }
  if (capa.childElementCount) document.body.appendChild(capa);
}
