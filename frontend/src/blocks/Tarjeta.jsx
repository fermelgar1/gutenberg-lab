/**
 * Bloque lab/tarjeta como componente de React.
 *
 * Los props son los mismos atributos declarados en
 * lab-blocks/src/tarjeta/block.json, y el markup usa las mismas clases
 * que render.php, así que reutilizamos su hoja de estilos tal cual.
 */
import { html } from '../html';
import '../../../lab-blocks/src/tarjeta/style.scss';

export default function Tarjeta( {
	titulo,
	texto,
	imagenUrl,
	imagenAlt,
	botonTexto,
	botonUrl,
	colorAcento,
	align,
} ) {
	const clases = [
		'lab-tarjeta',
		'wp-block-lab-tarjeta',
		align && `align${ align }`,
	]
		.filter( Boolean )
		.join( ' ' );

	return (
		<div className={ clases } style={ { '--tarjeta-acento': colorAcento } }>
			{ imagenUrl && (
				<div className="lab-tarjeta__media">
					<img src={ imagenUrl } alt={ imagenAlt } loading="lazy" />
				</div>
			) }

			<div className="lab-tarjeta__cuerpo">
				{ /* titulo y texto vienen de RichText: pueden traer <strong>, <a>, etc. */ }
				{ titulo && <h3 className="lab-tarjeta__titulo">{ html( titulo ) }</h3> }
				{ texto && <p className="lab-tarjeta__texto">{ html( texto ) }</p> }

				{ botonTexto && botonUrl && (
					<a
						className="lab-tarjeta__boton"
						href={ botonUrl }
						target="_blank"
						rel="noopener noreferrer"
					>
						{ html( botonTexto ) }
					</a>
				) }
			</div>
		</div>
	);
}
