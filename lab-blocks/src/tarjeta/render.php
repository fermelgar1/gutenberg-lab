<?php
/**
 * HTML de la Tarjeta en el sitio (front-end).
 *
 * Variables disponibles:
 * - $attributes: los atributos guardados (ver block.json).
 * - $content:    contenido de bloques internos (no usamos).
 * - $block:      la instancia WP_Block.
 *
 * Todo lo que se imprime se escapa (esc_html, esc_url, wp_kses_post...).
 */

$titulo       = $attributes['titulo'] ?? '';
$texto        = $attributes['texto'] ?? '';
$imagen_id    = $attributes['imagenId'] ?? 0;
$imagen_url   = $attributes['imagenUrl'] ?? '';
$imagen_alt   = $attributes['imagenAlt'] ?? '';
$boton_texto  = $attributes['botonTexto'] ?? '';
$boton_url    = $attributes['botonUrl'] ?? '';
$color_acento = sanitize_hex_color( $attributes['colorAcento'] ?? '' ) ?: '#3858e9';

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class' => 'lab-tarjeta',
		'style' => '--tarjeta-acento:' . $color_acento . ';',
	)
);
?>
<div <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput ?>>
	<?php if ( $imagen_id || $imagen_url ) : ?>
		<div class="lab-tarjeta__media">
			<?php
			if ( $imagen_id ) {
				// Genera <img> con srcset/sizes responsivos.
				echo wp_get_attachment_image( $imagen_id, 'large', false, array( 'alt' => $imagen_alt ) );
			} else {
				printf( '<img src="%s" alt="%s" />', esc_url( $imagen_url ), esc_attr( $imagen_alt ) );
			}
			?>
		</div>
	<?php endif; ?>

	<div class="lab-tarjeta__cuerpo">
		<?php if ( $titulo ) : ?>
			<h3 class="lab-tarjeta__titulo"><?php echo wp_kses_post( $titulo ); ?></h3>
		<?php endif; ?>

		<?php if ( $texto ) : ?>
			<p class="lab-tarjeta__texto"><?php echo wp_kses_post( $texto ); ?></p>
		<?php endif; ?>

		<?php if ( $boton_texto && $boton_url ) : ?>
			<a class="lab-tarjeta__boton" href="<?php echo esc_url( $boton_url ); ?>">
				<?php echo wp_kses_post( $boton_texto ); ?>
			</a>
		<?php endif; ?>
	</div>
</div>
