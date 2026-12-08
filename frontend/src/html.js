/**
 * HTML de WordPress → elementos de React (html-react-parser).
 */
import parse, { Element } from 'html-react-parser';

/**
 * Ajustes al HTML de respaldo. Aquí es donde se integraría con el router
 * (cambiar <a> internos por <Link>) o con un componente de imágenes optimizadas.
 */
const opcionesHtml = {
	replace( node ) {
		if ( ! ( node instanceof Element ) ) {
			return;
		}
		// Enlaces externos: nueva pestaña.
		if ( node.name === 'a' && /^https?:\/\//.test( node.attribs.href ?? '' ) ) {
			node.attribs.target = '_blank';
			node.attribs.rel = 'noopener noreferrer';
		}
		// Imágenes: carga diferida.
		if ( node.name === 'img' ) {
			node.attribs.loading = 'lazy';
		}
	},
};

/** Convierte HTML a React aplicando los ajustes de arriba. */
export const html = ( markup ) => parse( markup ?? '', opcionesHtml );
