# Gutenberg Lab

Sandbox para experimentar con el editor de bloques de WordPress.

## Requisitos
- Docker Desktop corriendo
- Node 20+

## Uso
```bash
npm install          # instala wp-env
npm run wp:start     # levanta WordPress en http://localhost:8888 (admin / password)
npm run dev          # compila lab-blocks en modo watch
```

- Admin: http://localhost:8888/wp-admin — usuario `admin`, contraseña `password`
- Tests site: http://localhost:8889
- WP-CLI: `npm run wp:cli -- plugin list`
- Reset total: `npm run wp:reset`

## Estructura
- `lab-blocks/` — plugin con bloques propios (creado con `@wordpress/create-block`).
  Agrega más bloques con: `cd lab-blocks/src && npx @wordpress/create-block@latest otro-bloque --no-plugin --namespace lab`
- Plugin Gutenberg (última estable) instalado para probar features nuevas.

## Front-end en React (headless)
`frontend/` es una app Vite + React que muestra el contenido de WordPress con un **renderizador híbrido**:

- Bloques propios (`lab/tarjeta`) → componente de React (`frontend/src/blocks/Tarjeta.jsx`), con sus atributos como props.
- Bloques core → HTML de respaldo generado por WordPress, convertido con `html-react-parser`.

```bash
npm install --prefix frontend   # la primera vez
npm run front                   # http://localhost:5173
```

Piezas clave:
- `lab-blocks/includes/rest-blocks.php` — agrega el campo `blocks_data` a la REST API (solo `context=view`; no puede llamarse `blocks` porque choca con el editor) (`parse_blocks()` + defaults de `block.json` + `render_block()` como respaldo).
- `frontend/src/BlockRenderer.jsx` — el mapa nombre de bloque → componente.
- `frontend/vite.config.js` — proxy a `localhost:8888` (sin CORS) y acceso a los estilos del plugin, que el componente reutiliza.
