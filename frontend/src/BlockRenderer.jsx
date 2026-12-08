/**
 * Renderizador híbrido de bloques de Gutenberg.
 *
 * - Si el bloque tiene un componente en el mapa → se usa el componente de React.
 * - Si no → respaldo: se muestra el HTML que generó WordPress (render_block),
 *   convertido a elementos de React con html-react-parser.
 */
import { html } from './html';
import Tarjeta from './blocks/Tarjeta';

// El "component map": nombre del bloque → componente.
const COMPONENTES = {
	'lab/tarjeta': Tarjeta,
};

export default function BlockRenderer( { blocks } ) {
	return blocks.map( ( block, i ) => {
		const Componente = COMPONENTES[ block.name ];

		if ( Componente ) {
			return (
				<Componente
					key={ i }
					{ ...block.attrs }
					innerBlocks={ block.innerBlocks }
				/>
			);
		}

		return <HtmlBlock key={ i } markup={ block.html } />;
	} );
}

function HtmlBlock( { markup } ) {
	return <>{ html( markup ) }</>;
}
