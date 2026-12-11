// =========================================================
//  NEGOCIO.JS — Mundo Patitas (dentro de Centro Comercial Ceci's)
//  Después de editar, desde la raíz del repo:  node construir.mjs
//  PENDIENTE = confirmar con el negocio.
// =========================================================

export const NEGOCIO = {
  id: "mundo-patitas",
  nombre: "Mundo Patitas",
  nombreCorto: "Mundo Patitas",
  lema: "Todo para tu perro y tu gato",
  fundado: null,
  soporte: "ISCR Tech (iscrtech.com)",
  volver: { texto: "Centro Comercial Ceci's", enlace: "../" },

  // Tipografías libres (OFL): Fredoka redondeada, estilo marcas de alimento para mascotas
  fuentes: {
    archivos: [
      ["Fredoka", "fonts/fredoka-latin-400-normal.woff2", 400],
      ["Fredoka", "fonts/fredoka-latin-600-normal.woff2", 600],
      ["Fredoka", "fonts/fredoka-latin-700-normal.woff2", 700],
      ["Nunito", "fonts/nunito-latin-400-normal.woff2", 400],
      ["Nunito", "fonts/nunito-latin-600-normal.woff2", 600],
      ["Nunito", "fonts/nunito-latin-700-normal.woff2", 700],
      ["Nunito", "fonts/nunito-latin-800-normal.woff2", 800]
    ],
    titulo: "'Fredoka'", tituloPeso: 700, tituloEspacio: "0",
    script: "'Fredoka'", scriptPeso: 600,
    texto: "'Nunito'"
  },
  // Tarjeta igual a la del inicio de Ceci's: turquesa con patitas
  tarjeta: { estilo: "color", icono: "paw-print" },

  seo: {
    titulo: "Mundo Patitas | Tienda de mascotas en Centro Comercial Ceci's, Cartago",
    descripcion: "Alimento NutriSource, arena, snacks, juguetes y accesorios para perros y gatos. Pedí por WhatsApp y sumá sellos con tu tarjeta de cliente frecuente.",
    ogTitulo: "Mundo Patitas · Tienda de mascotas",
    ogDescripcion: "Alimento de calidad y accesorios para tu mascota, en Centro Comercial Ceci's.",
    ogImagen: "img/portada.jpg"
  },

  colores: { primario: "#1A9BA1", primarioOsc: "#127379", acento: "#E4672B", acentoOsc: "#C24F17" },

  hero: {
    etiqueta: "Centro Comercial Ceci's · Cartago",
    tituloScript: "Porque ellos",
    titulo: "también merecen lo mejor.",
    texto: "Alimento de calidad, arena, snacks, juguetes y accesorios para perros y gatos. Armá tu pedido y pasalo a recoger.",
    imagen: "img/portada.webp",
    imagenAlt: "Interior de la tienda Mundo Patitas",
    badges: [["paw-print", "Perros y gatos"], ["award", "Cliente frecuente"]]
  },

  historia: {
    script: "Nosotros",
    titulo: "Una tienda hecha para consentir a tu mascota.",
    parrafos: [
      "En Mundo Patitas encontrás lo que tu perro o tu gato necesita, en un solo lugar: alimento para cada etapa, arena, premios, collares, pecheras, juguetes y artículos de higiene.",
      "Somos distribuidores de NutriSource, alimento de alta calidad con opciones para cachorros, adultos, razas grandes, control de peso y fórmulas sin granos."
    ],
    imagenes: [["img/tienda.webp", "Estantes de alimento y accesorios"], ["img/tienda-2.webp", "Arena, alimento y snacks +Q Pets en la tienda"]],
    stats: [["ico:paw-print", "Perros y gatos"], ["NutriSource", "Distribuidores"], ["ico:award", "Cliente frecuente"]]
  },

  menu: {
    nav: "Productos",
    verBoton: "Ver productos →",
    buscarEj: "Buscar producto (ej. Felix, arena, NutriSource)…",
    script: "Nuestros",
    titulo: "Productos",
    notaPrep: "Lo alistamos en",
    nota: "Precios sujetos a cambio sin previo aviso y según existencias. Agregá productos, tocá <b>Ver pedido</b> y elegí a qué hora pasás a retirarlo."
  },

  cta: { titulo: "¿Ya sabés qué necesita tu mascota?", texto: "Armá tu pedido y lo tenemos listo cuando pasés." }
};

