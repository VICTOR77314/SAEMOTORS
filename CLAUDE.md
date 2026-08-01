# SAE Motors — Landing page

Sitio estático (HTML + CSS + JS vanilla, sin build ni dependencias) para una automotriz revendedora de autos usados en Temuco, Chile. No hay `package.json` ni paso de build: lo que está en la carpeta es exactamente lo que se sirve.

**Estado del deploy:** por ahora es solo desarrollo local. El destino de publicación futuro es **Cloudflare Pages** (aún no configurado). El proyecto tuvo previamente un deploy en Netlify que fue removido a propósito (carpeta `.netlify/` eliminada) — no volver a agregar configuración de Netlify.

## Estructura

- `index.html` / `script.js` — landing principal (hero, catálogo, vende tu auto, parte de pago, confianza, sobre nosotros, ubicación, contacto, footer, widget flotante de WhatsApp).
- `honda-ridgeline.html` / `ridgeline.js` — ficha de detalle de un vehículo específico (galería de fotos, specs). Es la única ficha de detalle que existe hoy.
- `style.css` — hoja de estilos única, compartida por ambas páginas. Variables de marca en `:root` (`--accent: #12A5D8`, tipografías Manrope + Saira Condensed vía Google Fonts).
- `assets/` — imágenes y videos. `assets/catalogo/` tiene las fotos de los autos del catálogo (ver nota de licencias abajo).
- `SAE Motors Landing - standalone.html` — **no es parte del sitio**. Es un export "bundled" autocontenido (probablemente generado para preview/descarga offline). No editar como si fuera el sitio real.
- `info.txt` — vacío.

## Catálogo de autos

Los autos del catálogo viven como datos hardcodeados en el array `CARS` dentro de `script.js` (no hay CMS ni backend). Para agregar/editar un auto se edita ese array directamente:

```js
{ name, type, year, km, trans, priceNum, tag, img: 'assets/...png' | null }
```

- Si `img` es `null`, la tarjeta muestra un placeholder rayado con el nombre del auto en vez de foto (`.image-slot`).
- Si el auto tiene `images: [...]` (array), la foto de la tarjeta rota automáticamente cada 2.8s (carrusel simple con `setInterval`).
- Si el auto tiene `detailPage`, la tarjeta enlaza a esa página de ficha (hoy solo `honda-ridgeline.html`). Para un auto nuevo con ficha propia habría que duplicar el patrón de `honda-ridgeline.html` + `ridgeline.js` con un nuevo HTML.
- `CAR_TYPES` (el filtro "Tipo de vehículo") se genera automáticamente a partir de los `type` presentes en `CARS` — no hace falta tocarlo a mano.

## Fotos del catálogo — son mockup, no inventario real

Todas las fotos de `assets/catalogo/` (Toyota Yaris, Hyundai Tucson, Chevrolet Sail, Kia Sportage, Nissan Versa, Mazda CX-5) y las de `assets/vende-tu-auto.jpg` / `assets/sobre-nosotros.jpg` son fotos de stock de terceros (Wikimedia Commons con licencia libre para las de autos; Unsplash/Pexels, licencia libre sin atribución requerida, para las otras dos) bajadas para que el sitio se vea completo en una demo con el cliente. **No son fotos de autos reales del inventario de SAE Motors ni del equipo/local real.** Antes de publicar el sitio de verdad hay que reemplazarlas por fotos propias — no reutilizar estas imágenes en producción sin revisar licencias con más cuidado.

Solo la Honda Ridgeline (`assets/ridgeline/`) tiene fotos reales del vehículo.

## Estado conocido / pendientes

**Formulario de contacto no envía nada de verdad:** `#contact-form` en `index.html` solo hace `preventDefault()` y muestra un estado de "¡Mensaje enviado!" simulado en el cliente (`script.js`). No hay `action` ni backend conectado. Cuando se defina el deploy en Cloudflare, la vía más simple es Cloudflare Pages Forms o una Worker/Function propia.

**Datos de contacto son placeholder:** el número de WhatsApp/teléfono en todo el sitio es `+56 9 0000 0000` (constante `WHATSAPP_NUMBER` en `script.js` y `ridgeline.js`, duplicada en ambos archivos — hay que cambiarla en los dos lugares). La dirección (Santa Teresa 1124, Temuco) y horarios están hardcodeados en `index.html`.

**Assets sin usar que quedan en la carpeta** (no son duplicados exactos, por eso no se borraron automáticamente, pero tampoco están referenciados en el HTML):
- `assets/videos H1/*.mp4` — los videos 4K originales (30-45MB) de los que salieron las versiones comprimidas usadas en el hero (`assets/hero-video/hero-1.mp4` y `hero-2.mp4`, 3-5MB). Se guardan como fuente por si hay que re-exportar en otra calidad.
- `assets/HONDA RIDGELINE .../Captura de pantalla *.png` — capturas de pantalla de trabajo, no son fotos del vehículo.

## Íconos

Los íconos de UI (ubicación, horario, teléfono, pin del mapa, y los 4 de la sección "Por qué confiar") son SVG inline dibujados a mano (sin librería de íconos), en el mismo estilo sólido de un solo color que ya usaba el ícono de WhatsApp. Usan `fill="currentColor"` y heredan el color del contenedor (azul de marca `--accent` en la sección Ubicación, blanco en la sección Contacto oscura, blanco fijo en los cuadrados de "Por qué confiar"). Si se agrega un ícono nuevo, seguir ese mismo patrón en vez de usar emojis — se ven distinto en cada sistema operativo y no calzan con el resto del diseño. Los emojis que quedaron (🎉 al enviar el formulario, 👋🚗🚙 en los mensajes del chat de WhatsApp simulado) se dejaron a propósito porque son parte del tono conversacional del chat, no íconos de interfaz.

## Responsividad

Verificado visualmente en desktop (1280px), tablet (~820px) y mobile (390px). El sitio responde bien: el nav colapsa a menú hamburguesa por debajo de 900px (`.burger`/`.mobile-drawer` en `script.js`/`ridgeline.js`), los grids de dos columnas pasan a una sola columna, el catálogo de autos usa `auto-fill` con `minmax` (se reacomoda solo), y la galería de la ficha de vehículo tiene miniaturas con scroll horizontal en mobile. Breakpoints en `style.css`: `1024px`, `900px`, `640px`, `480px`, `420px`.

## Notas para desarrollo local

Para levantar el sitio localmente, usar un servidor que soporte **Range requests** (necesario para que los `<video>` del hero carguen bien) — `python -m http.server` NO los soporta y el video queda en negro/sin cargar. `npx serve` sí funciona:

```
npx serve .
```

Ambas páginas (`index.html`, `honda-ridgeline.html`) enlazan a `assets/logo.jpeg` y comparten `style.css`; los links internos entre ellas usan rutas relativas (`index.html#catalogo`, etc.), así que hay que servir desde la raíz del proyecto, no abrir los archivos con `file://`.

No hay `.gitignore` de Netlify ni carpeta `.netlify/` — se eliminaron a propósito porque el deploy va a ser en Cloudflare más adelante.
