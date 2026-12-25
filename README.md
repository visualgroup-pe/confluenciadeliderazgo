# Confluencia de Liderazgo · Maqueta web

Sitio de una sola página hecho en HTML, CSS y JavaScript, sin frameworks ni paso de build.
**Para verlo, abre `index.html` con doble clic.** Las tipografías se cargan desde Google Fonts, así que se ven mejor con conexión a internet.

```
index.html          ← todo el contenido
privacidad.html     ← aviso de privacidad (borrador)
css/styles.css      ← estilos (colores y tipografías en :root)
js/main.js          ← interacciones (WhatsApp y Asesor al inicio)
assets/LEEME.md     ← qué hay en cada carpeta de imágenes
```

## Cambiar textos
Cada texto provisional tiene un atributo `data-brief="x.x"` con el número de pregunta del brief (y muchos, un comentario `<!-- BRIEF x.x -->`). Busca el número en `index.html` (Ctrl+F `data-brief="5.1"`) y reemplaza el texto. Cuando termines, puedes quitar el atributo.

| Marcador | Dónde está |
|---|---|
| `hero-titular` | Titular de la portada: "Estás invitado a la Confluencia de Liderazgo". Encima va el distintivo "Primera edición · Marzo 2027" y debajo "Te esperamos en Pichanaki…" |
| `hero-lema` | Lema bajo el titular: "Expandiendo el propósito con DXN" |
| `hero-desc` | Frase bajo el lema que explica qué es: "Comunidad de distribuidores independientes DXN…" |
| `dxn-que-es`, `dxn-cifras` | Sección **Productos DXN**: qué es DXN y sus cifras (1993 · Malasia · +180 países). **Verificar con información oficial de DXN Perú** |
| `delivery` | Bloque "Delivery de productos a toda la Selva Central": confirmar ciudades, costos y tiempos de entrega |
| `productos` | Las 6 fichas de productos (nombre, tipo y descripción sin afirmaciones de salud) |
| `dxn-modelo` | Cómo funciona la venta directa multinivel y el aviso "no prometemos ingresos" |
| `#evento` (sin marcador) | Sección oficial de la **primera edición**: video, fechas (26, 27 y 28 de marzo de 2027), lugar (Calle Mellizas s/n – Nueva Esperanza, Pichanaki), precios (preventa S/ 50, venta S/ 70), expositores, entradas VIP/Gala/General y afiche. Datos tomados del afiche oficial |
| `#invitacion` (sin marcador) | Tarjeta **Compra tu entrada** (nombre, WhatsApp, ciudad, tipo de entrada). Abre WhatsApp con el pedido |
| `evento-detalle` | Bloque "Primera edición" al inicio de la intro: fecha exacta, lugar y programa |
| `evento-calendario` | Ciclo trimestral (Mar · Jun · Set · Dic 2027): fechas y sedes de las próximas ediciones |
| `hero-frase-<ciudad>` | Frase de cada ciudad en el carrusel |
| 1.3 · 1.4 · 1.5 · 3.4 | Cifras animadas (3.4 hoy muestra "4 encuentros al año"): cambia el número en `data-contador` y el texto. 1.4 también es la lista de ciudades (chips) |
| 2.1 | Qué es Confluencia (introducción) |
| 2.4 · 2.5 · 2.6 | Misión, visión y valores |
| 4.1 · 4.3 | Textos de los 4 pilares |
| 4.2 | "Qué recibes al unirte" |
| 4.6 | Testimonios: 5 con fotos reales del equipo, pero **nombres y textos provisionales**. Reemplazar por los nombres reales y sus palabras, con su permiso |
| 5.1 – 5.6 | Relato de Yuriko |
| 5.7 | Línea de tiempo (años e hitos) |
| 5.8 | Cita destacada |
| 6.1 | Los dos caminos (cliente / emprendedor) |
| 6.2 | Los 3 pasos |
| 6.4 | Preguntas frecuentes |
| 7.1 | Botón de WhatsApp de Contacto |
| 7.2 | Correo (también en `privacidad.html`) |
| 7.3 | Redes oficiales (Instagram @confluenciadeliderazgo.dxnperu, TikTok @confluenciadeliderazgo, Facebook): enlaces en la sección Síguenos, en Contacto y en el footer |
| 7.4 | Dirección y horario |
| 7.5 | Botón flotante y Asesor Confluencia (textos en `js/main.js`) |
| `privacidad-*` | Fecha, DNI/RUC y domicilio en `privacidad.html` |