// Slider debajo del header (afiche: true = arte completo, sin texto encima)
export const PROMOS = [
  { imagen: "img/nutrisource.webp", alt: "NutriSource: nutrición de calidad para una vida mejor", afiche: true },
  { imagen: "img/qpets-snacks.webp", alt: "+Q Pets: snacks y premios naturales para consentir a tu mascota", afiche: true }
];

export const MODULOS = { tarjeta: true, granja: false };

export const CONFIG = {
  whatsapp: "50688807387",
  telefonos: ["8880-7387"],
  correo: "",
  soporteWhatsapp: "50686901930",   // soporte técnico ISCR Tech (panel del personal)
  tiempoPrep: "10–20 min",
  retiroOpciones: [20, 30, 60],
  retiroMinimo: 20,
  notaPedido: "Nota para la tienda",
  notaPedidoEj: "Ej: para gato adulto, ¿tienen otro sabor?…",
  direccion: "Centro Comercial Ceci's, 350 m norte de la Basílica de los Ángeles, Cartago",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Centro+Comercial+Ceci%27s+Cartago+Costa+Rica",
  mapaEmbed: "https://maps.google.com/maps?q=350+norte+Bas%C3%ADlica+de+los+%C3%81ngeles+Cartago+Costa+Rica&z=16&output=embed",
  horario: [["Lunes a viernes", "9:00 a. m. a 7:00 p. m."], ["Sábado y domingo", "8:00 a. m. a 6:00 p. m."]],
  pagos: ["Efectivo", "SINPE Móvil", "Tarjeta"]                                   // PENDIENTE
};

/* MENÚ — precios de la lista de Mundo Patitas (dic 2026). Por ahora solo gatos.
   PENDIENTE: productos para perro y la marca de las bolsas de 1,8 kg. */
