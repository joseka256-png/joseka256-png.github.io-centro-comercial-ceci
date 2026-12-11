// =========================================================
//  Pruebas de las reglas de Firestore — Ceci's (varios negocios en un proyecto)
//  Correr:  cd pruebas && npm install && npm test   (necesita Java para el emulador)
//  En GitHub corren solas en cada push (.github/workflows/reglas.yml).
//
//  Lo más importante que se prueba: los datos de cada negocio están SEPARADOS.
//  La caja de Mundo Patitas no puede ver ni sellar tarjetas de Delicias Vivi, y al revés.
// =========================================================
import { test, before, after, beforeEach } from "node:test";
import { readFileSync } from "node:fs";
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { doc, getDoc, getDocs, collection, setDoc, updateDoc, deleteDoc, writeBatch, serverTimestamp, Timestamp } from "firebase/firestore";
import { LEALTAD as LP } from "../fuente/negocios/mundo-patitas/negocio.js";
import { LEALTAD as LV } from "../fuente/negocios/delicias-vivi/negocio.js";
import { LEALTAD as LK } from "../fuente/negocios/detalles-kreativos/negocio.js";

const META = { "mundo-patitas": LP.meta, "delicias-vivi": LV.meta, "detalles-kreativos": LK.meta };
const QR_MIN = { "mundo-patitas": LP.qrMinutos ?? 3, "delicias-vivi": LV.qrMinutos ?? 3 };
const MP = "mundo-patitas", DV = "delicias-vivi", DK = "detalles-kreativos";
const TEL = "88887777", OTRO = "88886666";
let env;

before(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-cecis",
    firestore: { rules: readFileSync(new URL("../firestore.rules", import.meta.url), "utf8") }
  });
});
after(() => env.cleanup());

// Rutas como en el sitio: negocios/<id>/…
const R = (neg, ...p) => ["negocios", neg, ...p];
const ref = (db, neg, ...p) => doc(db, ...R(neg, ...p));

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async ctx => {
    const db = ctx.firestore();
    await setDoc(doc(db, "staff", "cajaMP"), { nombre: "Caja Mundo Patitas", negocio: MP });
    await setDoc(doc(db, "staff", "cajaDV"), { nombre: "Caja Delicias Vivi", negocio: DV });
    await setDoc(doc(db, "staff", "cajaDK"), { nombre: "Caja Detalles Kreativos", negocio: DK });
    await setDoc(doc(db, "staff", "duenio"), { nombre: "Dueño", negocio: "*" });
    await setDoc(doc(db, "admins", "jose"), { nombre: "ISCR Tech" });
    for (const neg of [MP, DV, DK]) for (const t of [TEL, OTRO])
      await setDoc(ref(db, neg, "tarjetas", t), { nombre: "Cliente " + t, telefono: t, sellos: 2, canjes: 0, acepto: true,
        aceptoFecha: Timestamp.now(), creada: Timestamp.now(), actualizada: Timestamp.now() });
  });
});

const cliente = () => env.unauthenticatedContext().firestore();
const como = uid => env.authenticatedContext(uid).firestore();
const codigoId = n => ("codigoDePrueba" + n).padEnd(24, "x");

async function crearCodigo(neg, id, uid, sellos = 1, { creado } = {}) {
  const datos = { sellos, monto: 15000, staffUid: uid, staffNombre: "Caja", creado: creado || serverTimestamp(), usado: false };
  if (creado) return env.withSecurityRulesDisabled(ctx => setDoc(ref(ctx.firestore(), neg, "codigos", id), datos));
  return setDoc(ref(como(uid), neg, "codigos", id), datos);
}

