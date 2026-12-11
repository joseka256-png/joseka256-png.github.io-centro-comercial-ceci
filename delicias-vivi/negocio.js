// =========================================================
//  NEGOCIO.JS — Delicias Vivi (dentro de Centro Comercial Ceci's)
//  Después de editar, desde la raíz del repo:  node construir.mjs
//  PENDIENTE = confirmar con el negocio.
// =========================================================

export const NEGOCIO = {
  id: "delicias-vivi",
  nombre: "Delicias Vivi",
  nombreCorto: "Delicias Vivi",
  lema: "Comidas rápidas desde 2016",
  fundado: 2016,
  soporte: "ISCR Tech (iscrtech.com)",
  volver: { texto: "Centro Comercial Ceci's", enlace: "../" },

  // Tipografías libres (OFL): Lobster (script de soda americana) + Anton (rótulo tipo diner, como la pizarra)
  fuentes: {
    archivos: [
      ["Lobster", "fonts/lobster-latin-400-normal.woff2", 400],
      ["Anton", "fonts/anton-latin-400-normal.woff2", 400]
    ],
    titulo: "'Anton'", tituloPeso: 400, tituloEspacio: ".02em",
    script: "'Lobster'", scriptPeso: 400,
    css: ".hero h1{text-transform:uppercase;line-height:1.08}.hero h1 .script{text-transform:none}.titulo h2{text-transform:uppercase}"
  },
  // Tarjeta igual a la del inicio de Ceci's: vino con hamburguesas amarillas
  tarjeta: { estilo: "color", icono: "hamburger", relleno: "#F5B921", colorIcono: "#7A1F1A" },

  seo: {
    titulo: "Delicias Vivi | Comidas rápidas en Centro Comercial Ceci's, Cartago",
    descripcion: "Empanadas, hamburguesas, bocadillos y antojitos desde 2016. Pedí por WhatsApp y sumá sellos con tu tarjeta de cliente frecuente.",
    ogTitulo: "Delicias Vivi · Comidas rápidas desde 2016",
    ogDescripcion: "Empanadas, hamburguesas, bocadillos y antojitos en Centro Comercial Ceci's.",
    ogImagen: "img/portada.jpg"
  },

  colores: { primario: "#7A1F1A", primarioOsc: "#561410", acento: "#E0A00C", acentoOsc: "#B88206" },

  hero: {
    etiqueta: "Desde 2016 · Centro Comercial Ceci's",
    tituloScript: "Antojos",
    titulo: "hechos al momento.",
    texto: "Empanadas, hamburguesas, bocadillos y antojitos para compartir en la plazoleta de Ceci's. Armá tu pedido y pasalo a recoger.",
    imagen: "img/portada.webp",
    imagenAlt: "Plazoleta de Delicias Vivi en Centro Comercial Ceci's",
    badges: [["hamburger", "Hecho al momento"], ["bike", "Servicio express"], ["award", "Cliente frecuente"]]
  },

  historia: {
    script: "Nuestra historia",
    titulo: "Desde 2016 cocinando para Cartago.",
    parrafos: [
      "Delicias Vivi nació en 2016 con una idea sencilla: comida rápida hecha al momento, con sabor de casa y buen precio.",
      "Hoy te esperamos en la plazoleta del Centro Comercial Ceci's, un espacio techado con luces y mesas para compartir en familia o con los compas."
    ],
    imagenes: [["img/local.webp", "Mostrador de Delicias Vivi"], ["img/plazoleta.webp", "Plazoleta de comidas de Ceci's"]],
    stats: [["{anios}", "Años con ustedes"], ["2016", "Desde"], ["ico:award", "Cliente frecuente"]]
  },

  menu: {
    buscarEj: "Buscar en el menú (ej. hamburguesa, chalupa)…",
    script: "Nuestro",
    titulo: "Menú",
    notaPrep: "Todo se prepara al momento · tiempo aprox.",
    nota: "Precios sujetos a cambio sin previo aviso. Agregá productos, tocá <b>Ver pedido</b> y elegí a qué hora pasás a retirarlo."
  },

  cta: { titulo: "¿Ya te dio hambre?", texto: "Armá tu pedido y lo tenemos listo a la hora que elijás." }
};

// Carrusel de fotos (como Mundo Patitas). Cuando el negocio mande afiches de promociones, se agregan aquí
// con { imagen, alt, afiche: true, desde: "AAAA-MM-DD", hasta: "AAAA-MM-DD" } y cuentan como cambio del mes.
export const PROMOS = [
  { imagen: "img/local.webp", alt: "Mostrador de Delicias Vivi", afiche: true },
  { imagen: "img/plazoleta.webp", alt: "Plazoleta de comidas de Centro Comercial Ceci's", afiche: true },
  { imagen: "img/portada.webp", alt: "Plazoleta de Delicias Vivi en Centro Comercial Ceci's", afiche: true }
];

export const MODULOS = { tarjeta: true, granja: false };

