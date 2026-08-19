# Sazón al Paso — landing

Landing de una sola página para la venta de almuerzos: menú, pedidos para empresas y contacto
directo por WhatsApp.

**Stack:** React 18 + Vite 5 + Tailwind 3 + Firebase (Firestore, listo para pedidos por
formulario más adelante; por ahora el sitio no lo usa — ver [Firebase](#firebase)).

---

## Arrancar en local

```bash
npm install
npm run dev               # http://localhost:5173
```

## Qué editar primero

Todo el contenido vive en **`src/content/site.js`**. Ahí cambias:

| Dato | Dónde |
|---|---|
| WhatsApp, horario | `brand` |
| Precio del almuerzo y qué incluye cada bandeja | `combo` |
| Texto de pedidos por cantidad para empresas | `companies` |

El número de WhatsApp (`brand.whatsapp`) es al que llegan **todos** los pedidos por ahora: el botón
"Quiero hacer un pedido" y el botón flotante de WhatsApp escriben ahí. Los colores y las
tipografías están en `tailwind.config.js`.

Si quieres usar el logo en PNG en vez de la olla en SVG, pon el archivo en `public/logo.png` y
reemplaza `<Pot />` por `<img src="/logo.png" alt="Sazón al Paso" />` en `Hero.jsx`.

## Firebase

Por ahora el sitio **no** guarda pedidos en Firestore: todo pedido va por WhatsApp
(`src/components/sections/Contact.jsx`). La integración con Firestore sigue en el repo, lista para
cuando se quiera volver a activar un formulario de pedido:

- `src/lib/firebase.js` — carga diferida del SDK y `saveOrder()`, que escribe en la colección
  `pedidos`.
- `firestore.rules` — permiten *crear* pedidos desde el landing y bloquean lectura y edición desde
  el cliente.

Para activarlo:

1. Crea el proyecto en la consola de Firebase y agrega una **app web**. Copia las credenciales a
   un `.env` (mismas claves que lee `src/lib/firebase.js` vía `import.meta.env`).
2. Activa **Firestore Database** en modo producción y publica `firestore.rules`.
3. Conecta un formulario a `saveOrder()` (puedes usar el `git log` para ver la última versión que
   lo tenía conectado).

```bash
npm i -g firebase-tools
firebase login
firebase use --add            # escribe el id de tu proyecto
firebase deploy --only firestore:rules
npm run deploy                # build + deploy de hosting
```

### Google Analytics

El sitio inicia Google Analytics (`initAnalytics()` en `src/main.jsx`) apenas carga la página, para
que las visitas aparezcan en Firebase → **Analytics**. Para activarlo:

1. En la consola de Firebase, ve a **⚙️ Configuración del proyecto → Integrations → Google
   Analytics** y actívalo (crea o vincula una cuenta de Google Analytics).
2. Vuelve a **Configuración del proyecto → General → tus apps → app web** y copia el
   **ID de medición** (`G-XXXXXXXXXX`) que aparece ahí una vez vinculado.
3. Pégalo en `.env` como `VITE_FIREBASE_MEASUREMENT_ID` y vuelve a construir (`npm run build`) o
   reinicia `npm run dev`.

Sin ese valor, `initAnalytics()` no hace nada (no se carga el SDK de Analytics).

### Forma de un pedido en Firestore

```js
{
  nombre: 'Kevin Vargas',
  telefono: '3001234567',
  tipo: 'diario' | 'empresa',
  cantidad: 2,
  zona: 'Parque de la 93',
  direccion: 'Cra. 13 #93-40, portería',
  mensaje: 'Uno sin sopa',
  estado: 'nuevo',
  origen: 'landing',
  creado: <timestamp>
}
```

## Estructura

```
src/
  components/
    Pot.jsx          logo de la marca en SVG
    layout/           Nav, Footer, WhatsappButton
    sections/         Hero, Tray, Companies, Contact
  content/            site.js — todo el texto y los datos
  hooks/              useReveal — animación al hacer scroll
  lib/                firebase.js (SDK real) y firebase.preview.js (mock para la vista previa)
```

## Detalles que ya están resueltos

- El botón de WhatsApp flotante y el CTA "Quiero hacer un pedido" abren wa.me con el número de
  `brand.whatsapp` y un mensaje ya escrito.
- El SDK de Firebase (~430 kB) no se carga en el sitio actual (nada lo importa desde la UI); queda
  disponible para cuando se reconecte un formulario.
- Responsive, navegable con teclado, foco visible y `prefers-reduced-motion` respetado.

## Vista previa sin instalar nada

```bash
npx vite build --config vite.preview.config.js
```

Genera `dist-preview/index.html`: el landing completo en un solo archivo. Sirve para mostrarlo por
WhatsApp o abrirlo en el celular.