// Igual que tarjeta.js
async function reclamar(db, neg, c, tel, { sellosDespues, sellosAntes = 2, uid = "cajaMP" } = {}) {
  const despues = sellosDespues ?? sellosAntes + 1;
  const b = writeBatch(db);
  b.update(ref(db, neg, "tarjetas", tel), { sellos: despues, actualizada: serverTimestamp(), ultimoCodigo: c, ultimoQR: serverTimestamp() });
  b.update(ref(db, neg, "codigos", c), { usado: true, usadoPor: tel, usadoEn: serverTimestamp() });
  b.set(ref(db, neg, "tarjetas", tel, "movimientos", c), { tipo: "qr", monto: 15000, sellosAgregados: despues - sellosAntes,
    sellosAntes, sellosDespues: despues, staffUid: uid, staffNombre: "Caja", fecha: serverTimestamp() });
  return b.commit();
}
const sumarSello = (db, neg, tel, sellos = 3) =>
  updateDoc(ref(db, neg, "tarjetas", tel), { sellos, actualizada: serverTimestamp() });

// ---------- Separación entre negocios ----------
test("la caja de cada negocio suma sellos en SU negocio", async () => {
  await assertSucceeds(sumarSello(como("cajaMP"), MP, TEL));
  await assertSucceeds(sumarSello(como("cajaDV"), DV, TEL));
});

test("la caja de un negocio NO puede sellar en el otro", async () => {
  await assertFails(sumarSello(como("cajaMP"), DV, TEL));
  await assertFails(sumarSello(como("cajaDV"), MP, TEL));
});

test("la caja de un negocio NO puede listar clientes ni ver historial del otro", async () => {
  await assertSucceeds(getDocs(collection(como("cajaMP"), ...R(MP, "tarjetas"))));
  await assertFails(getDocs(collection(como("cajaMP"), ...R(DV, "tarjetas"))));
  await assertFails(getDocs(collection(como("cajaDV"), ...R(MP, "tarjetas", TEL, "movimientos"))));
});

test("el dueño (negocio '*') puede trabajar en los dos negocios", async () => {
  await assertSucceeds(sumarSello(como("duenio"), MP, TEL));
  await assertSucceeds(sumarSello(como("duenio"), DV, TEL));
  await assertSucceeds(getDocs(collection(como("duenio"), ...R(DV, "tarjetas"))));
});

test("un usuario sin documento de personal no puede nada", async () => {
  await assertFails(sumarSello(como("intruso"), MP, TEL));
  await assertFails(getDocs(collection(como("intruso"), ...R(MP, "tarjetas"))));
});

test("un QR de Mundo Patitas no sirve para una tarjeta de Delicias Vivi", async () => {
  await crearCodigo(MP, codigoId(1), "cajaMP");
  await assertFails(reclamar(cliente(), DV, codigoId(1), TEL));
  await assertSucceeds(reclamar(cliente(), MP, codigoId(1), TEL));
});

test("la caja de un negocio no puede generar QR en el otro", async () => {
  await assertSucceeds(crearCodigo(MP, codigoId(1), "cajaMP"));
  await assertFails(crearCodigo(DV, codigoId(2), "cajaMP"));
});

// ---------- Meta de sellos propia de cada negocio ----------
test("cada negocio respeta su propia meta de sellos", async () => {
  await assertSucceeds(sumarSello(como("cajaDV"), DV, TEL, META[DV]));
  await assertFails(sumarSello(como("cajaDV"), DV, OTRO, META[DV] + 1));
  await assertSucceeds(sumarSello(como("cajaMP"), MP, TEL, META[MP]));
  await assertFails(sumarSello(como("cajaMP"), MP, OTRO, META[MP] + 1));
});

// ---------- Cliente ----------
test("el cliente crea su tarjeta en 0 sellos (y no con sellos regalados)", async () => {
  const nueva = s => ({ nombre: "María", telefono: "88885555", sellos: s, canjes: 0, acepto: true,
    aceptoFecha: serverTimestamp(), creada: serverTimestamp(), actualizada: serverTimestamp() });
  await assertSucceeds(setDoc(ref(cliente(), MP, "tarjetas", "88885555"), nueva(0)));
  await assertFails(setDoc(ref(cliente(), DV, "tarjetas", "88885555"), nueva(5)));
});

test("el cliente consulta su tarjeta pero no puede listar a todos", async () => {
  await assertSucceeds(getDoc(ref(cliente(), MP, "tarjetas", TEL)));
  await assertFails(getDocs(collection(cliente(), ...R(MP, "tarjetas"))));
});

