<div align="left">
  <h1>
    <img src="./assets/favicon.svg" alt="Logo SaviIcons" width="40" height="40" align="absmiddle" />
    SaviIcons
  </h1>
</div>

✨ **Librería modular multi-estilo de iconos SVG** listos para copiar, descargar de forma individual o exportar como Sprite SVG por estilo. Construida con **HTML, CSS y Vanilla JavaScript**, sin dependencias pesadas.

![Vista principal de SaviIcons](./screenshots/01-vista-principal.png)

---

## 🎯 ¿Qué incluye?

Actualmente **SaviIcons** cuenta con **96 iconos SVG** en estilo **Cute** (paleta pastel y trazo `#5c4742`, optimizados en `viewBox="0 0 64 64"`), organizados en **6 categorías**:

- 🛒 **Tienda (20 iconos):** carritos, canastas, bolsas, caja registradora, ticket, tarjeta, etiquetas y más.
- 📦 **Inventario (20 iconos):** cajas, código de barras, QR, escáner, anaquel, almacén, camión de entrega y gráficas.
- 📄 **Documentos (10 iconos):** PDF, Word, Excel, presentación, nota adhesiva, carpeta, ZIP, nube y enlace.
- 💻 **Dispositivos (10 iconos):** laptop, celular, tablet, monitor, impresora, USB y acciones de archivo.
- ⚙️ **Acciones y App (20 iconos):** dashboard, editar, exportar, importar, cámara, WhatsApp, correo, calendario y seguridad.
- 🌐 **Redes Sociales (16 iconos):** Facebook, Instagram, TikTok, YouTube, X, Telegram, Messenger, LinkedIn, GitHub, Discord, Pinterest, Twitch, Spotify, Threads, Reddit y Sitio Web.

![Filtros por estilo, categoría y buscador](./screenshots/02-filtros-busqueda.png)

---

## 🚀 Características principales

- 🎨 **Arquitectura multi-estilo:** estructura pensada para agregar fácilmente nuevos estilos (`outline`, `duotone`, `pixel`, etc.) compartiendo las mismas categorías sin conflictos de `id`.
- ⬇️ **Descarga individual rápida:** cada tarjeta incluye un botón directo al pasar el cursor para descargar `<estilo>-<id>.svg`.
- 🪟 **Modal de vista previa y código:** previsualiza el icono en grande, copia el código SVG completo, copia el snippet `<use>` para sprites o descarga el `.svg`.
- 🎚️ **Control de tamaño en vivo:** deslizador de `32px` a `96px` para probar cómo se ven los iconos antes de usarlos.
- ⚙️ **Control de sprites desde JSON:** activa o desactiva la descarga de sprites de forma global o por estilo editando `data/config.json`.

![Modal de vista previa con código SVG y descarga](./screenshots/03-modal-preview.png)

---

## 📁 Estructura del proyecto

```text
SaviIcons/
├── index.html
├── README.md
├── LICENSE
├── assets/
│   └── favicon.svg
├── css/
│   ├── main.css
│   ├── grid.css
│   └── modal.css
├── js/
│   ├── app.js
│   ├── renderer.js
│   └── export.js
├── data/
│   ├── config.json
│   ├── icons-index.js
│   └── styles/
│       └── cute/
│           ├── tienda.js
│           ├── inventario.js
│           ├── documentos.js
│           ├── dispositivos.js
│           ├── acciones.js
│           └── redes.js
└── screenshots/
    ├── 01-vista-principal.png
    ├── 02-filtros-busqueda.png
    ├── 03-modal-preview.png
    └── 04-descarga-sprite.png