import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const WP = 'http://localhost:8888';

export default defineConfig( {
	plugins: [ react() ],
	server: {
		port: 5173,
		// Proxy a WordPress: evita CORS y permite cargar el CSS de los bloques core.
		proxy: {
			'/wp-json': WP,
			'/wp-includes': WP,
			'/wp-content': WP,
		},
		// Permite importar los estilos del plugin (../lab-blocks/src).
		fs: { allow: [ '..' ] },
	},
} );
