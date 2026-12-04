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
- [ ] Proyecto nuevo (ej. `cecis-cartago`) con la cuenta **iscrtech.apps@gmail.com**.
- [ ] **Firestore Database** → Crear (modo producción, región `nam5` o `us-central`).
- [ ] **Authentication** → Método de acceso → **Correo/contraseña** activado.
- [ ] Configuración del proyecto → Tus apps → **Web** → copiar el `firebaseConfig`.

## 2. Código (lo hace Claude)
- [ ] `FIREBASE.demo = false` y `config` en `fuente/negocios/*/negocio.js`.
- [ ] `node construir.mjs` → genera `firestore.rules`, `firebase.json`, `.firebaserc` en la raíz.
- [ ] Pruebas de reglas en verde (GitHub → Actions → "Pruebas de reglas").

## 3. Publicar
- [ ] `npx firebase-tools login` (cuenta iscrtech.apps) y luego `npx firebase-tools deploy` desde la raíz del repo.

## 4. Personal (Authentication + Firestore)
Crear cada usuario en **Authentication → Agregar usuario**, copiar su **UID** y crear el documento `staff/<UID>`:

| Correo | `staff/<UID>` |
| --- | --- |
| cecis.mundopatitas@gmail.com | `{ nombre: "Caja Mundo Patitas", negocio: "mundo-patitas" }` |
| cecis.deliciasvivi@gmail.com | `{ nombre: "Caja Delicias Vivi", negocio: "delicias-vivi" }` |
| (dueño) | `{ nombre: "Dueño", negocio: "*" }` — ve y administra los dos |

Paneles: `/mundo-patitas/personal` y `/delicias-vivi/personal`.

## 5. Prueba en el local (con el celular)
- [ ] Crear una tarjeta de prueba en cada negocio.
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
