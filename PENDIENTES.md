# Pendientes — Centro Comercial Ceci's (entrega 5 dic 2026)

```mermaid
flowchart LR
  A[Datos del cliente] --> B[Actualizar negocio.js / datos.js]
  B --> C[node construir.mjs + pruebas]
  C --> D[Push a main]
  D --> E[Deploy automático a Firebase Hosting]
  E --> F[Dominio propio con SSL]
  F --> G((Entrega al cliente))
  H[Dominio comprado] --> F
```

## 1. Para salir HOY a producción (bloquean la entrega)

| # | Qué | Quién | Estado |
|---|---|---|---|
| 1 | Comprar el dominio: `centrocomercialcecis.com` (Namecheap, vence 7 dic 2027) | José | ✅ |
| 2 | Deploy automático a Firebase Hosting (GitHub Actions, sin llaves) — en línea en `cecis-cartago.web.app` | Claude | ✅ |
| 3 | Conectar el dominio: DNS en Namecheap (A 199.36.158.100, TXT hosting-site=cecis-cartago, CNAME www → cecis-cartago.web.app), `www` redirige al dominio, ambos autorizados en Auth. Falta que Firebase emita el SSL | Claude | ⏳ SSL |
| 4 | Borrar tarjetas de prueba (8888-7777 y las que se crearon en las pruebas) | Claude, con permiso de José | ⏳ |
| 5 | Prueba final en el dominio: inicio, 3 páginas, 3 paneles, QR | José + Claude | ⏳ |
| — | Proyecto Firebase, reglas, 3 usuarios del personal (incluye Detalles Kreativos) | ✅ listo | ✅ |

## 2. Datos que faltan del cliente (no bloquean: hoy salen como "Por confirmar")

### Centro Comercial Ceci's
- [ ] Horario del centro comercial.
- [ ] Formas de pago (hoy: efectivo, SINPE, tarjeta).
- [ ] Salón de eventos: capacidad, qué incluye, más fotos de eventos.
- [ ] Logo del centro comercial (si tiene).
- [ ] Redes sociales (Facebook / Instagram).
- [ ] Espacio publicitario 2: nombre, logo y WhatsApp del negocio.
- [ ] Primer evento para la sección Eventos (afiche, fecha, hora, lugar).

### Mundo Patitas
- [ ] Productos para **perro** con precios (archivo Excel, no foto).
- [ ] Marca de las bolsas de 1,8 kg (pollo y salmón / pollo y arroz).
- [ ] Producto "Salsa de carne": marca y presentación. Productos Ownat.
- [ ] Horario propio (si es distinto al del centro).
- [ ] Tarjeta: monto mínimo (hoy ₡10.000), sellos (hoy 10) y premio.

### Delicias Vivi
- [ ] Confirmar Hamburguesa Vivi **₡2.100** (con papas ₡3.300).
- [ ] Confirmar nombre "Chalupitas".
- [ ] Papas, supreme, salchipapas, doraditas y nachos: ¿el 2.º precio es "grande"?
- [ ] Precio de los dedos de mozzarella (no tenía precio en la pizarra).
- [ ] 2 o 3 fotos de platos.
- [ ] Horario.
- [ ] Tarjeta: monto mínimo (hoy ₡5.000), sellos (hoy 8) y premio (hoy hamburguesa).

### Detalles Kreativos
- [ ] **Logo completo** (el actual está cortado), ideal PNG sin fondo.
- [ ] 3 a 5 fotos del local y productos.
- [ ] Confirmar categorías de la vitrina y servicios (fotocopias, impresiones, envoltura de regalo…).
- [ ] Horario y formas de pago.
- [ ] Tarjeta: monto mínimo (hoy ₡5.000), sellos (hoy 10) y regalo.
- [ ] Redes sociales.

### Contrato
- [ ] Razón social, cédula jurídica, representante y correo del cliente (se llenan en `contrato/datos.local.js`, no en el repo).
- [ ] Firma.

## 3. Después de la entrega
- [ ] Plan Blaze + alerta de presupuesto de $5 (José).
- [ ] Usuario del dueño (`negocio: "*"`) cuando lo pida.
- [ ] Redirigir el GitHub Pages viejo al dominio nuevo.
