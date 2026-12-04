// =========================================================
//  NEGOCIO.JS — Detalles Kreativos · Librería y Bazar
//  (dentro de Centro Comercial Ceci's)
//  Después de editar, desde la raíz del repo:  node construir.mjs
//  PENDIENTE = confirmar con el negocio.
// =========================================================

export const NEGOCIO = {
  id: "detalles-kreativos",
  nombre: "Detalles Kreativos",
  nombreCorto: "Detalles Kreativos",
  lema: "Librería y Bazar",
  fundado: null,
  soporte: "ISCR Tech (iscrtech.com)",
  volver: { texto: "Centro Comercial Ceci's", enlace: "../" },

  // Tipografías libres (OFL): EB Garamond (letra clásica de libro) + Caveat (escrita a mano, como su logo)
  fuentes: {
    archivos: [
      ["EB Garamond", "fonts/eb-garamond-latin-500-normal.woff2", 500],
      ["EB Garamond", "fonts/eb-garamond-latin-600-normal.woff2", 600],
      ["EB Garamond", "fonts/eb-garamond-latin-700-normal.woff2", 700],
      ["Caveat", "fonts/caveat-latin-500-normal.woff2", 500],
      ["Caveat", "fonts/caveat-latin-700-normal.woff2", 700]
    ],
    titulo: "'EB Garamond'", tituloPeso: 700, tituloEspacio: "0",
    script: "'Caveat'", scriptPeso: 700,
    css: ".hero h1 .script,.titulo .script{font-size:1.15em}"
  },
  // Tarjeta de regalo: fucsia a morado (colores de su logo de acuarela), con regalos
  tarjeta: { estilo: "color", icono: "gift", relleno: "#fff", colorIcono: "#B5197A" },

  seo: {
    titulo: "Detalles Kreativos | Librería y Bazar en Centro Comercial Ceci's, Cartago",
    descripcion: "Venta de artículos de librería, bazar y esos pequeños detalles que marcan la diferencia. Consultá por WhatsApp y sumá sellos con tu tarjeta de regalo.",
    ogTitulo: "Detalles Kreativos · Librería y Bazar",
    ogDescripcion: "Artículos de librería, bazar y esos pequeños detalles que marcan la diferencia, en Centro Comercial Ceci's.",
    ogImagen: "img/portada.jpg"
  },

  colores: { primario: "#B5197A", primarioOsc: "#6E1F8F", acento: "#1C9FB0", acentoOsc: "#137A88" },

  hero: {
    etiqueta: "Centro Comercial Ceci's · Cartago",
    tituloScript: "Esos pequeños detalles",
    titulo: "que marcan la diferencia.",
    texto: "Venta de artículos de librería, bazar y regalos. Contanos qué buscás por WhatsApp y te lo tenemos listo.",
    imagen: "img/portada.webp",
    imagenAlt: "Logo de Detalles Kreativos, Librería y Bazar",
    badges: [["pencil", "Librería"], ["gift", "Bazar y regalos"]]
  },

  historia: {
    script: "Nosotros",
    titulo: "Librería, bazar y detalles con cariño.",
    parrafos: [
      "En Detalles Kreativos encontrás artículos de librería para el estudio y la oficina, cosas de bazar para el día a día y esos pequeños detalles para regalar que marcan la diferencia.",
      "Te esperamos en el Centro Comercial Ceci's, 350 m norte de la Basílica de los Ángeles."
    ],
    imagenes: [["img/local.webp", "Local de Detalles Kreativos en Ceci's"], ["img/portada.webp", "Logo de Detalles Kreativos"]],
    stats: [["ico:pencil", "Librería"], ["ico:gift", "Bazar"], ["ico:award", "Tarjeta de regalo"]]
  },

  menu: {
    nav: "Productos",
    verBoton: "Ver productos →",
    buscarEj: "Buscar (ej. cuaderno, regalo, colores)…",
    script: "Lo que vas a encontrar",
    titulo: "Productos",
    notaPrep: "Te lo apartamos en",
    nota: "Tenemos mucha variedad y los precios cambian seguido: <b>consultá disponibilidad y precio por WhatsApp</b> y te lo dejamos listo."
  },

  cta: { titulo: "¿Buscás algo en especial?", texto: "Escribinos por WhatsApp: te decimos si lo tenemos y te lo apartamos." }
};

export const PROMOS = [];

export const MODULOS = { tarjeta: true, granja: false };