test("sin QR, el cliente no puede tocar sus sellos", async () => {
  await assertFails(sumarSello(cliente(), MP, TEL));
});

test("el mismo QR no se puede usar dos veces", async () => {
  await crearCodigo(MP, codigoId(1), "cajaMP");
  await assertSucceeds(reclamar(cliente(), MP, codigoId(1), TEL));
  await assertFails(reclamar(cliente(), MP, codigoId(1), OTRO));
});

test("un QR vencido no sirve", async () => {
  const viejo = Timestamp.fromMillis(Date.now() - (QR_MIN[MP] + 1) * 60000);
  await crearCodigo(MP, codigoId(1), "cajaMP", 1, { creado: viejo });
  await assertFails(reclamar(cliente(), MP, codigoId(1), TEL));
});

test("nadie puede borrar tarjetas desde la web", async () => {
  await assertFails(deleteDoc(ref(como("duenio"), MP, "tarjetas", TEL)));
});

test("nada fuera de negocios/ y staff/ es accesible", async () => {
  await assertFails(setDoc(doc(cliente(), "tarjetas", TEL), { x: 1 }));
  await assertFails(getDoc(doc(como("duenio"), "otra", "cosa")));
});

// ---------- Tercer negocio: Detalles Kreativos ----------
test("Detalles Kreativos sella solo en su negocio, y los otros no sellan en el suyo", async () => {
  await assertSucceeds(sumarSello(como("cajaDK"), DK, TEL));
  await assertFails(sumarSello(como("cajaDK"), MP, TEL));
  await assertFails(sumarSello(como("cajaDK"), DV, TEL));
  await assertFails(sumarSello(como("cajaMP"), DK, TEL));
  await assertFails(getDocs(collection(como("cajaDV"), ...R(DK, "tarjetas"))));
});

test("Detalles Kreativos respeta su propia meta de sellos", async () => {
  await assertSucceeds(sumarSello(como("cajaDK"), DK, TEL, META[DK]));
  await assertFails(sumarSello(como("cajaDK"), DK, OTRO, META[DK] + 1));
});

// ---------- Panel de temporadas: sitio/temporada ----------
const temporada = (uid, extra = {}) => ({ modo: "manual", manual: "amor", mensajes: { amor: "¡Feliz 14!" },
  actualizado: serverTimestamp(), por: uid, ...extra });

test("cualquiera puede leer la temporada (la usa todo el sitio)", async () => {
  await env.withSecurityRulesDisabled(ctx => setDoc(doc(ctx.firestore(), "sitio", "temporada"), { modo: "auto", manual: "", mensajes: {} }));
  await assertSucceeds(getDoc(doc(cliente(), "sitio", "temporada")));
});

test("solo un administrador cambia la temporada", async () => {
  await assertSucceeds(setDoc(doc(como("jose"), "sitio", "temporada"), temporada("jose")));
  await assertFails(setDoc(doc(cliente(), "sitio", "temporada"), temporada("nadie")));
  await assertFails(setDoc(doc(como("cajaMP"), "sitio", "temporada"), temporada("cajaMP")));
  await assertFails(setDoc(doc(como("duenio"), "sitio", "temporada"), temporada("duenio")));
});

test("la temporada solo acepta valores válidos", async () => {
  await assertFails(setDoc(doc(como("jose"), "sitio", "temporada"), temporada("jose", { manual: "halloween" })));
  await assertFails(setDoc(doc(como("jose"), "sitio", "temporada"), temporada("jose", { modo: "otro" })));
  await assertFails(setDoc(doc(como("jose"), "sitio", "temporada"), temporada("jose", { extra: 1 })));
  await assertFails(setDoc(doc(como("jose"), "sitio", "temporada"), temporada("otro")));   // "por" debe ser quien guarda
});

test("nadie lee ni crea administradores desde el sitio", async () => {
  await assertSucceeds(getDoc(doc(como("jose"), "admins", "jose")));
  await assertFails(getDoc(doc(como("cajaMP"), "admins", "jose")));
  await assertFails(setDoc(doc(como("cajaMP"), "admins", "cajaMP"), { nombre: "x" }));
});
