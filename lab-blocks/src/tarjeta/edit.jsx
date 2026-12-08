/**
 * Editor de la Tarjeta: lo que ves y editas dentro de Gutenberg.
 *
 * - Los datos viven en `attributes` (declarados en block.json).
 * - Para cambiarlos se usa `setAttributes( { nombre: valor } )`.
 * - Lo que se muestra en el sitio lo genera render.php, no este archivo.
 */
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	InspectorControls,
	MediaPlaceholder,
	MediaReplaceFlow,
	BlockControls,
} from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	ColorPalette,
	BaseControl,
	ToolbarButton,
} from '@wordpress/components';

import './editor.scss';

const COLORES = [
	{ name: 'Azul', color: '#3858e9' },
	{ name: 'Verde', color: '#00a32a' },
	{ name: 'Naranja', color: '#f0820f' },
	{ name: 'Rojo', color: '#d63638' },
	{ name: 'Negro', color: '#1e1e1e' },
];

export default function Edit( { attributes, setAttributes } ) {
	const {
		titulo,
		texto,
		imagenId,
		imagenUrl,
		imagenAlt,
		botonTexto,
		botonUrl,
		colorAcento,
	} = attributes;

	// Agrega clase, alineación, espaciado, etc. al contenedor.
	// Pasamos el color como variable CSS para usarlo en style.scss.
	const blockProps = useBlockProps( {
		className: 'lab-tarjeta',
		style: { '--tarjeta-acento': colorAcento },
	} );

	const elegirImagen = ( media ) =>
		setAttributes( {
			imagenId: media?.id,
			imagenUrl: media?.url,
			imagenAlt: media?.alt ?? '',
		} );

	const quitarImagen = () =>
		setAttributes( {
			imagenId: undefined,
			imagenUrl: undefined,
			imagenAlt: '',
		} );

	return (
		<>
			{ /* Barra lateral derecha (pestaña "Bloque") */ }
			<InspectorControls>
				<PanelBody title={ __( 'Botón', 'lab-blocks' ) }>
					<TextControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'URL del botón', 'lab-blocks' ) }
						type="url"
						value={ botonUrl }
						onChange={ ( value ) =>
							setAttributes( { botonUrl: value } )
						}
						placeholder="https://"
					/>
				</PanelBody>
				<PanelBody title={ __( 'Color', 'lab-blocks' ) }>
					<BaseControl
						__nextHasNoMarginBottom
						label={ __( 'Color de acento', 'lab-blocks' ) }
						id="lab-tarjeta-color"
					>
						<ColorPalette
							colors={ COLORES }
							value={ colorAcento }
							onChange={ ( value ) =>
								setAttributes( {
									colorAcento: value || '#3858e9',
								} )
							}
						/>
					</BaseControl>
				</PanelBody>
			</InspectorControls>

			{ /* Barra de herramientas sobre el bloque */ }
			{ imagenUrl && (
				<BlockControls group="other">
					<MediaReplaceFlow
						mediaId={ imagenId }
						mediaURL={ imagenUrl }
						allowedTypes={ [ 'image' ] }
						accept="image/*"
						onSelect={ elegirImagen }
						name={ __( 'Cambiar imagen', 'lab-blocks' ) }
					/>
					<ToolbarButton onClick={ quitarImagen }>
						{ __( 'Quitar imagen', 'lab-blocks' ) }
					</ToolbarButton>
				</BlockControls>
			) }

			<div { ...blockProps }>
				<div className="lab-tarjeta__media">
					{ imagenUrl ? (
						<img src={ imagenUrl } alt={ imagenAlt } />
					) : (
						<MediaPlaceholder
							icon="format-image"
							labels={ { title: __( 'Imagen', 'lab-blocks' ) } }
							allowedTypes={ [ 'image' ] }
							accept="image/*"
							onSelect={ elegirImagen }
						/>
					) }
				</div>

				<div className="lab-tarjeta__cuerpo">
					<RichText
						tagName="h3"
						className="lab-tarjeta__titulo"
						value={ titulo }
						onChange={ ( value ) =>
							setAttributes( { titulo: value } )
						}
						placeholder={ __( 'Título…', 'lab-blocks' ) }
						allowedFormats={ [] }
					/>
					<RichText
						tagName="p"
						className="lab-tarjeta__texto"
						value={ texto }
						onChange={ ( value ) =>
							setAttributes( { texto: value } )
						}
						placeholder={ __( 'Escribe una descripción…', 'lab-blocks' ) }
						allowedFormats={ [ 'core/bold', 'core/italic', 'core/link' ] }
					/>
					<RichText
						tagName="span"
						className="lab-tarjeta__boton"
						value={ botonTexto }
						onChange={ ( value ) =>
							setAttributes( { botonTexto: value } )
						}
						placeholder={ __( 'Texto del botón', 'lab-blocks' ) }
						allowedFormats={ [] }
					/>
				</div>
			</div>
		</>
	);
}
