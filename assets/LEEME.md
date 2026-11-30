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
| `logo-dxn.png` | DXN con el fondo quitado y recortado (uso secundario, tamaño pequeño) |

## equipo/
- `originales/yuriko-rivas-original.jpg`: foto de Yuriko (2000×1493).
- `web/yuriko-rivas-800.webp`, `web/yuriko-rivas-1600.webp`: versiones optimizadas.

## ciudades/
- `originales/`: **vacía, faltan las fotos de las ciudades.**
- `web/`: aquí van las fotos elegidas y optimizadas (`<ciudad>-1920.webp` / `<ciudad>-960.webp`).

## eventos/, testimonios/, placeholders/
Vacías por ahora. Faltan las fotos de eventos y de testimonios. Los placeholders se generarán al construir el sitio.

## Paleta extraída del logo
| Rol | Color | Origen |
|---|---|---|
| Primario (petróleo) | `#0B5961` | Texto "CONFLUENCIA DE LIDERAZGO" |
| Profundo (azul marino) | `#102868` | Borde exterior del emblema |
| Agua (azul medio) | `#2868A0` | Río del emblema |
| Acento (dorado) | `#BA893D` | Flecha y lema "Expandiendo el propósito" |
| Dorado para texto | `#8A6420` | Versión oscura del dorado para que el texto cumpla WCAG AA |

Contraste: petróleo sobre blanco 8,0:1 y blanco sobre azul marino 13,8:1. El dorado `#BA893D` sobre blanco da solo 3,1:1, así que se reserva para decoración y titulares grandes. Para texto se usa `#8A6420` (5,0:1 sobre crema).
