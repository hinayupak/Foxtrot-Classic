<?php
/**
 * Render File for Featured Testimonial Slider
 */

$bem = 'featured-testimonial-slider-block';

// Swiper Config
$swiper_config = [
    'slidesPerView' => 1,
    'spaceBetween'  => 0,
    'loop'          => isset($attributes['loop']) ? $attributes['loop'] : true,
    'speed'         => $attributes['speed'],
    'autoHeight'    => false,
    'navigation'    => $attributes['showNavigation'] ? [ 'nextEl' => '.swiper-button-next', 'prevEl' => '.swiper-button-prev' ] : false,
    'pagination'    => $attributes['showPagination'] ? [ 'el' => '.swiper-pagination', 'clickable' => true ] : false,
    'autoplay'      => $attributes['autoplay'] ? [ 'delay' => $attributes['autoplayDelay'], 'disableOnInteraction' => false ] : false,
];

// Query
$args = [
    'post_type'      => 'testimonials',
    'posts_per_page' => $attributes['postsToShow'],
    'orderby'        => $attributes['orderBy'],
    'post_status'    => 'publish',
];

if ( ! empty( $attributes['selectedCategories'] ) ) {
    $args['tax_query'] = [
        [
            'taxonomy' => 'testimonial-categories',
            'field'    => 'term_id',
            'terms'    => $attributes['selectedCategories'],
        ],
    ];
}

$query = new WP_Query( $args );
$post_count = $query->found_posts;

// Background Style
$bg_style = '';
$bg_filter = $attributes['bgFilter'] ?? '';
$bg_image  = $attributes['bgImageUrl'] ?? '';

if ( ! empty( $bg_filter ) && ! empty( $bg_image ) ) {
    $bg_style = 'background-image: ' . $bg_filter . ", url('" . esc_url($bg_image) . "');";
} elseif ( ! empty( $bg_image ) ) {
    $bg_style = "background-image: url('" . esc_url($bg_image) . "');";
} elseif ( ! empty( $bg_filter ) ) {
    $bg_style = 'background: ' . $bg_filter . ';';
}

$wrapper_attributes = get_block_wrapper_attributes( [
    'class' => 'foxtrot-block ' . $bem, 
] );
?>

<div <?php echo $wrapper_attributes; ?>>
    
    <!-- Background Layer -->
    <div class="<?php echo $bem; ?>__bg" style="<?php echo esc_attr($bg_style); ?>"></div>

    <!-- Swiper Container -->
    <div 
        class="swiper <?php echo $bem; ?>__swiper" 
        data-swiper-config="<?php echo htmlspecialchars( json_encode( $swiper_config ), ENT_QUOTES, 'UTF-8' ); ?>"
    >
        <?php if ( $query->have_posts() ) : ?>
            <div class="swiper-wrapper">
                <?php while ( $query->have_posts() ) : $query->the_post(); ?>
                    
                    <div class="swiper-slide">
                        <div class="content">
                            <div class="client-testimonial">
                                <?php the_content(); ?>
                            </div>
                            <div class="client-name"><?php the_title(); ?></div>
                        </div>
                    </div>

                <?php endwhile; ?>
            </div>
            
            <?php wp_reset_postdata(); ?>

            <!-- Controls Container -->
            <div class="controls">

                <div class="navigation">
                    <?php if ( $attributes['showNavigation'] ) : ?>
                        <div class="swiper-button swiper-button-prev">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <g clip-path="url(#clip0_6614_381)">
                                    <path d="M22.5595 11.9999H1.44054" stroke="#FEFEFE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M10.02 3.42017L1.44046 11.9997L10.02 20.5793" stroke="#FEFEFE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_6614_381">
                                        <rect width="24" height="24" fill="white" transform="matrix(-1 0 0 1 24 0)"/>
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                    <?php endif; ?>

                    <?php if ( $attributes['showNavigation'] ) : ?>
                        <div class="swiper-button swiper-button-next">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <g clip-path="url(#clip0_6614_385)">
                                    <path d="M1.44054 11.9999H22.5595" stroke="#FEFEFE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M13.98 3.42017L22.5595 11.9997L13.98 20.5793" stroke="#FEFEFE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_6614_385">
                                        <rect width="24" height="24" fill="white"/>
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                    <?php endif; ?>
                </div>

                <?php if ( $attributes['showPagination'] ) : ?>
                    <div class="swiper-pagination">
                        <?php 
                            // PREVIEW MODE: Fake dots for the Editor.
                            if ( $post_count > 0 ) {
                                for ( $i = 0; $i < min($post_count, $attributes['postsToShow']); $i++ ) {
                                    $active_class = ( $i === 0 ) ? 'swiper-pagination-bullet-active' : '';
                                    echo '<span class="swiper-pagination-bullet ' . $active_class . '"></span>';
                                }
                            }
                        ?>
                    </div>
                <?php endif; ?>
            </div>

        <?php else : ?>
            <div class="components-placeholder">
                <p><?php _e('No testimonials found.', 'foxtrot'); ?></p>
            </div>
        <?php endif; ?>
    </div>
</div>