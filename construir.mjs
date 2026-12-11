// =========================================================
//  Arma las páginas de cada negocio del centro comercial.
//  Uso (desde la raíz del repo):  node construir.mjs [id-del-negocio]
//  fuente/negocios/<id>/  →  <id>/   (ej. mundo-patitas/)
//  Las carpetas generadas se suben a Git.
//
//  Con FIREBASE.prefijo (todos los negocios en UN proyecto Firebase) también arma,
//  en la raíz: firestore.rules (un solo archivo, datos separados por negocio),
//  firebase.json y .firebaserc.
// =========================================================
import { readdirSync, statSync, existsSync, copyFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const RAIZ = new URL(".", import.meta.url).pathname;
const NEG = join(RAIZ, "fuente", "negocios");
const soloUno = process.argv[2];

const ids = readdirSync(NEG).filter(id => statSync(join(NEG, id)).isDirectory() && existsSync(join(NEG, id, "negocio.js")));
const datos = {};
for (const id of ids) datos[id] = await import(pathToFileURL(join(NEG, id, "negocio.js")).href + "?t=" + Date.now());

// Reglas de sellos de cada negocio, para un solo firestore.rules
const LEALTAD_TODOS = Object.fromEntries(ids.filter(id => datos[id].MODULOS?.tarjeta)
  .map(id => [id, { qrMinutos: 3, esperaMinutos: 120, ...datos[id].LEALTAD }]));

for (const id of ids) {
  if (soloUno && id !== soloUno) continue;
  execFileSync(process.execPath, [join(RAIZ, "fuente", "plantilla", "build.mjs"), join(NEG, id), join(RAIZ, id)],
    { stdio: "inherit", env: { ...process.env, LEALTAD_TODOS: JSON.stringify(LEALTAD_TODOS) } });
}

// ---------- Un proyecto Firebase para todo Ceci's ----------
const reales = ids.filter(id => datos[id].FIREBASE?.prefijo && (!datos[id].FIREBASE.demo || process.env.REGLAS) && datos[id].MODULOS?.tarjeta);
if (reales.length) {
  const proyectos = [...new Set(reales.map(id => datos[id].FIREBASE.config.projectId))];
  if (proyectos.length > 1) { console.error("❌ Los negocios apuntan a proyectos Firebase distintos: " + proyectos.join(", ")); process.exit(1); }
  copyFileSync(join(NEG, reales[0], "firestore.rules"), join(RAIZ, "firestore.rules"));
  const hosting = {
    public: ".",
    ignore: ["firebase.json", "firestore.rules", ".firebaserc", "**/.*", "**/node_modules/**", "fuente/**", "contrato/**", "pruebas/**", "soporte/**", "*.md", "*.mjs", "package*.json"],
    cleanUrls: true,
    headers: [
      { source: "**/*.@(jpg|jpeg|png|webp|svg|ttf|woff2)", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
      { source: "**/*.@(html|js|css)", headers: [{ key: "Cache-Control", value: "no-cache" }] },
      { source: "/*/personal", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/admin/**", headers: [{ key: "X-Robots-Tag", value: "noindex" }, { key: "Cache-Control", value: "no-cache" }] }
    ]
  };
  writeFileSync(join(RAIZ, "firebase.json"), JSON.stringify({ hosting, firestore: { rules: "firestore.rules" } }, null, 2) + "\n");
  writeFileSync(join(RAIZ, ".firebaserc"), JSON.stringify({ projects: { default: proyectos[0] } }, null, 2) + "\n");
  console.log(`✔ Firebase: firestore.rules, firebase.json y .firebaserc en la raíz · proyecto ${proyectos[0]} · negocios: ${reales.join(", ")}`);
}
