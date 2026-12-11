import { CENTRO, NEGOCIOS, LEALTAD, SALON, EVENTOS } from "./datos.js";
import { ico, icoWA, wa, colones } from "./iconos.js";

const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const conTarjeta = NEGOCIOS.filter(n => n.tarjeta);

// ---------- hero y menú ----------
$("#heroLema").textContent = CENTRO.lema;
$("#icoFlecha").outerHTML = ico("flecha");
$("#heroDatos").innerHTML = `
  <span>${ico("pin")} 350 m norte de la Basílica</span>
  <a href="tel:${CENTRO.telefono.replace("-", "")}" style="text-decoration:none"><span>${ico("tel")} ${esc(CENTRO.telefono)}</span></a>`;
$("#hamb").innerHTML = ico("menu");
$("#hamb").onclick = () => $("#menu").classList.toggle("abierto");
document.querySelectorAll("#menu a").forEach(a => a.onclick = () => $("#menu").classList.remove("abierto"));

const palabras = ["Mundo Patitas", "Delicias Vivi", "Detalles Kreativos", "Salón de Eventos Ceci", "Tarjeta de cliente frecuente", "Plazoleta de comidas", "Cartago"];
$("#cinta").innerHTML = [...palabras, ...palabras].map(p => `<span>${p}</span>`).join("");

// ---------- grilla de negocios ----------
$("#grillaNegocios").innerHTML = NEGOCIOS.map(n => n.tipo === "publicidad" ? `
  <a class="tarjeta-neg publi aparecer" href="${wa(CENTRO.whatsapp, "Hola, me interesa anunciar mi negocio en el sitio de Ceci's.")}" target="_blank" rel="noopener">
    <div class="logo-vacio">${ico("megafono")}</div>
    <h3>${esc(n.nombre)}</h3><div class="cat">${esc(n.categoria)}</div>
    <p>${esc(n.descripcion)}</p>
    <span class="ver-mas">Anunciarse aquí ${ico("flecha")}</span>
  </a>` : `
  <a class="tarjeta-neg aparecer" href="${n.id}/" style="--c:${n.color};--suave:${n.colorSuave}">
    <img class="logo" src="${n.logo}" alt="Logo de ${esc(n.nombre)}">
    <h3>${esc(n.nombre)}</h3><div class="cat">${esc(n.categoria)}</div>
    <p>${esc(n.descripcion)}</p>
    ${n.tarjeta ? `<span class="etiqueta-sellos">${ico("sello")} Cliente frecuente</span>` : ""}
    <span class="ver-mas">Ver su página ${ico("flecha")}</span>
  </a>`).join("");

// ---------- secciones de cada negocio ----------
function seccionNegocio(n) {
  const el = document.getElementById(n.id);
  if (!el) return;
  const L = LEALTAD[n.id];
  const secundaria = n.promo ? `<div class="secundaria"><img src="${n.promo}" alt="Promoción en ${esc(n.nombre)}"></div>` : "";
  el.innerHTML = `
  <div class="envoltura">
    <div class="fotos aparecer"><div class="principal"><img src="${n.foto}" alt="${esc(n.nombre)}" loading="lazy"></div>${secundaria}</div>
    <div class="aparecer">
      <div class="encabezado"><img src="${n.logo}" alt=""><span class="ojo">${esc(n.categoria)}</span></div>
      <h2>${esc(n.nombre)}</h2>
      <p class="intro">${esc(n.descripcion)}</p>
      <div class="lista">${n.destacados.map(d => `<span>${esc(d)}</span>`).join("")}</div>
      ${L ? `<p class="intro" style="font-size:.95rem;margin:-6px 0 24px">${ico("sello").replace("<svg", '<svg style="width:18px;height:18px;vertical-align:-3px;margin-right:6px"')}Un sello por cada compra de ${colones(L.montoMinimo)} o más · ${L.meta} sellos = ${esc(L.premio.toLowerCase())}.</p>` : ""}
      <div class="acciones">
        <a class="btn btn-primario" href="${n.id}/">${n.verPagina || "Ver página completa"} ${ico("flecha")}</a>
        ${n.tarjeta ? `<a class="btn btn-claro" href="${n.id}/#tarjeta">Mi tarjeta</a>` : ""}
      </div>
    </div>
  </div>`;
}
NEGOCIOS.forEach(seccionNegocio);

