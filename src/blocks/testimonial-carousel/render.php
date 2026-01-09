<?php
/**
 * Render for Testimonial Carousel
 */

// Attributes
$heading         = $attributes['heading'] ?? '';
$posts_to_show   = isset($attributes['postsToShow']) ? intval($attributes['postsToShow']) : 6;
$space_between   = isset($attributes['spaceBetween']) ? intval($attributes['spaceBetween']) : 20;
$is_editor_mode  = (defined('REST_REQUEST') && REST_REQUEST && !empty($_GET['context']) && $_GET['context'] === 'edit') || is_admin();

// Query Attributes
$order_by        = $attributes['orderBy'] ?? 'date';
$order           = $attributes['order'] ?? 'DESC';
$categories      = $attributes['selectedCategories'] ?? [];
$exclude_str     = $attributes['excludePosts'] ?? '';

// Behavior
$slides_view     = isset($attributes['slidesPerView']) ? array_merge(['mobile' => 1, 'tablet' => 2, 'desktop' => 3, 'xl' => 4, 'xxl' => 5], $attributes['slidesPerView']) : ['mobile' => 1, 'tablet' => 2, 'desktop' => 3, 'xl' => 4, 'xxl' => 5];
$autoplay        = $attributes['autoplay'] ?? false;
$autoplay_delay  = $attributes['autoplayDelay'] ?? 3000;
$speed           = $attributes['speed'] ?? 800;
$loop            = $attributes['loop'] ?? false;
$show_nav        = $attributes['showNavigation'] ?? true;
$show_dots       = $attributes['showPagination'] ?? true;

// 2. Build Query Arguments
$args = [
    'post_type'      => 'testimonials',
    'post_status'    => 'publish',
    'no_found_rows'  => true,
    'orderby'        => sanitize_text_field($order_by),
    'order'          => sanitize_text_field($order),
];

// Handle Posts Limit (Editor vs Frontend)
if ( $is_editor_mode ) {
    // In editor, limit to 6 for performance, BUT respect the user filters below
    $args['posts_per_page'] = 3;
} else {
    $args['posts_per_page'] = $posts_to_show;
}

// Handle Exclusions
if ( ! empty($exclude_str) ) {
    $exclude_ids = array_map('intval', explode(',', $exclude_str));
    $args['post__not_in'] = $exclude_ids;
}

// Handle Taxonomy Filter
if ( ! empty($categories) ) {
    $args['tax_query'] = [
        [
            'taxonomy' => 'testimonial-categories', // Ensure this matches your registered Taxonomy slug
            'field'    => 'term_id',
            'terms'    => $categories,
        ]
    ];
}

$query = new WP_Query($args);

// svg star
if (!function_exists('render_svg_stars')) {
    function render_svg_stars(int $count): void {
        if ($count <= 0) {
            return;
        }

        $star_svg = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="19" viewBox="0 0 20 19" fill="none" aria-hidden="true"><path d="M8.98251 0.620581C9.32185 -0.2068 10.4936 -0.206801 10.8329 0.620581L12.8192 5.46348C12.9628 5.81371 13.2919 6.05281 13.6694 6.0812L18.8891 6.47371C19.7808 6.54077 20.1429 7.65515 19.4609 8.23356L15.4688 11.6191C15.1801 11.864 15.0544 12.2509 15.144 12.6186L16.3837 17.7041C16.5955 18.5729 15.6475 19.2617 14.8867 18.7918L10.4332 16.0413C10.1111 15.8424 9.70432 15.8424 9.38225 16.0413L4.92875 18.7918C4.16789 19.2617 3.21994 18.5729 3.43173 17.7041L4.67139 12.6186C4.76104 12.2509 4.63534 11.864 4.34664 11.6191L0.354558 8.23356C-0.327466 7.65515 0.0346186 6.54077 0.926368 6.47371L6.14603 6.0812C6.52351 6.05281 6.8526 5.81371 6.99625 5.46348L8.98251 0.620581Z" fill="#F8CF48"/></svg>';

        echo str_repeat($star_svg, $count);
    }
}

// Testimonial Card template
if ( ! function_exists( 'render_testimonial_card_template' ) ) {
    function render_testimonial_card_template() {
        $position = get_field('position'); 
        $img_url  = get_the_post_thumbnail_url(get_the_ID(), 'small');
        ?>
        <div class="testimonial-card">
            <div class="row row-1">

                <?php if ($img_url) : ?>
                    <div class="col col-left">
                        <div class="featured-image">
                            <img src="<?php echo esc_url($img_url); ?>" alt="<?php the_title_attribute(); ?>">
                        </div>
                    </div>
                <?php endif; ?>

                <div class="col col-right">
                    
                    <div class="ratings">
                        <?php render_svg_stars(5); ?>
                    </div>

                    <div class="row">
                        <div class="title">
                            <?php the_title(); ?>
                        </div>
                    
                        <?php if ($position) : ?>
                            <div class="position">
                                <?php echo esc_html($position); ?>
                            </div>
                        <?php endif; ?>
                    </div>
                    
                </div>
            </div>
            <div class="row row-2">
                <div class="content">
                    <?php the_content(); ?>
                </div>
            </div>
        </div>
        <?php
    }
}