const U = { unidad: "unid" };
export const MENU = {
  "Alimento seco": [
    { titulo: "NutriSource gato", ico: "paw-print", ...U, platos: [
      { nombre: "NutriSource Pollo y arroz 5,4 kg", precio: 28750 },
      { nombre: "NutriSource Pollo y arroz (por kilo)", precio: 5400, unidad: "kg", opciones: [1, 2] },
      { nombre: "NutriSource Pollo y salmón 5,4 kg", precio: 30900 },
      { nombre: "NutriSource Pollo y salmón (por kilo)", precio: 5750, unidad: "kg", opciones: [1, 2] }
    ]},
    { titulo: "1st Choice gato", ico: "paw-print", ...U, platos: [
      { nombre: "1st Choice Skin & Coat salmón adulto 2,72 kg", precio: 15800 },
      { nombre: "1st Choice Vitalidad interna pollo adulto 2,72 kg", precio: 12400 },
      { nombre: "1st Choice Kitten pollo Healthy Start 2,72 kg", precio: 15100 }
    ]},
    { titulo: "Bolsas de 1,8 kg", ico: "package", ...U, platos: [
      { nombre: "Pollo y salmón 1,8 kg", precio: 11300 },
      { nombre: "Pollo y arroz 1,8 kg", precio: 10800 }
    ]},
    { titulo: "Gati Mar y Tierra", ico: "fish", sub: "A granel o en saco", ...U, platos: [
      { nombre: "Gati Mar y Tierra (por kilo)", precio: 2500, unidad: "kg", opciones: [0.5, 1, 2] },
      { nombre: "Gati Mar y Tierra saco 8 kg", precio: 18500 }
    ]}
  ],
  "Alimento húmedo": [
    { titulo: "Felix pouch azul", ico: "fish", ...U, platos: [
      { nombre: "Felix pouch Carne", precio: 775 },
      { nombre: "Felix pouch Salmón y sardina", precio: 775 },
      { nombre: "Felix pouch Pollo", precio: 775 },
      { nombre: "Felix pouch Salmón", precio: 775 },
      { nombre: "Felix pouch Pescado blanco", precio: 775 }
    ]},
    { titulo: "Felix pouch morado", ico: "fish", ...U, platos: [
      { nombre: "Felix pouch Parrillada mixta", precio: 750 },
      { nombre: "Felix pouch Pavo", precio: 750 },
      { nombre: "Felix pouch Salmón (morado)", precio: 750 }
    ]},
    { titulo: "Latas", ico: "package", ...U, platos: [
      { nombre: "Lata Felix Salmón 156 g", precio: 1300 },
      { nombre: "Lata Pink Pollo e hígado 175 g", precio: 1750 },
      { nombre: "Lata Pink Salmón y pato 175 g", precio: 1750 }
    ]},
    { titulo: "Keyf Paté Mousse 100 g", ico: "paw-print", ...U, platos: [
      { nombre: "Keyf Mousse Kitten pollo", precio: 800 },
      { nombre: "Keyf Mousse Pollo adulto", precio: 800 },
      { nombre: "Keyf Mousse Atún adulto", precio: 800 },
      { nombre: "Keyf Mousse Pollo y salmón adulto", precio: 800 },
      { nombre: "Keyf Mousse Pollo y camarón", precio: 800 }
    ]},
    { titulo: "Keyf Kitten Pure 100 g", ico: "paw-print", ...U, platos: [
      { nombre: "Keyf Kitten Pure Leche de pollo y cabra", precio: 800 },
      { nombre: "Keyf Kitten Pure Salmón y huevas de pescado", precio: 800 },
      { nombre: "Keyf Kitten Pure Pollo y camarón", precio: 800 },
      { nombre: "Keyf Kitten Pure Atún y bacalao", precio: 800 },
      { nombre: "Keyf Kitten Pure Pollo y hierbas", precio: 800 },
      { nombre: "Keyf Kitten Pure Calabaza y pollo", precio: 800 }
    ]},
    { titulo: "Waldo Soups 43,9 g", ico: "cup-soda", ...U, platos: [
      { nombre: "Waldo Soup Atún", precio: 500 },
      { nombre: "Waldo Soup Pollo", precio: 500 },
      { nombre: "Waldo Soup Salmón", precio: 500 }
    ]}
  ],
  "Snacks": [
    { titulo: "Creamy Treats", ico: "gift", ...U, platos: [
      { nombre: "Creamy Treats Pollo y atún", precio: 1300 },
      { nombre: "Creamy Treats Almejas", precio: 1300 },
      { nombre: "Creamy Treats Atún", precio: 1300 },
      { nombre: "Creamy Treats Pollo", precio: 1300 },
      { nombre: "Creamy Treats Mixto", precio: 1300 },
      { nombre: "Creamy Treats Pescado", precio: 1300 }
    ]},
    { titulo: "Más premios", ico: "gift", ...U, platos: [
      { nombre: "+Q Pets Hígado de cerdo 100 g", precio: 2550 },
      { nombre: "Salsa de carne", precio: 3520 }
    ]}
  ],
  "Arena": [
    { titulo: "Arena para gato", ico: "package", ...U, platos: [
      { nombre: "Arena a granel (por kilo)", precio: 600, unidad: "kg", opciones: [1, 2] },
      { nombre: "Arena aroma lavanda 5 kg", precio: 4375 },
      { nombre: "Arena aroma manzana 5 kg", precio: 4375 },
      { nombre: "Arena aroma limón 5 kg", precio: 4375 },
      { nombre: "Arena Neo Clean Advance 4,15 kg", precio: 2750 },
      { nombre: "Premium Cat Litter 10 kg", precio: 9200 },
      { nombre: "Saco de arena Canadá 18 kg", precio: 16150 }
    ]}
  ],
  "Accesorios": [
    { titulo: "Higiene y accesorios", ico: "store", ...U, platos: [
      { nombre: "Shampoo para gato +Q Pets", precio: 4925 },
      { nombre: "Toallitas húmedas Cat", precio: 1000 },
      { nombre: "Arenero para gato", precio: 4200 },
      { nombre: "Rascador (2 pack)", precio: 6000 },
      { nombre: "Rascador AFP Cat Runway Scratcher", precio: 17900 },
      { nombre: "Repuesto Pawise para rascador (2 pack)", precio: 4000 },
      { nombre: "Juguetes", precio: "₡1.000 – ₡3.000", desc: "Varios modelos. Preguntá por WhatsApp.", sinPedido: true }
    ]}
  ]
};

/* TARJETA DE CLIENTE FRECUENTE — propia de Mundo Patitas */
export const LEALTAD = {
  meta: 10,                     // acordado con el cliente (dic 2026)
  montoMinimo: 10000,           // acordado con el cliente (dic 2026)
  modo: "porCompra",
  premio: "Un regalo",          // PENDIENTE: el cliente define el premio
  qr: true, qrMinutos: 3, esperaMinutos: 120
};

/* FIREBASE — demo: true guarda en el navegador (propuesta).
   Producción: un proyecto Firebase para todo Ceci's, con los datos de
   cada negocio separados y su propio personal (ver README). */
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