// ---------- tarjetas de lealtad (vista previa) ----------
$("#tarjetasLealtad").innerHTML = conTarjeta.map(n => {
  const L = LEALTAD[n.id]; const clase = n.tarjetaClase || "patitas", icono = n.tarjetaIcono || "sello";
  const ejemplo = Math.min(3, L.meta);
  const sellos = Array.from({ length: L.meta }, (_, i) => `<i class="${i < ejemplo ? "on" : ""}">${i < ejemplo ? ico(icono) : ""}</i>`).join("");
  return `
  <a class="tl ${clase} aparecer" href="${n.id}/#tarjeta">
    <div class="fila"><img src="${n.logo}" alt=""><div><h3>${esc(n.nombre)}</h3><small>Compras desde ${colones(L.montoMinimo)}</small></div></div>
    <div class="sellos">${sellos}</div>
    <div class="pie"><span>${ico("regalo").replace("<svg", '<svg style="width:18px;height:18px;vertical-align:-3px;margin-right:6px"')}${esc(L.premio)}</span><b>Ver mi tarjeta →</b></div>
  </a>`;
}).join("");

// ---------- eventos ----------
const hoy = new Date().toLocaleDateString("en-CA", { timeZone: "America/Costa_Rica" });   // AAAA-MM-DD
const fechaLarga = f => { const t = new Date(f + "T12:00:00").toLocaleDateString("es-CR", { weekday: "long", day: "numeric", month: "long" }); return t[0].toUpperCase() + t.slice(1); };
const vigentes = (EVENTOS || []).filter(e => e && e.titulo && (!e.desde || e.desde <= hoy) && (!e.hasta || e.hasta >= hoy))
  .sort((a, b) => (a.fecha || "").localeCompare(b.fecha || ""));
