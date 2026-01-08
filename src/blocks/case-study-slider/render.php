<?php
/**
 * Render file for Case Study Slider
 */

$posts_to_show = $attributes['postsToShow'] ?? 3;
$selected_cats = $attributes['selectedCategories'] ?? [];
$order_by      = $attributes['orderBy'] ?? 'date';

$args = [
    'post_type'      => 'case-studies',
    'posts_per_page' => $posts_to_show,
    'orderby'        => $order_by,
    'order'          => 'DESC',
];

if (!empty($selected_cats)) {
    $args['tax_query'] = [['taxonomy' => 'case-study-categories', 'field' => 'term_id', 'terms' => $selected_cats]];
}

$query = new WP_Query($args);
$posts = $query->posts;
$count = count($posts);

if (!$query->have_posts()) return;

$swiper_options = wp_json_encode([
    'autoplay' => $attributes['autoplay'] ? ['delay' => $attributes['autoplayDelay']] : false,
    'speed'    => $attributes['speed'],
    'loop'     => $attributes['loop'],
    'slidesPerView' => 1,
]);

$wrapper_attributes = get_block_wrapper_attributes([
    'class' => 'foxtrot-block case-study-slider-block swiper',
    'data-swiper-config' => esc_attr($swiper_options)
]);
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="swiper-wrapper">
        <?php foreach ($posts as $index => $post) : 
            $post_id = $post->ID;
            $bg_image = get_the_post_thumbnail_url($post_id, 'full');
            
            // Requirements 4 & 5 Logic
            $next_index = ($index + 1) % $count;
            $next_post_id = $posts[$next_index]->ID;
            $next_featured_img = get_the_post_thumbnail_url($next_post_id, 'medium_large');

            // Custom Meta (Section A)
            $location = get_post_meta($post_id, 'case_study_location', true) ?: 'Richmond, VA';
            $value = get_post_meta($post_id, 'case_study_value', true) ?: '$1.2M';
            $reno = get_post_meta($post_id, 'case_study_reno', true) ?: '$700K';
            $sold = get_post_meta($post_id, 'case_study_sold', true) ?: '$2.4M';
        ?>
            <div class="swiper-slide" style="background-image: url('<?php echo esc_url($bg_image); ?>');">
                <div class="slide-overlay"></div>
                <div class="case-study-slider-block__container">
                    
                    <!-- SECTION A: Content -->
                    <div class="case-study-content-card">
                        <span class="location-tag"><?php echo esc_html($location); ?></span>
                        <h2 class="slide-title">Featured Case Study<br><?php echo esc_html(get_the_title($post_id)); ?></h2>
                        <div class="slide-excerpt"><?php echo wp_kses_post(wp_trim_words(get_the_excerpt($post_id), 20)); ?></div>
                        
                        <div class="stats-grid">
                            <div class="stat-col"><span class="label">Value</span><span class="val"><?php echo esc_html($value); ?></span></div>
                            <div class="stat-col"><span class="label">Renovation cost</span><span class="val"><?php echo esc_html($reno); ?></span></div>
                            <div class="stat-col"><span class="label">Sold for</span><span class="val"><?php echo esc_html($sold); ?></span></div>
                        </div>
                    </div>

                    <!-- SECTION C: Numeric Pagination -->
                    <?php if ($attributes['showPagination']) : ?>
                        <div class="slider-numeric-pagination">
                            <span class="current"><?php echo sprintf('%02d', $index + 1); ?></span>
                            <span class="divider">/</span>
                            <span class="total"><?php echo sprintf('%02d', $count); ?></span>
                        </div>
                    <?php endif; ?>

                    <!-- SECTION B: Next Slide Box -->
                    <?php if ($count > 1) : ?>
                        <div class="next-slide-indicator">
                            <div class="next-image" style="background-image: url('<?php echo esc_url($next_featured_img); ?>');"></div>
                            <?php if ($attributes['showNavigation']) : ?>
                                <div class="next-controls">
                                    <button class="nav-prev">← PREV</button>
                                    <button class="nav-next">NEXT →</button>
                                </div>
                            <?php endif; ?>
                        </div>
                    <?php endif; ?>

                </div>
            </div>
        <?php endforeach; ?>
    </div>
</div>
<?php wp_reset_postdata(); ?>