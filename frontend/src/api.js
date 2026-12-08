/**
 * Cliente mínimo de la REST API de WordPress.
 *
 * En desarrollo las rutas /wp-json pasan por el proxy de Vite (vite.config.js).
 * En producción define VITE_WP_URL con la URL del WordPress.
 */
const WP_URL = import.meta.env.VITE_WP_URL ?? '';

async function get( path ) {
	const res = await fetch( `${ WP_URL }/wp-json/wp/v2${ path }` );
	if ( ! res.ok ) {
		throw new Error( `WordPress respondió ${ res.status }` );
	}
	return res.json();
}

/** Lista de entradas: solo lo necesario para el índice. */
export const getPosts = () => get( '/posts?_fields=id,title,date&per_page=20' );

/** Una entrada con sus bloques como datos (campo `blocks_data` del plugin lab-blocks). */
export const getPost = ( id ) => get( `/posts/${ id }?_fields=id,title,date,blocks_data` );
