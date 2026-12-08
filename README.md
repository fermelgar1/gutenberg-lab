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
