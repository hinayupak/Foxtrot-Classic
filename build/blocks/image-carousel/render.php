<?php
/**
 * Render template for the Image Carousel block.
 */

// Attributes
$images          = $attributes['images'] ?? array();
$image_count     = count( $images );
$slides_view     = $attributes['slidesPerView'] ?? array();
$loop            = $attributes['loop'] ?? false;
$autoplay        = $attributes['autoplay'] ?? false;
$autoplay_delay  = $attributes['autoplayDelay'] ?? 3000;
$speed           = $attributes['speed'] ?? 400;
$showNavigation  = $attributes['showNavigation'] ?? true;
$show_pagination = $attributes['showPagination'] ?? true;

if ( empty( $images ) ) {
	return;
}

// Loop & Autoplay logic.
// Swiper loop and autoplay require more slides than the visible 'slidesPerView'.
// We determine the highest possible slidesPerView value from our responsive settings.
$max_visible_slides = max( array_values( $slides_view ) );

if ( $image_count <= $max_visible_slides ) {
	$loop     = false;
	$autoplay = false;
}

// Settings
$config = array(
	'slidesPerView'   => (float) ( $slides_view['mobile'] ?? 1 ),
	'spaceBetween'    => 20,
	'loop'            => (bool) $loop,
	'speed'           => (int) $speed,
	'grabCursor'      => true,
	'watchSlidesProgress' => true,
    'autoHeight'      => false,
	'breakpoints'     => array(
		768  => array( 'slidesPerView' => (float) ( $slides_view['tablet'] ?? 2 ) ),
		1024 => array( 'slidesPerView' => (float) ( $slides_view['desktop'] ?? 3 ) ),
		1440 => array( 'slidesPerView' => (float) ( $slides_view['xl'] ?? 4 ) ),
		1600 => array( 'slidesPerView' => (float) ( $slides_view['xxl'] ?? 5 ) ),
	),
);

if ( $autoplay ) {
	$config['autoplay'] = array(
		'delay'                => (int) $autoplay_delay,
		'disableOnInteraction' => false,
		'pauseOnMouseEnter'    => true,
	);
}

if ( $show_pagination ) {
	$config['pagination'] = array(
		'el'        => '.swiper-pagination',
		'clickable' => true,
		'dynamicBullets' => ( $image_count > 10 ), // Optimize UI for many images.
	);
}

// Wrapper
$wrapper_attributes = get_block_wrapper_attributes( array(
	'class'       => 'foxtrot-block image-carousel-block',
	'data-config' => wp_json_encode( $config ),
) );
?>

<div <?php echo $wrapper_attributes; ?>>
	<div class="image-carousel-block__inner">

		<div class="swiper image-carousel-swiper">
			<div class="swiper-wrapper">
				<?php
				foreach ( $images as $image ) :
					$img_id  = $image['id'] ?? 0;
					$img_alt = $image['alt'] ?? '';
					$img_url = $image['url'] ?? '';

					$image_output = $img_id
						? wp_get_attachment_image( $img_id, 'large', false, array( 'class' => 'carousel-image' ) )
						: sprintf( '<img src="%s" alt="%s" class="carousel-image" />', esc_url( $img_url ), esc_attr( $img_alt ) );
					?>

					<div class="swiper-slide">
						<div class="image-wrapper">
							<?php echo $image_output; ?>
						</div>
					</div>
				<?php endforeach; ?>
			</div>

            <?php if ( $showNavigation ) : ?>
                <div class="nav-controls">
                    <div class="swiper-button swiper-button-prev"></div>
                    <div class="swiper-button swiper-button-next"></div>
                </div>
            <?php endif; ?>

			<?php if ( $show_pagination ) : ?>
				<div class="swiper-pagination"></div>
			<?php endif; ?>
		</div>

	</div>
</div>