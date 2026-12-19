# Recursos (assets)

Los archivos dentro de cualquier carpeta `originales/` no se modifican nunca. Las versiones para la web se generan a partir de ellos.

## logos/
| Archivo | Uso |
|---|---|
| `originales/logo-confluencia-original.webp` | Logo oficial recibido (2000×676, fondo transparente) |
| `originales/logo-dxn-original.png` | Logo DXN recibido (600×600, fondo gris azulado #F0F3FA) |
| `logo-confluencia.png`, `logo-confluencia-480.webp`, `logo-confluencia-960.webp` | Logo a color para header, footer y fondos claros |
| `logo-confluencia-blanco*.{png,webp}` | Versión en blanco para el header sobre el carrusel y fondos oscuros, derivada del original |
| `logo-confluencia-isotipo.png` | Solo el emblema circular, recortado del logo |
| `favicon-32/180/192/512.png` | Favicon y apple-touch-icon, hechos a partir del isotipo |
| `logo-dxn.png` | DXN sin fondo y recoloreado con la paleta (petróleo, dorado, marino) para el bloque "Respaldados por DXN" |
| `logo-dxn-claro.png` | DXN en blanco y dorado (reserva, hoy no se usa) |
| `logo-dxn-blanco.png` | DXN todo en blanco, al costado del logo de Confluencia en header y footer |

## equipo/
- `originales/yuriko-rivas-original.jpg`: foto de Yuriko (2000×1493).
- `web/yuriko-rivas-800.webp`, `web/yuriko-rivas-1600.webp`: versiones horizontales optimizadas.
- `web/yuriko-rivas-retrato-600.webp`, `web/yuriko-rivas-retrato-1100.webp`: recorte vertical 4:5 para "Nuestra historia".

## ciudades/
- `originales/`: fotos recibidas, renombradas por ciudad (Pichanaki, La Merced, San Ramón, Satipo, Pangoa).
- `web/`: versiones WebP de 1920 y 960 px (`<ciudad>-1920.webp` / `<ciudad>-960.webp`).

## og/
- `og-pichanaki.jpg`: imagen de 1200×630 para compartir en redes (Open Graph).

## evento/ (primera edición, marzo 2027)
- `afiche-confluencia-2027-original.webp`: afiche oficial recibido. `afiche-confluencia-2027.jpg` (para descargar) y `-600.webp` (miniatura).
- `expositores/`: retratos recortados del afiche (Niel Arroe, Abel Barrera, Tomás Ríos, José Luis Lima, Ricardo Córdoba e invitada sorpresa).

## video/ (en `assets/video/`)
- `confluencia-2027-720p.mp4` y `confluencia-2027-poster.webp`. El .mov original no está en el repositorio.

## eventos/
- `originales/`: fotos recibidas de las sesiones de liderazgo y la graduación 2026 (con los textos y logos superpuestos de la página de Facebook).
- `web/`: versiones recortadas **sin** esos textos superpuestos, en 1200 px (visor) y 600 px (miniatura).

## productos/
- `originales/`: imágenes recibidas de los productos DXN (con licencia de uso).
- `web/`: versiones sin fondo (WebP con transparencia) para la portada y las fichas: `linea-*` (toda la línea), `lingzhi-black-coffee-*`, `spirulina-cereal-*`, y recortes de la línea (`lingzhi-coffee-3en1`, `cocozhi`, `vita-cafe`, `reishi-ganocelium`). Los recortes son de baja resolución: conviene reemplazarlos por fotos oficiales individuales.
- `lingzhi-cocozhi-ganoderma-*`: foto de ambiente para "Qué es DXN".

## testimonios/
- `originales/testimonio-01…05.webp`: fotos recibidas.
- `web/testimonio-0N-480.webp` y `-240.webp`: recortes verticales 4:5 centrados en la persona.

## placeholders/
`avatar.svg`: avatar neutro de reserva.

## Paleta extraída del logo
| Rol | Color | Origen |
|---|---|---|
| Primario (petróleo) | `#0B5961` | Texto "CONFLUENCIA DE LIDERAZGO" |
| Profundo (azul marino) | `#102868` | Borde exterior del emblema |
| Agua (azul medio) | `#2868A0` | Río del emblema |
| Acento (dorado) | `#BA893D` | Flecha y lema "Expandiendo el propósito" |
| Dorado para texto | `#8A6420` | Versión oscura del dorado para que el texto cumpla WCAG AA |

Contraste: petróleo sobre blanco 8,0:1 y blanco sobre azul marino 13,8:1. El dorado `#BA893D` sobre blanco da solo 3,1:1, así que se reserva para decoración y titulares grandes. Para texto se usa `#8A6420` (5,0:1 sobre crema).