## Cambiar fotos del carrusel
El carrusel de la portada usa fotos reales de la comunidad (`assets/img/eventos/hero/`), no paisajes. Los pasos son los mismos con esas rutas; el título de cada foto va en `data-titulo`.

1. Guarda la foto original en `assets/img/ciudades/originales/` (no se modifica nunca).
2. Crea dos versiones WebP (calidad ~80) en `assets/img/ciudades/web/`: `<ciudad>-1920.webp` (1920 px de ancho) y `<ciudad>-960.webp` (960 px). Sirve [Squoosh](https://squoosh.app) o cualquier editor.
3. En `index.html`, dentro de `#carrusel-slides`, edita el bloque `.slide` de esa ciudad: rutas, `width`/`height`, `alt` y el encuadre `--pos` (por ejemplo `style="--pos: 40% 50%"` para mover el foco a la izquierda).
4. **Primera slide:** usa `src`/`srcset` (carga con prioridad) y actualiza también el `<link rel="preload">` del `<head>`. **Las demás:** usan `data-src`/`data-srcset` (carga diferida).
5. **Ciudad sin foto:** existe un estilo de placeholder (degradado de la marca con el nombre de la ciudad): usa `class="slide slide--placeholder"` y un `<div class="slide__media slide__media--placeholder">` en lugar del `<picture>`.

Para agregar una ciudad, duplica un bloque `.slide` y actualiza `aria-label="N de M"` en todas. Los puntos de navegación (dots) se generan solos.

## Cambiar el número de WhatsApp
En `js/main.js`, primera línea de configuración:
```js
const WHATSAPP_NUMERO = '51960881653'; // código de país + número, sin + ni espacios
```
Cambia también los `href="https://wa.me/51960881653"` y el número visible en `index.html` (sección Contacto) y en `privacidad.html`, que funcionan sin JavaScript.

En el mismo archivo están los mensajes predefinidos (`WHATSAPP_MENSAJES`) y todo el guion del **Asesor Confluencia** (`ASESOR`): saludo, opciones, respuestas y el mensaje que se envía por WhatsApp en cada opción.

## Cambiar colores y tipografías
Todo está en `:root`, al inicio de `css/styles.css`:
- `--c-petroleo`, `--c-marino`, `--c-rio`: colores del logo.
- `--c-dorado` (decoración), `--c-dorado-claro` (botón principal y fondos oscuros), `--c-dorado-texto` (texto dorado sobre fondo claro, para cumplir AA).
- `--c-crema`, `--c-tinta`, `--c-gris`: neutros.
- `--f-titulos` / `--f-texto` (Montserrat, la familia del logo) y `--f-lectura` (Newsreader, para párrafos y citas). Si cambias de fuente, actualiza también el `<link>` de Google Fonts en `index.html` y `privacidad.html`.
- Logos del header y del footer: Confluencia y, a su costado, DXN en blanco (`logo-dxn-blanco.png`). Por eso el header, al hacer scroll, se vuelve oscuro (`.header.is-solid`).
- `--autoplay`: duración de cada slide del carrusel (6 s).

## Pendientes conocidos
- Fotos de **La Merced** (640 px), **Satipo** (1000 px) y **Pichanaki** (1024 px) son de baja resolución para pantalla completa: conviene reemplazarlas por fotos de 1920 px o más.
- La foto de **Satipo** muestra a tres mujeres reconocibles en primer plano: confirmar que hay permiso de las personas y licencia de uso de la foto.
- Nombres y textos reales de los testimonios, y textos del brief. La galería ya usa fotos reales; para cambiarlas, edita los `<li>` de `.galeria` en `index.html`.
- Dominio: cuando exista, poner URLs absolutas en las etiquetas Open Graph (`og:image`, `og:url`).
- El aviso de privacidad es un borrador: completar datos y pedir revisión legal.

## Si los cambios no se ven en el sitio publicado
El sitio se publica con GitHub Pages desde la rama de trabajo y tarda 1 o 2 minutos en actualizarse. Para que los navegadores no sigan usando una versión guardada de los estilos, `index.html` y `privacidad.html` cargan `css/styles.css?v=…` y `js/main.js?v=…`: **cambia ese número cada vez que modifiques el CSS o el JS** (por ejemplo, la fecha). Si aun así no ves el cambio, recarga con Ctrl+F5 (Cmd+Shift+R en Mac).

## Asesor Confluencia (chat del botón de WhatsApp)
El guion está en la constante `ASESOR` de `js/main.js`. Primero pregunta qué quiere hacer la persona:
- **Compra tu entrada ya** → elige General, Gala, VIP o "No sé cuál me corresponde" → WhatsApp con el pedido.
- **Afíliate y sé distribuidor independiente de DXN** → WhatsApp con el mensaje "¡Hola, Yuriko! … quiero afiliarme a DXN … ¿Me ayudas con mi inscripción?", para que la afiliación se haga con Yuriko.
- **Tengo otra pregunta** → mensaje libre.

## Video
`assets/video/confluencia-2027-oficial-720p.mp4` (video oficial, 720p, H.264 + AAC, ~28 MB) y su portada `confluencia-2027-oficial-poster.webp`. El original (343 MB) no se sube al repositorio: GitHub no acepta archivos de más de 100 MB. Para cambiar el video, conviértelo a MP4 720p con [HandBrake](https://handbrake.fr) (preset "Fast 720p30") y reemplaza el archivo con el mismo nombre.

## Redes sociales (sección «Síguenos»)
Tarjetas con enlace a Instagram, TikTok y Facebook, y los videos más recientes del perfil de TikTok con el reproductor oficial: se actualizan solos cada vez que se publica un video nuevo y se cargan al llegar a la sección. Instagram y Facebook no permiten mostrar automáticamente las últimas publicaciones sin una cuenta de desarrollador de Meta.

## Medición de visitas y clics (Google Analytics 4)
1. Crea una propiedad en https://analytics.google.com (Administrar → Crear → Propiedad → Flujo de datos «Web» con la dirección del sitio).
2. Copia el **ID de medición** (empieza con `G-`) y pégalo en `js/main.js`, en `const GA4_ID = '';`. Cambia también el `?v=` del `<script>` en `index.html`.
3. En Analytics → Administrar → Eventos, marca **`generate_lead`** como evento clave (conversión).

Eventos que envía la web:
| Evento | Cuándo | Datos |
|---|---|---|
| `page_view` (automático) | Cada visita | — |
| `cta_click` | Clic en «Compra tu entrada», «Comprar mi entrada», WhatsApp o «Ver el video» | `cta`, `ubicacion` (menu, portada, barra_movil, asesor, sección), `texto` |
| `form_start` | La persona empieza a llenar un formulario | `formulario` |
| `generate_lead` | Envío válido de un formulario (se abre WhatsApp) | `formulario` (compra_entrada, quiero_ser_parte, contacto), `entrada`, `ciudad` |
| `asesor_abrir`, `asesor_opcion` | Uso del chat del botón de WhatsApp | `opcion` |
| `video_play` | Reproduce el video oficial | — |

Para el reporte mensual: Informes → Interacción → Eventos (filtra por mes). `generate_lead` con `formulario = compra_entrada` es el número de pedidos de entrada enviados a WhatsApp. No se envían nombres ni teléfonos a Google. La web no puede saber si la persona terminó de enviar el mensaje en WhatsApp: `generate_lead` cuenta los formularios completos que abrieron WhatsApp.
