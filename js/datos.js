// =========================================================
//  DATOS.JS — único archivo que se edita para cambiar textos,
//  teléfonos, negocios y la tarjeta de cliente frecuente.
//  Cliente: Centro Comercial Ceci's (Cartago) · ISCR Tech
//  Todo lo que dice PENDIENTE hay que confirmarlo con el cliente.
// =========================================================

export const CENTRO = {
  nombre: "Centro Comercial Ceci's",
  nombreCorto: "Ceci's",
  lema: "Comida, mascotas y buenos ratos, a pasos de la Basílica.",
  telefono: "8847-2461",
  whatsapp: "50688472461",
  direccion: "350 m norte de la Basílica de Nuestra Señora de los Ángeles, Cartago",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Centro+Comercial+Ceci%27s+Cartago+Costa+Rica",
  mapaEmbed: "https://maps.google.com/maps?q=350+norte+Bas%C3%ADlica+de+los+%C3%81ngeles+Cartago+Costa+Rica&z=16&output=embed",
  horario: [                                  // PENDIENTE: confirmar horario real
    ["Lunes a sábado", "Por confirmar"],
    ["Domingo", "Por confirmar"]
  ],
  pagos: ["Efectivo", "SINPE Móvil", "Tarjeta"]  // PENDIENTE: confirmar
};

// =========================================================
//  NEGOCIOS
//  tarjeta: true  → usa la tarjeta de cliente frecuente
//  tipo: "publicidad" → espacio solo de anuncio (sin tarjeta)
// =========================================================
export const NEGOCIOS = [
  {
    id: "mundo-patitas",
    nombre: "Mundo Patitas",
    categoria: "Tienda de mascotas",
    logo: "assets/img/logo-mundo-patitas.webp",
    foto: "assets/img/mundo-patitas-tienda.webp",
    promo: "assets/img/nutrisource-promo.webp",
    color: "#1FA6AC", colorOsc: "#127C82", colorSuave: "#E3F6F6",
    telefono: "8880-7387",
    whatsapp: "50688807387",
    descripcion: "Todo para perros y gatos: alimento de calidad, arena, snacks, juguetes y accesorios. Distribuidores de NutriSource.",
    destacados: ["Alimento NutriSource", "Felix y Keyf", "Arena para gato", "Creamy Treats", "Rascadores", "Higiene y cuidado"],
    verPagina: "Ver productos y pedir",
    tarjeta: true, tarjetaClase: "patitas", tarjetaIcono: "pata"
  },
  {
    id: "delicias-vivi",
    nombre: "Delicias Vivi",
    categoria: "Comidas rápidas · desde 2016",
    logo: "assets/img/logo-delicias-vivi.webp",
    foto: "assets/img/delicias-vivi-local.webp",
    color: "#7A1F1A", colorOsc: "#561410", colorSuave: "#FFF3D6", acento: "#F5B921",
    telefono: "8847-2461",
    whatsapp: "50688472461",
    descripcion: "Empanadas, hamburguesas, bocadillos y antojitos para compartir en la plazoleta de Ceci's.",
    destacados: ["Hamburguesas", "Empanadas", "Chalupas y burritos", "Salchipapas", "Nachos", "Papas supreme"],
    verPagina: "Ver menú y pedir",
    tarjeta: true, tarjetaClase: "vivi", tarjetaIcono: "burger"
  },
  {
    id: "detalles-kreativos",
    nombre: "Detalles Kreativos",
    categoria: "Librería y Bazar",
    logo: "assets/img/logo-detalles-kreativos-2.webp",
    foto: "assets/img/detalles-kreativos-fachada.webp",
    color: "#B5197A", colorOsc: "#6E1F8F", colorSuave: "#FCE4F2",
    telefono: "8497-3177",
    whatsapp: "50684973177",
    descripcion: "Amplio catálogo de librería, bazar y pasamanería; bolsos, billeteras, relojes, maquillaje, perfumería, joyería y esos detalles que marcan la diferencia para esa persona especial.",
    destacados: ["Librería", "Pasamanería", "Bolsos y billeteras", "Relojes", "Maquillaje y perfumería", "Joyería"],
    verPagina: "Ver productos y consultar",
    tarjeta: true, tarjetaClase: "kreativos", tarjetaIcono: "regalo"
  },
  {
    id: "espacio-2",
    tipo: "publicidad",
    nombre: "Próximamente",                   // PENDIENTE: nombre del negocio
    categoria: "Espacio publicitario",
    descripcion: "Un negocio más del centro comercial se suma muy pronto."
  }
];

// =========================================================
//  TARJETA DE CLIENTE FRECUENTE (por negocio)
//  PENDIENTE: monto mínimo, meta de sellos y premio con cada dueño.
// =========================================================
export const LEALTAD = {
  "mundo-patitas": { meta: 10, montoMinimo: 10000, premio: "Un snack o juguete de regalo" },
  "delicias-vivi": { meta: 8,  montoMinimo: 5000,  premio: "Una hamburguesa gratis" },
  "detalles-kreativos": { meta: 10, montoMinimo: 5000, premio: "Un detalle de regalo" }
};

// =========================================================
//  EVENTOS — publicidad de la próxima actividad en Ceci's.
//  Cada evento cuenta como uno de los 16 cambios del mes (no acumulables).
//  Se muestra desde "desde" hasta "hasta" (AAAA-MM-DD) y se oculta solo.
//  imagen: subir el afiche a assets/img/eventos/ (vertical u horizontal).
//  Si no hay eventos vigentes, la sección muestra "Muy pronto".
//  Ejemplo:
//  { titulo: "Feria navideña", fecha: "2026-12-20", hora: "10 a.m. a 6 p.m.",
//    lugar: "Plazoleta de Ceci's", texto: "Ventas, música y actividades para niños.",
//    imagen: "assets/img/eventos/feria-navidena.webp", desde: "2026-12-05", hasta: "2026-12-20" }
// =========================================================
export const EVENTOS = [];

// =========================================================
//  SALÓN DE EVENTOS CECI
// =========================================================
export const SALON = {
  nombre: "Salón de Eventos Ceci",
  foto: "assets/img/salon-eventos.webp",
  texto: "Un espacio techado, decorado y listo para celebrar: cumpleaños, baby showers, bautizos, primeras comuniones, reuniones familiares y de empresa.",
  incluye: ["Mesas y sillas", "Decoración de telas", "Jardín vertical para fotos", "Área techada"],   // PENDIENTE: confirmar
  capacidad: "Por confirmar",                 // PENDIENTE
  whatsapp: "50688472461",
  // Formulario de reserva: arma el mensaje y lo abre en el WhatsApp del centro comercial (no guarda datos).
  reserva: {
    tiposEvento: ["Cumpleaños", "Baby shower", "Bautizo", "Primera comunión", "Boda o aniversario", "Reunión familiar", "Actividad de empresa", "Otro"],
    extras: ["Comida de Delicias Vivi", "Decoración", "Sonido o música", "Pastel o mesa de postres"]
  }
};