export const CONFIG = {
  whatsapp: "50688472461",
  telefonos: ["8847-2461"],
  express: { telefonos: ["7112-3685", "8847-2461"] },   // del afiche del cliente (dic 2026)
  correo: "",
  soporteWhatsapp: "50686901930",   // soporte técnico ISCR Tech (panel del personal)
  tiempoPrep: "15–25 min",
  retiroOpciones: [20, 30, 45],
  retiroMinimo: 20,
  direccion: "Centro Comercial Ceci's, 350 m norte de la Basílica de los Ángeles, Cartago",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Centro+Comercial+Ceci%27s+Cartago+Costa+Rica",
  mapaEmbed: "https://maps.google.com/maps?q=350+norte+Bas%C3%ADlica+de+los+%C3%81ngeles+Cartago+Costa+Rica&z=16&output=embed",
  horario: [["Miércoles, jueves y domingo", "5:00 p. m. a 9:00 p. m."], ["Viernes y sábado", "5:00 p. m. a 10:00 p. m."], ["Lunes y martes", "Cerrado"]],
  pagos: ["Efectivo", "SINPE Móvil", "Tarjeta"]                                   // PENDIENTE
};

/* MENÚ — pizarra del local (dic 2026). El segundo precio es "con papas".
   PENDIENTE: confirmar Hamburguesa Vivi (₡2.100), Chalupitas y el 2.º precio de papas/nachos (puesto como "grande"). */
const U = { unidad: "unid" };
const cp = n => `Con papas ₡${n.toLocaleString("es-CR").replace(/\s|,/g, ".")}`;
const gr = n => `Grande ₡${n.toLocaleString("es-CR").replace(/\s|,/g, ".")}`;
export const MENU = {
  "Hamburguesas": [
    { titulo: "Hamburguesas", ico: "hamburger", sub: "Sola o con papas", ...U, platos: [
      { nombre: "Hamburguesa corriente", precio: 1700, extra: cp(2000) },
      { nombre: "Hamburguesa especial", precio: 2200, extra: cp(2600) },
      { nombre: "Hamburguesa de la abuela", precio: 2800, extra: cp(3200) },
      { nombre: "Hamburguesa súper", precio: 3200, extra: cp(3600) },
      { nombre: "Hamburguesa Vivi", precio: 2100, extra: cp(3300) },
      { nombre: "Hamburguesa de pechuga", precio: 3000, extra: cp(3400) },
      { nombre: "Hamburguesa deluxe", precio: 3000 },
      { nombre: "Torta de carne", precio: 1500 }
    ]}
  ],
  "Empanadas": [
    { titulo: "Empanadas", ico: "sandwich", sub: "Sola o con papas", ...U, platos: [
      { nombre: "Empanada de carne", precio: 1600, extra: cp(1950) },
      { nombre: "Empanada de queso", precio: 1350, extra: cp(1700) },
      { nombre: "Empanada de frijol", precio: 1250, extra: cp(1600) },
      { nombre: "Empanadas arregladas", precio: 2000, extra: cp(2500) }
    ]}
  ],
  "Bocadillos": [
    { titulo: "Bocadillos", ico: "sandwich", sub: "Solos o con papas", ...U, platos: [
      { nombre: "Lápiz", precio: 2800, extra: cp(3200) },
      { nombre: "Club sándwich", precio: 3600 },
      { nombre: "Patacón", precio: 2700 },
      { nombre: "Alitas (4 unidades)", precio: 3500 },
      { nombre: "Aros de cebolla", precio: 1500 },
      { nombre: "Quesadilla", precio: 2500, extra: cp(3000) },
      { nombre: "Burrito", precio: 2500, extra: cp(3000) },
      { nombre: "Chalupa", precio: 2500, extra: cp(3000) },
      { nombre: "Chalupitas", precio: 2000, extra: cp(2500) },
      { nombre: "Taco", precio: 1600, extra: cp(2000) },
      { nombre: "Taco doble", precio: 2000, extra: cp(2650) },
      { nombre: "Perro caliente", precio: 1800 }
    ]}
  ],
  "Papas y antojitos": [
    { titulo: "Papas y antojitos", ico: "flame", ...U, platos: [
      { nombre: "Papas fritas", precio: 1650, extra: gr(2200) },
      { nombre: "Papas supreme", precio: 2200, extra: gr(3200) },
      { nombre: "Salchipapas", precio: 2350, extra: gr(3350) },
      { nombre: "Doraditas", precio: 1500, extra: gr(2100) },
      { nombre: "Nachos", precio: 2200, extra: gr(3200) }
    ]}
  ]
};

/* TARJETA DE CLIENTE FRECUENTE — propia de Delicias Vivi */
export const LEALTAD = {
  meta: 10,                     // acordado con el cliente (dic 2026)
  montoMinimo: 10000,           // acordado con el cliente (dic 2026)
  modo: "porCompra",
  premio: "Un combo de regalo", // PENDIENTE: el cliente define cuál combo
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
