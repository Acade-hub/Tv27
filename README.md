# TV Ecuador en Vivo

Aplicación web multipágina para explorar y reproducir canales de televisión de Ecuador.

## Estructura del proyecto
- `index.html` — Reproductor principal en vivo (soporta HLS `.m3u8` con `hls.js`).
- `canales.html` — Directorio completo de canales en cuadrícula.
- `agregar.html` — Formulario para agregar, eliminar o restaurar canales personalizados (`localStorage`).
- `acerca.html` — Información y guía del proyecto.
- `css/styles.css` — Estilos globales en modo oscuro responsivo.
- `js/channels.js` — Base de datos inicial de canales y funciones de almacenamiento.

## Cómo usar
1. Descomprime el archivo `.zip`.
2. Abre `index.html` en tu navegador (o súbelo a cualquier hosting estático como GitHub Pages, Netlify o Vercel).
