# PALETA · Cristian Rodríguez — Portfolio

Guía exacta de color y micro-interacción para toda la web
(`index.html` + `styles.css`, GitHub Pages → <https://cristianrodriguez.is-a.dev>).

Estética: **Bento Grid pastel + revista editorial moderna / neo-brutalismo limpio**.
Nada de fondos negros ni blancos planos tipo leche: el lienzo es papel crema con
cuadrícula muy sutil, y el color entra por bloques pastel con borde y sombra nítidos.

---

## 1. Tokens

| Token CSS | Valor | Uso |
|---|---|---|
| `--papel` | `#F6F0E2` | Fondo global (papel crema cálido) + cuadrícula sutil |
| `--papel-alta` | `#FBF7EC` | Fondo elevado (interior de cajas de píldoras, tarjetas claras) |
| `--tinta` | `#18181B` | Texto, bordes, sombras |
| `--tinta-media` | `#3F3F46` | Texto secundario (párrafos de apoyo) |
| `--borde` | `2.5px solid #18181B` | Borde de todo elemento elevado |
| `--sombra` | `4px 4px 0 #18181B` | Sombra sólida desplazada (sin blur) |
| `--sombra-alta` | `7px 7px 0 #18181B` | Sombra en estado `:hover` |
| `--radio` | `18px` | Esquinas de tarjetas y bloques grandes |
| `--radio-sm` | `12px` | Esquinas de bloques pequeños (categorías, cajitas) |
| píldora | `999px` | Píldoras de skill, etiquetas, niveles |
| `--display` | `Syne`, `Space Grotesk`, sans-serif | Titulares |
| `--texto` | `Plus Jakarta Sans`, sans-serif | Cuerpo de texto |
| `--mono` | `JetBrains Mono`, monospace | Etiquetas, números `01–06`, píldoras |
| `--ancho` | `1120px` | Ancho máximo del contenedor |
| `--gap` | `20px` | Separación del bento grid |

### Pastel (tokens por color)

Cada pastel tiene su versión **saturada** (etiquetas, números, píldoras de
categoría, fondos de celda que aguantan texto tinta) y su versión **clara**
(fondos de tarjeta, para que el texto respire):

| Saturado | Claro |
|---|---|
| `--rosa` `#FF8FB1` | `--rosa-claro` `#FFE0EA` |
| `--amarillo` `#FDE047` | `--amarillo-claro` `#FEF6B3` |
| `--azul` `#7DD3FC` | `--azul-claro` `#DFF3FF` |
| `--menta` `#6EE7B7` | `--menta-claro` `#DAFBEB` |
| `--lavanda` `#C4B5FD` | `--lavanda-claro` `#EDE9FE` |
| `--melon` `#FDBA74` | `--melon-claro` `#FFEBD6` |

---

## 2. Asignación por sección

| Sección | Rol | Color saturado (nº `01–06`, etiquetas) | Color claro (fondos de tarjeta) |
|---|---|---|---|
| **01 Sobre mí** (`#sobre-mi`) | Presentación | `--rosa` `#FF8FB1` | `--rosa-claro` `#FFE0EA` |
| **02 Enfoque** (`#enfoque`) | Método de trabajo | `--menta` `#6EE7B7` | `--menta-claro` `#DAFBEB` |
| **03 Proyectos** (`#proyectos`) | Bento de proyectos | `--amarillo` `#FDE047` | `--amarillo-claro` `#FEF6B3` |
| **04 Educación/Idiomas** (`#educacion`) | Títulos + idiomas | `--lavanda` `#C4B5FD` | `--lavanda-claro` `#EDE9FE` |
| **05 Habilidades** (`#habilidades`) | Categorías + píldoras | `--azul` `#7DD3FC` | `--azul-claro` `#DFF3FF` |
| **06 Contacto** (`#contacto`) | Bloque oscuro puntual | `--melon` `#FDBA74` (solo el número) | fondo `--tinta` `#18181B` |

Acentos transversales ya cableados en el CSS:

- **Cinta marquesina**: fondo `#18181B`, texto `#F6F0E2` (único otro bloque oscuro).
- **Tira de datos** (`.tira .celda`): `1 → --amarillo-claro`, `2 → --azul-claro`,
  `3 → --menta-claro`, `4 → --melon-claro`.
- **Tarjeta de idiomas** (`.tarjeta-idiomas`): fondo `--lavanda-claro`, etiqueta `--lavanda`.
- **Niveles de idioma** (`.lista-idiomas .nivel`): fondo `--menta-claro`, excepto el
  tercero (`nth-child(3)`) en `--azul-claro`.
- **Fondo del monograma del hero**: `--rosa-claro` `#FFE0EA` (ver `monogram-cr.svg`).

---

## 3. Habilidades por categoría (05)

Cada fila define su color con `style="--cat: …"`; ese mismo color tiñe la caja de
**categoría** (fondo saturado) y las **píldoras al `:hover`**:

| Categoría | `--cat` | Etiqueta de fila |
|---|---|---|
| FRONTEND | `#FF8FB1` (rosa) | HTML5, CSS3, JavaScript, React, Tailwind CSS |
| BACKEND | `#6EE7B7` (menta) | PHP (+ API/PHP correspondientes) |
| BASES DE DATOS | `#7DD3FC` (azul) | SQL, MySQL |
| CONTROL Y EQUIPO | `#FDE047` (amarillo) | Git, GitHub, ramas por tarea, revisiones por PR |
| IDIOMAS & SOFT SKILLS | `#C4B5FD` (lavanda) | Español, catalán, inglés, equipo, organización, resolución de problemas |

Estado en reposo de la píldora: fondo `--papel` `#F6F0E2`, borde `2px solid #18181B`.

---

## 4. Reglas de contraste

1. **Texto siempre `#18181B` sobre pastel.** Nunca pastel sobre pastel, nunca
   texto claro sobre rosa/amarillo/azul/menta/lavanda/melocotón.
2. **Blanco (o `--papel` `#F6F0E2`) solo en bloques oscuros**: cinta marquesina y
   bloque de Contacto (`background: #18181B`). Dentro de esos bloques, los títulos
   van en `#F6F0E2` y los párrafos en `#D6D3D1`.
3. El **número `06`** dentro del bloque oscuro de Contacto se pintura en tinta
   (`#18181B`) sobre pastel `--melon`: es el único punto donde la tinta toca un
   fondo pastel dentro de la sección oscura, a propósito, como remate gráfico.
4. El fondo global **nunca** se cambia por `#000` ni `#FFF`; si se necesita más
   luminosidad, subir a `--papel-alta` `#FBF7EC`, jamás a blanco puro.
5. Los SVG de `assets/` mantienen este contrato: relleno pastel + trazo/fondo
   `#18181B`, sin degradados que rompan la lectura.

---

## 5. Micro-interacción `:hover`

Reglas fijas (ya implementadas en `styles.css`; respetarlas si se añaden bloques):

| Elemento | Reposo | `:hover` |
|---|---|---|
| Tarjeta `.tarjeta.hoverable` / `.tarjeta-visual` | `transform: rotate(…)` (solo la visual) o nulo; sombra `4px 4px 0 #18181B` | `translate(-2px, -2px)` (la visual además `rotate(0deg)`), sombra `7px 7px 0 #18181B` |
| Píldora `.pill` | fondo `--papel`, borde `2px`, sin sombra | `translateY(-3px)`, sombra `3px 3px 0 #18181B`, fondo **tiñido con `--cat`** de su fila |
| Celda `.tira .celda` | su pastel-claro | leve desplazamiento/realce (misma sombra nítida) |
| Cajita `.cajita` / botón `.btn` / enlace `.enlace-linea` | sombra `4px 4px 0` | sombra `7px 7px 0` + `translate(-2px, -2px)` |

Transiciones cortas (`0.15s ease`) solo en `transform`, `box-shadow` y `background`.
Sin GIFs, sin contadores de visitas, sin barras de porcentaje de habilidades.

---

## 6. Tipografía (referencia; las fuentes no se incrustan en los SVG)

- **Titulares**: Syne / Space Grotesk — `h1`, `h2`, nombre del hero.
- **Texto**: Plus Jakarta Sans — párrafos, descripciones.
- **Etiquetas y números**: JetBrains Mono — `01–06`, categorías, píldoras,
  texto pequeño en mayúsculas con `letter-spacing`.

Los tres archivos SVG de `assets/` no referencian ninguna fuente externa: usan la
pila segura del sistema (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
monospace`) o geometría vectorial dibujada a mano.
