# Iconos SVG inline — `assets/icons.md`

Snippets listos para pegar dentro de `index.html` (sin dependencias externas,
sin hojas de estilo, sin scripts). Todos los iconos:

- **24 × 24** (`width="24" height="24" viewBox="0 0 24 24"`)
- **stroke `#18181B`**, **stroke-width `2.5`**, `stroke-linecap="round"`,
  `stroke-linejoin="round"`, **`fill="none"`** (línea pura)
- geometría verificada dentro del lienzo (el trazo nunca se sale de 0–24)

> **Herencia de color:** en bloques oscuros (cinta marquesina, bloque de
> Contacto) sustituir `stroke="#18181B"` por `stroke="currentColor"` y añadir
> `color: #F6F0E2;` al contenedor: el icono hereda el color del texto.

| # | Etiqueta | Icono | Uso sugerido |
|---|---|---|---|
| 1 | `ubicacion` | pin de mapa | dirección / ciudad en Sobre mí o Contacto |
| 2 | `email` | sobre | enlace `mailto:` |
| 3 | `linkedin` | "in" | perfil de LinkedIn |
| 4 | `github` | octocat | perfil de GitHub |
| 5 | `flecha` | flecha ↗ | enlaces externos (proyectos, docs) |
| 6 | `codigo` | ángulos `< >` | etiquetas de stack / código |
| 7 | `check` | paloma | listas de logros, requisitos cubiertos |

---

## 1. Ubicación / pin — etiqueta: `ubicacion`

```svg
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18181B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12 21s6.5-5.4 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.6 12 21 12 21z"/>
  <circle cx="12" cy="10.5" r="2.5"/>
</svg>
```

## 2. Email / sobre — etiqueta: `email`

```svg
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18181B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="3" y="5" width="18" height="14" rx="2"/>
  <path d="M21 7 12 13 3 7"/>
</svg>
```

## 3. LinkedIn — etiqueta: `linkedin`

```svg
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18181B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="6" cy="5" r="2.2"/>
  <path d="M6 10.5V20.5"/>
  <path d="M11.5 20.5v-7a3.5 3.5 0 0 1 7 0v7"/>
</svg>
```

## 4. GitHub — etiqueta: `github`

Silueta oficial del octocat trazada como línea (el `<g>` ajusta el stroke para
que el resultado final siga siendo 2.5 px tras escalar la retícula 16 → 24):

```svg
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18181B" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <g transform="translate(1.5,1.5) scale(1.3125)" stroke-width="1.905">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
  </g>
</svg>
```

## 5. Flecha ↗ — etiqueta: `flecha`

```svg
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18181B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M7 17 17 7"/>
  <path d="M8 7h9v9"/>
</svg>
```

## 6. Código `< >` — etiqueta: `codigo`

```svg
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18181B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M8 6 2 12l6 6"/>
  <path d="M16 6l6 6-6 6"/>
</svg>
```

## 7. Check / paloma — etiqueta: `check`

```svg
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#18181B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M4.5 12.5 9.5 17.5 19.5 6.5"/>
</svg>
```

---

## Notas de integración

- Pegar el bloque **tal cual** (es HTML5 válido dentro de `index.html`).
- Añadir `role="img"` + `aria-label="…"` solo si el icono es el único
  contenido de un enlace; si acompaña a un texto, mantener `aria-hidden="true"`
  para no duplicar la lectura de pantalla.
- Los iconos no llevan relleno ni animación: en `:hover` se realza el enlace
  contenedor (sombra sólida desplazada), nunca el SVG.
