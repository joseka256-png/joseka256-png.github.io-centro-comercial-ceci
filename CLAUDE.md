# CLAUDE.md — Centro Comercial Ceci's

Sitio de ISCR Tech para Centro Comercial Ceci's (Cartago). Un solo dominio y hosting para el centro comercial y sus negocios: Mundo Patitas, Delicias Vivi y Detalles Kreativos (librería y bazar, vitrina sin carrito). El dueño de Ceci's también es dueño de Mundo Patitas y Delicias Vivi.

## Estructura

| Ruta | Qué es | Se edita en |
| --- | --- | --- |
| `/` (`index.html`, `css/`, `js/`) | Inicio de Ceci's: negocios, cliente frecuente, eventos, salón, cómo llegar | `js/datos.js` |
| `/mundo-patitas/`, `/delicias-vivi/`, `/detalles-kreativos/` | Página completa de cada negocio (**GENERADA**) | `fuente/negocios/<id>/negocio.js` + `assets/` |
| `fuente/plantilla/` | Plantilla común (la misma de La Central) | Solo para cambios que aplican a todos los negocios |
| `contrato/` | Contrato anual del paquete | `contrato/datos.js` (datos privados en `datos.local.js`) |

## Reglas

- **Nunca editar a mano las carpetas generadas de los negocios** (`mundo-patitas/`, `delicias-vivi/`, `detalles-kreativos/`). Se editan `fuente/…` y se corre `node construir.mjs` (o `node construir.mjs mundo-patitas` para uno solo). Las carpetas generadas sí se suben a Git.
- **Sellos separados por negocio.** Cada negocio tiene sus propias tarjetas y su propio personal. Un usuario de la caja solo puede ver y sellar las tarjetas de su negocio.
- **Repo público:** no subir cédulas, cuentas, llaves ni `firebaseConfig` privado de servicio. (El `firebaseConfig` web es público por diseño; la seguridad está en las reglas.)
- **Precios y textos solo de fuentes del cliente** (fotos de sus listas o de la pizarra). No inventar. Lo que falte se marca `PENDIENTE`.
- **Tipografías:** solo fuentes libres (Google Fonts / Fontsource, licencia OFL). Nunca fuentes de marcas registradas.
- Textos en español de Costa Rica (voseo: "pedí", "armá").
- WhatsApp: Ceci's, Delicias Vivi y Salón → 8847-2461 · Mundo Patitas → 8880-7387 · Detalles Kreativos → 8497-3177.
- **Imágenes:** WebP (calidad ~72, lado máx. 1200). Firebase las guarda en caché 30 días, así que **una imagen que se reemplaza lleva nombre nuevo** (ej. `logo-2.webp`), nunca el mismo nombre.
- **Temporadas** (Navidad, Amor y Amistad, Día de la Madre, 15 de setiembre, Día del Niño): se manejan en el **panel `/admin`** (solo usuarios con documento en `admins/{uid}`, creado a mano en la consola). Modo Automático (calendario en `js/temporada-activa.js`) o Manual; mensajes por temporada. Se guarda en Firestore `sitio/temporada` y el sitio lo lee solo (si falla, usa el calendario). Cada temporada tiene su letra (OFL) en `assets/fuentes/temporadas/`. Vista previa sin guardar: `?temporada=<tema>` en cualquier página, o `python3 pruebas/vista-temporada.py <salida>`.
- Las reglas de sellos del inicio (`LEALTAD` en `js/datos.js`) deben coincidir con las de cada `negocio.js`.
- **Negocio nuevo:** copiar una carpeta de `fuente/negocios/`, agregarlo en `js/datos.js` (con `tarjetaClase`/`tarjetaIcono` y su CSS `.tl.<clase>`), agregarlo a `pruebas/reglas.test.mjs`, `node construir.mjs`, pruebas en verde, publicar `firestore.rules` y crear su usuario `staff`. Es una ampliación del contrato (se cotiza aparte).

## Flujo de trabajo

1. **Plan primero:** convertir el pedido en una lista de tareas y confirmar lo ambiguo antes de tocar código.
2. **Un commit por ajuste**, con mensaje claro en español.
3. **Verificar siempre:** `node construir.mjs`, servir con `python3 -m http.server` y revisar en compu (1366px) y celular (390px): capturas + consola sin errores. Probar el carrito y la tarjeta.
4. **Cambios en la tarjeta o las reglas:** correr las pruebas de reglas antes de publicar.
5. Cada cambio pedido por el cliente cuenta como uno de los **16 cambios del mes** (contrato, ₡120.000/mes). **No son acumulables**: los que no se usan en el mes se pierden.

## Producción

- Hosting: Firebase (cuenta iscrtech.apps@gmail.com), un proyecto para todo Ceci's.
- Datos: `negocios/{idNegocio}/tarjetas|codigos/…` y `staff/{uid}` con campo `negocio` (o `"*"` para el dueño).
- Modo demo: `FIREBASE.demo = true` en `negocio.js` (guarda en el navegador). Producción: `demo: false` + `config`.