// =============================================================================
// EDITOR PREVIEW
// =============================================================================
if ( $is_editor_mode ) {
    if ( $query->have_posts() ) {
        $cols = isset($slides_view['desktop']) ? max(1, floor($slides_view['desktop'])) : 3;
        echo '<div class="editor-testimonial-grid" style="display: grid; grid-template-columns: repeat(' . esc_attr($cols) . ', 1fr); gap: ' . esc_attr($space_between) . 'px;">';
        while ( $query->have_posts() ) {
            $query->the_post();
            render_testimonial_card_template(); 
        }
        echo '</div>';
        
        // Notice if filtered result is small but limit is large
        if ( $posts_to_show > 3 ) {
             echo '<div style="margin-top:10px; font-size:11px; color:#888; text-align:center;">' . sprintf(__('Editor preview limited to 3 items. Frontend will show %s items.', 'foxtrot'), ($posts_to_show == -1 ? 'all' : $posts_to_show)) . '</div>';
        }
    } else {
        echo '<p style="text-align:center; padding: 20px; color:#666;">' . __('No testimonials found with these filters.', 'foxtrot') . '</p>';
    }
    wp_reset_postdata();
    return; 
}

// =============================================================================
// FRONTEND
// =============================================================================
$config = [
    'slidesPerView' => (float)$slides_view['mobile'],
    'spaceBetween'  => $space_between,
    'speed'         => $speed,
    'loop'          => $loop,
    'navigation'    => $show_nav, 
    'pagination'    => $show_dots,
    'autoHeight'    => true,
    'breakpoints'   => [
        768  => ['slidesPerView' => (float)$slides_view['tablet']],
        1024 => [
            'slidesPerView' => (float)$slides_view['desktop'],
            'autoHeight'    => false],
        1440 => [
            'slidesPerView' => (float)$slides_view['xl'],
            'autoHeight'    => false],
        1600 => [
            'slidesPerView' => (float)$slides_view['xxl'],
            'autoHeight'    => false],
    ]
];

if ($autoplay) {
    $config['autoplay'] = ['delay' => $autoplay_delay, 'disableOnInteraction' => false];
}

$icon_prev = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M22.5 12H1.5M10 3.5L1.5 12L10 20.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$icon_next = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M1.5 12H22.5M14 3.5L22.5 12L14 20.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

$wrapper_attrs = get_block_wrapper_attributes([
    'class' => 'foxtrot-block testimonial-carousel-block',
    'data-swiper-config' => esc_attr(json_encode($config))
]);
?>

<div <?php echo $wrapper_attrs; ?>>
    <div class="testimonial-carousel-block__inner">

        <!-- Top -->
        <div class="row row-top">
            <div class="col heading-col">
                <?php if ($heading) : ?>
                    <h2 class="heading"><?php echo wp_kses_post($heading); ?></h2>
                <?php endif; ?>
            </div>

            <div class="col nav-col">
                <?php if ($show_nav && $query->have_posts()) : ?>
                    <div class="slider-navigation desktop-nav">
                        <div class="nav-controls">
                            <div class="swiper-button swiper-button-prev"><?php echo $icon_prev; ?></div>
                            <div class="swiper-button swiper-button-next"><?php echo $icon_next; ?></div>
                        </div>
                    </div>
                <?php endif; ?>
            </div>
        </div>

        <!-- Middle -->
        <div class="row row-middle">
            <?php if ($query->have_posts()) : ?>
                <div class="testimonial-content swiper">
                    <div class="swiper-wrapper">
                        <?php while ($query->have_posts()) : $query->the_post(); ?>
                            <div class="swiper-slide">
                                <?php render_testimonial_card_template(); ?>
                            </div>
                        <?php endwhile; wp_reset_postdata(); ?>
                    </div>
                </div>
            <?php endif; ?>
        </div>

        <!-- Bottom -->
        <?php if ($show_dots && $query->have_posts()) : ?>
            <div class="row row-bottom">
                <div class="slider-pagination">
                    <div class="swiper-pagination"></div>
                </div>
            </div>
        <?php endif; ?>

        <!-- Mobile Nav -->
        <?php if ($show_nav && $query->have_posts()) : ?>
            <div class="slider-navigation mobile-nav">
                <div class="nav-controls">
                    <div class="swiper-button swiper-button-prev"><?php echo $icon_prev; ?></div>
                    <div class="swiper-button swiper-button-next"><?php echo $icon_next; ?></div>
                </div>
            </div>
        <?php endif; ?>

    </div>
</div>