export const CONFIG = {
  whatsapp: "50684973177",
  telefonos: ["8497-3177"],
  correo: "detalleskreativoscartago@gmail.com",
  soporteWhatsapp: "50686901930",   // soporte técnico ISCR Tech (panel del personal)
  sinCarrito: true,                 // vitrina: precios "Consultá" y botones a WhatsApp (sin carrito)
  textoBotonWA: "Escribinos por WhatsApp",
  textoPedidos: "Escribinos por WhatsApp o llamanos: te decimos si tenemos lo que buscás, el precio, y te lo apartamos.",
  tiempoPrep: "10–20 min",
  retiroOpciones: [20, 30, 60],
  retiroMinimo: 20,
  notaPedido: "Nota para la tienda",
  notaPedidoEj: "Ej: colores, tamaño, ¿lo envuelven para regalo?…",
  direccion: "Centro Comercial Ceci's, 350 m norte de la Basílica de los Ángeles, Cartago",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Centro+Comercial+Ceci%27s+Cartago+Costa+Rica",
  mapaEmbed: "https://maps.google.com/maps?q=350+norte+Bas%C3%ADlica+de+los+%C3%81ngeles+Cartago+Costa+Rica&z=16&output=embed",
  horario: [["Lunes a sábado", "Por confirmar"], ["Domingo", "Por confirmar"]],   // PENDIENTE
  pagos: ["Efectivo", "SINPE Móvil", "Tarjeta"]                                   // PENDIENTE
};

/* VITRINA — sin precios (consulta por WhatsApp). PENDIENTE: confirmar categorías con el negocio. */
const C = { precio: "Consultá", sinPedido: true };
export const MENU = {
  "Librería": [
    { titulo: "Útiles y papelería", ico: "pencil", sub: "Para la escuela, el cole y la oficina", unidad: "unid", platos: [
      { nombre: "Cuadernos y libretas", desc: "Varios tamaños y diseños.", ...C },
      { nombre: "Lápices, lapiceros y marcadores", desc: "De color, de grafito, resaltadores.", ...C },
      { nombre: "Colores, crayolas y témperas", desc: "Para tareas y manualidades.", ...C },
      { nombre: "Papelería y cartulinas", desc: "Hojas, cartulinas, papel de construcción.", ...C },
      { nombre: "Artículos de oficina", desc: "Folders, grapas, cinta, tijeras y más.", ...C }
    ]},
    { titulo: "Listas escolares", ico: "book-open", sub: "Regreso a clases", unidad: "unid", platos: [
      { nombre: "Cotizá tu lista escolar", desc: "Mandanos la foto de la lista por WhatsApp y te la cotizamos completa.", ...C, precio: "Por WhatsApp" }
    ]}
  ],
  "Bazar": [
    { titulo: "Bazar y hogar", ico: "store", sub: "Para el día a día", unidad: "unid", platos: [
      { nombre: "Artículos de bazar", desc: "Pequeñas cosas útiles para la casa.", ...C },
      { nombre: "Accesorios", desc: "Detalles y accesorios variados.", ...C }
    ]}
  ],
  "Regalos y detalles": [
    { titulo: "Regalos", ico: "gift", sub: "Esos pequeños detalles", unidad: "unid", platos: [
      { nombre: "Detalles para regalar", desc: "Cumpleaños, aniversarios, día del maestro y más.", ...C },
      { nombre: "Manualidades y decoración", desc: "Materiales para crear y decorar.", ...C, ico: "palette" }
    ]}
  ]
};

/* TARJETA DE REGALO — propia de Detalles Kreativos. PENDIENTE: monto, sellos y regalo. */
export const LEALTAD = {
  meta: 10,                     // PENDIENTE
  montoMinimo: 5000,            // PENDIENTE
  modo: "porCompra",
  premio: "Un detalle de regalo",   // PENDIENTE
  qr: true, qrMinutos: 3, esperaMinutos: 120
};

export const FIREBASE = {
  demo: false,               // true = demostración en el navegador · false = Firebase real
  prefijo: "negocios",       // un solo proyecto para todo Ceci's: negocios/<id>/tarjetas…
  config: {
    apiKey: "AIzaSyDxFvgr6sk_e9HBMLP3nb0Kuts4NcvMWAM",
    authDomain: "cecis-cartago.firebaseapp.com",
    projectId: "cecis-cartago",
    storageBucket: "cecis-cartago.firebasestorage.app",
    messagingSenderId: "942252086256",
    appId: "1:942252086256:web:f29579864b014698de4335"
  },
  hostingSite: "cecis-cartago"
};
