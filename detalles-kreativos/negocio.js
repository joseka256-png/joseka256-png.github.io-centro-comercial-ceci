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
    descripcion: "Librería, bazar y pasamanería; bolsos, billeteras, relojes, maquillaje, perfumería y joyería en Centro Comercial Ceci's, Cartago. Consultá por WhatsApp y sumá sellos con tu tarjeta de regalo.",
    ogTitulo: "Detalles Kreativos · Librería y Bazar",
    ogDescripcion: "Librería, bazar, pasamanería, bolsos, relojes, maquillaje, perfumería y joyería: esos detalles que marcan la diferencia.",
    ogImagen: "img/portada.jpg"
  },

  colores: { primario: "#B5197A", primarioOsc: "#6E1F8F", acento: "#1C9FB0", acentoOsc: "#137A88" },

  hero: {
    etiqueta: "Centro Comercial Ceci's · Cartago",
    tituloScript: "Esos pequeños detalles",
    titulo: "que marcan la diferencia.",
    texto: "Librería, bazar y pasamanería; bolsos, billeteras, relojes, maquillaje, perfumería y joyería. Contanos qué buscás por WhatsApp y te lo tenemos listo.",
    imagen: "img/vitrinas.webp",
    imagenAlt: "Vitrinas con bolsos, joyería, perfumería y maquillaje en Detalles Kreativos",
    badges: [["pencil", "Librería"], ["shopping-bag", "Bolsos y bazar"], ["gem", "Joyería y regalos"]]
  },

  historia: {
    script: "Nosotros",
    titulo: "Librería, bazar y detalles con cariño.",
    parrafos: [
      "Tenemos un amplio catálogo de productos en el área de librería, bazar y pasamanería; así como también tenemos artículos para hombre, mujer, gran variedad de bolsos, billeteras, relojes, maquillaje, perfumería, joyería y todos esos detalles que marcan la diferencia para esa persona especial.",
      "Te esperamos en el Centro Comercial Ceci's, 350 m norte de la Basílica de los Ángeles."
    ],
    imagenes: [["img/fachada.webp", "Fachada de Detalles Kreativos, Librería y Bazar, en Centro Comercial Ceci's"], ["img/pasamaneria.webp", "Pasamanería: cintas de todos los colores en Detalles Kreativos"]],
    stats: [["ico:pencil", "Librería"], ["ico:scissors", "Pasamanería"], ["ico:shopping-bag", "Bazar"], ["ico:award", "Tarjeta de regalo"]]
  },

  menu: {
    nav: "Productos",
    verBoton: "Ver productos →",
    buscarEj: "Buscar (ej. cuaderno, cinta, bolso, perfume)…",
    script: "Lo que vas a encontrar",
    titulo: "Productos",
    notaPrep: "Te lo apartamos en",
    nota: "Tenemos mucha variedad y los precios cambian seguido: <b>consultá disponibilidad y precio por WhatsApp</b> y te lo dejamos listo."
  },

  cta: { titulo: "¿Buscás algo en especial?", texto: "Escribinos por WhatsApp: te decimos si lo tenemos y te lo apartamos." }
};

// Carrusel de fotos (como Mundo Patitas). Afiches de promociones nuevos: { imagen, alt, afiche: true, desde, hasta }.
export const PROMOS = [
  { imagen: "img/logo-ancho.webp", alt: "Detalles Kreativos, Librería y Bazar", afiche: true },
  { imagen: "img/fachada.webp", alt: "Fachada de Detalles Kreativos en Centro Comercial Ceci's", afiche: true },
  { imagen: "img/pasamaneria.webp", alt: "Pasamanería: cintas y listones de todos los colores", afiche: true },
  { imagen: "img/vitrinas.webp", alt: "Bolsos, joyería, perfumería y maquillaje en Detalles Kreativos", afiche: true }
];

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
  horario: [["Lunes a viernes", "9:00 a. m. a 7:00 p. m."], ["Sábado y domingo", "8:00 a. m. a 6:00 p. m."]],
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
  "Pasamanería": [
    { titulo: "Pasamanería y manualidades", ico: "scissors", sub: "Para decorar, envolver y crear", unidad: "unid", platos: [
      { nombre: "Cintas y listones", desc: "Gran variedad de colores, anchos y texturas, por metro o rollo.", ...C },
      { nombre: "Escarchas, pinturas y pegamentos", desc: "Para manualidades y decoración.", ...C, ico: "palette" },
      { nombre: "Papel para envolver y forrar", desc: "Pliegos de colores para regalos y proyectos.", ...C },
      { nombre: "Hilos, lanas y accesorios", desc: "Lo que necesitás para tus manualidades.", ...C }
    ]}
  ],
  "Bazar": [
    { titulo: "Bolsos y accesorios", ico: "shopping-bag", sub: "Para hombre y mujer", unidad: "unid", platos: [
      { nombre: "Bolsos y carteras", desc: "Gran variedad de estilos y tamaños.", ...C },
      { nombre: "Billeteras", desc: "Para hombre y mujer.", ...C, ico: "wallet" },
      { nombre: "Relojes", desc: "Para regalar o para vos.", ...C, ico: "watch" },
      { nombre: "Cosmetiqueras y accesorios", desc: "Detalles prácticos para el día a día.", ...C }
    ]},
    { titulo: "Belleza y joyería", ico: "sparkles", sub: "Esos detalles para esa persona especial", unidad: "unid", platos: [
      { nombre: "Maquillaje", desc: "Labiales, sombras, delineadores y más.", ...C },
      { nombre: "Perfumería", desc: "Perfumes, splash y cremas corporales.", ...C },
      { nombre: "Joyería y bisutería", desc: "Collares, pulseras, aretes y anillos.", ...C, ico: "gem" }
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
  meta: 10,                     // acordado con el cliente (dic 2026)
  montoMinimo: 10000,           // acordado con el cliente (dic 2026)
  modo: "porCompra",
  premio: "Un regalo",          // PENDIENTE: el cliente define el premio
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
