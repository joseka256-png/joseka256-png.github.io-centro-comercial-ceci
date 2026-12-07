// No editar: los datos vienen de negocio.js
import { FIREBASE, LEALTAD as L } from "./negocio.js?v=mxdumfzd";
export const firebaseConfig = FIREBASE.config;
export const APP_CHECK_SITE_KEY = FIREBASE.appCheckSiteKey || "";
export const LEALTAD = { qr: false, qrMinutos: 3, esperaMinutos: 120, ...L };
// Prefijo de rutas en Firestore. Vacío = un solo negocio (tarjetas/…).
// Con FIREBASE.prefijo (varios negocios en un proyecto) = negocios/<id>/tarjetas/…
export const RAIZ = ["negocios", "mundo-patitas"];
export const NEGOCIO_ID = "mundo-patitas";