$("#listaEventos").innerHTML = vigentes.length ? vigentes.map(e => `
  <article class="evento aparecer">
    ${e.imagen ? `<div class="ev-img"><img src="${esc(e.imagen)}" alt="${esc(e.titulo)}" ></div>` : ""}
    <div class="ev-info">
      ${e.fecha ? `<span class="ev-fecha">${ico("fiesta")} ${esc(fechaLarga(e.fecha))}${e.hora ? " · " + esc(e.hora) : ""}</span>` : ""}
      <h3>${esc(e.titulo)}</h3>
      ${e.lugar ? `<p class="ev-lugar">${ico("pin")} ${esc(e.lugar)}</p>` : ""}
      ${e.texto ? `<p>${esc(e.texto)}</p>` : ""}
      <a class="btn btn-primario" href="${wa(e.whatsapp || CENTRO.whatsapp, `Hola, quisiera información sobre "${e.titulo}" en Ceci's.`)}" target="_blank" rel="noopener">${icoWA} ${esc(e.boton || "Más información")}</a>
    </div>
  </article>`).join("") : `
  <article class="evento vacio aparecer">
    <div class="ev-info">
      <span class="ev-fecha">${ico("fiesta")} Muy pronto</span>
      <h3>Se viene algo en Ceci's</h3>
      <p>Aquí vas a ver las próximas actividades del centro comercial: ferias, celebraciones y promociones especiales.</p>
      <a class="btn btn-claro" href="#salon">¿Querés hacer tu evento aquí?</a>
    </div>
  </article>`;

// ---------- salón ----------
$("#salon").innerHTML = `
  <div class="envoltura">
    <div class="foto aparecer"><img src="${SALON.foto}" alt="${esc(SALON.nombre)} decorado" loading="lazy"></div>
    <div class="aparecer">
      <span class="ojo">${ico("fiesta").replace("<svg", '<svg style="width:18px;height:18px"')} Eventos</span>
      <h2>${esc(SALON.nombre)}</h2>
      <p class="intro">${esc(SALON.texto)}</p>
      <ul>${SALON.incluye.map(i => `<li>${ico("check")}${esc(i)}</li>`).join("")}</ul>
      <p class="capacidad">Capacidad: ${esc(SALON.capacidad)}</p>
      <a class="btn btn-primario" href="#reserva">${ico("fiesta")} Reservar mi fecha</a>
    </div>
  </div>
  <div class="envoltura">
    <form class="reserva aparecer" id="reserva" novalidate>
      <div class="reserva-cab">
        <span class="ojo">Reservas</span>
        <h3>Reservá tu fecha</h3>
        <p>Pronto te confirmamos la reserva.</p>
      </div>
      <div class="campos">
        <label>Nombre completo *<input name="nombre" autocomplete="name" required placeholder="Ej. María Solano"></label>
        <label>Teléfono *<input name="telefono" type="tel" inputmode="tel" autocomplete="tel" required placeholder="Ej. 8888-8888" pattern="[0-9 +-]{8,}"></label>
        <label>Fecha del evento *<input name="fecha" type="date" required></label>
        <label>Tipo de evento *<select name="tipo" required><option value="">Elegí una opción</option>${SALON.reserva.tiposEvento.map(t => `<option>${esc(t)}</option>`).join("")}</select></label>
        <label class="otro-tipo" hidden>¿Qué tipo de evento? *<input name="tipoOtro" maxlength="60" placeholder="Ej. despedida de soltera, graduación…"></label>
        <label>Hora de inicio *<input name="inicio" type="time" required></label>
        <label>Hora de finalización *<input name="fin" type="time" required></label>
        <label>Personas *<input name="personas" type="number" inputmode="numeric" min="1" max="999" required placeholder="Ej. 40"></label>
        <label>¿Cuántos son niños?<input name="ninos" type="number" inputmode="numeric" min="0" max="999" placeholder="Opcional"></label>
      </div>
      <fieldset class="extras">
        <legend>¿Te interesa algo más?</legend>
        ${SALON.reserva.extras.map(x => `<label class="chip"><input type="checkbox" name="extras" value="${esc(x)}"><span>${esc(x)}</span></label>`).join("")}
      </fieldset>
      <label class="nota">Comentarios<textarea name="comentarios" rows="3" placeholder="Ej. temática, decoración que te gustaría, si necesitás llegar antes a decorar…"></textarea></label>
      <p class="reserva-error" id="reservaError" role="alert" hidden></p>
      <button class="btn btn-wa" type="submit">${icoWA} Enviar solicitud por WhatsApp</button>
    </form>
  </div>`;

// ---------- formulario de reserva → WhatsApp ----------
{
  const f = $("#reserva");
  const hoyCR = new Date(Date.now() - 6 * 3600e3).toISOString().slice(0, 10);   // fecha de Costa Rica (UTC-6)
  f.fecha.min = hoyCR;
  f.addEventListener("input", () => { $("#reservaError").hidden = true; });
  const otro = f.querySelector(".otro-tipo");
  f.tipo.addEventListener("change", () => {
    const es = f.tipo.value === "Otro";
    otro.hidden = !es; f.tipoOtro.required = es;
    if (es) f.tipoOtro.focus(); else f.tipoOtro.value = "";
  });
  const fechaBonita = v => { const t = new Date(v + "T12:00:00-06:00").toLocaleDateString("es-CR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "America/Costa_Rica" }); return t.charAt(0).toUpperCase() + t.slice(1); };
  const hora12 = v => { const [h, m] = v.split(":").map(Number); return `${(h % 12) || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "a. m." : "p. m."}`; };
  f.addEventListener("submit", e => {
    e.preventDefault();
    const err = $("#reservaError"); err.hidden = true;
    const malo = [...f.querySelectorAll("[required]")].filter(c => !c.closest("[hidden]")).find(c => !c.value.trim() || !c.checkValidity());
    if (malo) { err.textContent = "Revisá el campo: " + malo.closest("label").firstChild.textContent.replace("*", "").trim() + "."; err.hidden = false; malo.focus(); return; }
    if (f.fecha.value < hoyCR) { err.textContent = "La fecha del evento no puede ser anterior a hoy."; err.hidden = false; f.fecha.focus(); return; }
    if (f.fin.value <= f.inicio.value) { err.textContent = "La hora de finalización debe ser después de la hora de inicio."; err.hidden = false; f.fin.focus(); return; }
    const extras = [...f.querySelectorAll("[name=extras]:checked")].map(c => c.value);
    const lineas = [
      "Hola, quiero reservar el *Salón de Eventos Ceci*:",
      "",
      `👤 *Nombre:* ${f.nombre.value.trim()}`,
      `📞 *Teléfono:* ${f.telefono.value.trim()}`,
      `📅 *Fecha:* ${fechaBonita(f.fecha.value)}`,
      `🕒 *Horario:* ${hora12(f.inicio.value)} a ${hora12(f.fin.value)}`,
      `🎉 *Tipo de evento:* ${f.tipo.value === "Otro" ? f.tipoOtro.value.trim() : f.tipo.value}`,
      `👥 *Personas:* ${f.personas.value}${f.ninos.value ? ` (${f.ninos.value} niños)` : ""}`,
      extras.length ? `✨ *Me interesa:* ${extras.join(", ")}` : null,
      f.comentarios.value.trim() ? `📝 *Comentarios:* ${f.comentarios.value.trim()}` : null,
      "",
      "¿Está disponible esa fecha?"
    ].filter(l => l !== null);
    window.open(wa(SALON.whatsapp, lineas.join("\n")), "_blank", "noopener");
  });
}

const insigniaPago = (p, base, icoEfectivo) => /sinpe/i.test(p)
  ? `<div class="pago-ins"><img src="${base}sinpe-movil.webp" alt="SINPE Móvil" ></div>`
  : /tarjeta/i.test(p)
  ? `<div class="pago-ins"><div class="logos"><img src="${base}visa.webp" alt="Visa"><img src="${base}mastercard.webp" alt="Mastercard"></div><small>Crédito y débito</small></div>`
  : `<div class="pago-ins"><span class="ef">${icoEfectivo} ${p}</span></div>`;

// ---------- visítenos ----------
$("#datosVisita").innerHTML = `
  <div class="dato">${ico("pin")}<div><b>Dirección</b><a href="${CENTRO.mapsUrl}" target="_blank" rel="noopener">${esc(CENTRO.direccion)}</a></div></div>
  <div class="dato">${ico("tel")}<div><b>Teléfono del centro comercial</b><a href="tel:${CENTRO.telefono.replace("-", "")}">${esc(CENTRO.telefono)}</a></div></div>
  <div class="dato">${ico("reloj")}<div style="flex:1"><b>Horario</b>${CENTRO.horario.map(([d, h]) => `<div class="horario-fila"><span>${esc(d)}</span><span>${esc(h)}</span></div>`).join("")}</div></div>
  <div class="dato">${ico("pago")}<div style="flex:1"><b>Formas de pago</b><div class="pagos-insignias">${CENTRO.pagos.map(p => insigniaPago(esc(p), "assets/img/pagos/", ico("efectivo"))).join("")}</div></div></div>
  <div class="como-llegar">
    <a class="btn btn-waze" href="${CENTRO.wazeUrl}" target="_blank" rel="noopener">${ico("ruta")} Ir con Waze</a>
    <a class="btn btn-mapas" href="${CENTRO.mapsUrl}" target="_blank" rel="noopener">${ico("pin")} Google Maps</a>
  </div>
  <img class="fachada" src="assets/img/fachada.webp" alt="Fachada del Centro Comercial Ceci's" loading="lazy">`;
$("#mapa").src = CENTRO.mapaEmbed;
$("#btnLocal").href = wa(CENTRO.whatsapp, "Hola, quisiera información sobre locales o publicidad en Ceci's.");
$("#waFlotante").href = wa(CENTRO.whatsapp, "Hola Ceci's, les escribo desde el sitio web.");
$("#waFlotante").innerHTML = icoWA;

// ---------- animación al hacer scroll ----------
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".aparecer").forEach(el => io.observe(el));
