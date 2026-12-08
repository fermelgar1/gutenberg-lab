<?php
/**
 * Expone los bloques de cada entrada como datos en la REST API (para un front-end headless).
 *
 * GET /wp-json/wp/v2/posts/8?_fields=id,title,blocks_data
 *
 * OJO: el campo NO puede llamarse `blocks`. El editor de Gutenberg lee la entrada
 * por REST (context=edit) y usa la propiedad `blocks` como sus bloques en memoria;
 * si la pisamos, el editor intenta serializar nuestros objetos y falla.
 * Por eso además solo se expone en context=view (el front-end), nunca en edit.
 *
 * Cada bloque trae:
 * - name:        "lab/tarjeta", "core/paragraph"...
 * - attrs:       atributos con los defaults de block.json ya aplicados.
 * - html:        HTML final del bloque (render_block), como respaldo.
 * - innerBlocks: bloques hijos, con la misma forma.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Convierte un bloque de parse_blocks() en la forma que consume el front-end.
 */
function lab_blocks_format_block( array $block ): array {
	$attrs = $block['attrs'] ?? array();

	// parse_blocks() solo devuelve los atributos guardados en el comentario del bloque.
	// prepare_attributes_for_render() agrega los defaults declarados en block.json.
	$type = WP_Block_Type_Registry::get_instance()->get_registered( $block['blockName'] );
	if ( $type ) {
		$attrs = $type->prepare_attributes_for_render( $attrs );
	}

	return array(
		'name'        => $block['blockName'],
		'attrs'       => (object) $attrs, // (object) para que [] vacío salga como {} en JSON.
		'html'        => render_block( $block ),
		'innerBlocks' => lab_blocks_format_blocks( $block['innerBlocks'] ?? array() ),
	);
}

/**
 * Formatea una lista de bloques, descartando los "bloques" de espacio en blanco
 * que parse_blocks() genera entre bloques (blockName = null).
 */
function lab_blocks_format_blocks( array $blocks ): array {
	$blocks = array_filter( $blocks, fn( $b ) => ! empty( $b['blockName'] ) );
	return array_values( array_map( 'lab_blocks_format_block', $blocks ) );
}

add_action(
	'rest_api_init',
	function () {
		register_rest_field(
			array( 'post', 'page' ),
			'blocks_data',
			array(
				'get_callback' => function ( $post ) {
					$content = get_post_field( 'post_content', $post['id'] );
					return lab_blocks_format_blocks( parse_blocks( $content ) );
				},
				'schema'       => array(
					'description' => 'Bloques de la entrada como datos estructurados.',
					'type'        => 'array',
					'context'     => array( 'view' ),
					'readonly'    => true,
				),
			)
		);
	}
);
