# Checklist de salida a producción — Ceci's

```mermaid
flowchart TD
  A[Crear proyecto Firebase<br/>cuenta iscrtech.apps] --> B[Activar Firestore<br/>y login con correo]
  B --> C[Pasar firebaseConfig a Claude]
  C --> D[demo: false + config<br/>en cada negocio.js]
  D --> E[node construir.mjs]
  E --> F{Pruebas de reglas<br/>en GitHub verdes?}
  F -- No --> D
  F -- Sí --> G[Publicar reglas y hosting<br/>firebase deploy]
  G --> H[Crear usuarios del personal<br/>Authentication + staff/uid]
  H --> I[Probar en el local:<br/>QR, sello, canje en cada negocio]
  I --> J[Conectar el dominio]
  J --> K((En producción))
```

## 1. Firebase (lo hace José en la consola)
- [x] Proyecto **`cecis-cartago`** en la cuenta **iscrtech.apps@gmail.com** (Gemini y Analytics desactivados).
- [x] **Firestore** creado (modo producción, `nam5`).
- [x] **Authentication**: correo/contraseña activado.
- [x] App web `cecis-web` registrada; `firebaseConfig` en cada `negocio.js`.

## 2. Código (lo hace Claude)
- [x] `FIREBASE.demo = false` y `config` en `fuente/negocios/*/negocio.js`.
- [x] `node construir.mjs` → genera `firestore.rules`, `firebase.json`, `.firebaserc` en la raíz.
- [x] Pruebas de reglas en verde (GitHub → Actions → "Pruebas de reglas").

## 3. Publicar
- [x] Reglas publicadas desde la consola (4 dic 2026) y probadas en vivo.
- [x] Firebase Hosting activado (sitio `cecis-cartago.web.app`).
- [x] Dominio `centrocomercialcecis.com` (Namecheap, cuenta de José) conectado: A `199.36.158.100`, TXT `hosting-site=cecis-cartago`, CNAME `www` → `cecis-cartago.web.app.`; `www` redirige al dominio raíz; ambos en dominios autorizados de Auth.
- [x] Deploy automático: cada push a `main` publica con `.github/workflows/deploy.yml`, sin llaves.
  - Cuenta de servicio `github-deploy@cecis-cartago.iam.gserviceaccount.com` (roles: Administrador de Firebase Hosting, Consumidor de Service Usage).
  - Federación de identidades: grupo y proveedor `github-actions`, solo para el repo `joseka256-png/joseka256-png.github.io-centro-comercial-ceci`.
  - ⚠️ Si se cambia el nombre del repo, hay que actualizar la condición del proveedor y el acceso de la cuenta de servicio.

## 4. Personal (Authentication + Firestore)
Crear cada usuario en **Authentication → Agregar usuario**, copiar su **UID** y crear el documento `staff/<UID>`:

| Correo | `staff/<UID>` |
| --- | --- |
| ✅ cecis.mundopatitas@gmail.com | `staff/WRbn9kflNYRak2k9eaQZPSUI3r62` `{ nombre: "Caja Mundo Patitas", negocio: "mundo-patitas" }` |
| ✅ cecis.deliciasvivi@gmail.com | `staff/KXqZyvWFUte2E3276TwS7f5P3602` `{ nombre: "Caja Delicias Vivi", negocio: "delicias-vivi" }` |
| ✅ detalleskreativoscartago@gmail.com | `staff/l9kwam5Ti6M4YJ3lZvWoAaArNLa2` `{ nombre: "Caja Detalles Kreativos", negocio: "detalles-kreativos" }` |
| (dueño, más adelante) | `{ nombre: "Dueño", negocio: "*" }` — ve y administra los dos |

Paneles: `/mundo-patitas/personal` y `/delicias-vivi/personal`.

## 5. Prueba en el local (con el celular)
- [x] Tarjeta de prueba creada en Mundo Patitas (88887777, "Prueba ISCR"); no aparece en Delicias Vivi ✅.
- [ ] Generar un QR en el panel y escanearlo: suma el sello.
- [ ] Verificar que la caja de Mundo Patitas **no** encuentra la tarjeta de Delicias Vivi.
- [ ] Canjear un premio y borrar la tarjeta de prueba (solicitud de borrado).
- [ ] Pedido por WhatsApp desde el carrito llega al número correcto.

## 6. Dominio
- [ ] Firebase Hosting → Agregar dominio personalizado → registros DNS en el proveedor del dominio.

## Pendientes de datos (no bloquean la salida)
- Mundo Patitas: productos para perro; marca de las bolsas de 1,8 kg; "Salsa de carne"; Ownat.
- Delicias Vivi: confirmar Hamburguesa Vivi ₡2.100, "Chalupitas" y si el 2.º precio de papas/nachos es "grande"; precio de los dedos de mozzarella.
- Ceci's: horario, formas de pago, capacidad del salón, los 2 locales de publicidad, reglas de sellos y premios.
