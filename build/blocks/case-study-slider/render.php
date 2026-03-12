<?php
/**
 * Render for Case Study Slider
 */

// Correct way to detect Block Editor (Gutenberg)
$is_editor_mode = (defined('REST_REQUEST') && REST_REQUEST && !empty($_GET['context']) && $_GET['context'] === 'edit') || is_admin();

// Attributes extraction
$posts_to_show   = isset($attributes['postsToShow']) ? intval($attributes['postsToShow']) : 6;
$order_by        = $attributes['orderBy'] ?? 'date';
$order           = $attributes['order'] ?? 'DESC';
$categories      = $attributes['selectedCategories'] ?? [];
$exclude_str     = $attributes['excludePosts'] ?? '';

// Swiper Behavior Settings
$autoplay        = $attributes['autoplay'] ?? false;
$autoplay_delay  = $attributes['autoplayDelay'] ?? 3000;
$speed           = $attributes['speed'] ?? 800;
$loop            = $attributes['loop'] ?? false;

// Query Arguments
$args = [
    'post_type'      => 'case-studies',
    'post_status'    => 'publish',
    'no_found_rows'  => false, // Set to false to get correct post count
    'orderby'        => sanitize_text_field($order_by),
    'order'          => sanitize_text_field($order),
    'posts_per_page' => $is_editor_mode ? 1 : $posts_to_show,
];

if (!empty($exclude_str)) {
    $args['post__not_in'] = array_map('intval', explode(',', $exclude_str));
}

if (!empty($categories)) {
    $args['tax_query'] = [['taxonomy' => 'case-study-categories', 'field' => 'term_id', 'terms' => $categories]];
}

$query = new WP_Query($args);
$total_posts = $query->post_count;
$is_slider = $total_posts > 1;

// Card Template Helper
if ( ! function_exists( 'render_case_study_card_template' ) ) {
    function render_case_study_card_template($current_post, $total_count) {
        $img_url = get_the_post_thumbnail_url(get_the_ID(), 'full');
        $style = $img_url ? sprintf("background-image: url('%s');", esc_url($img_url)) : '';
        
        // ACF fields
        $location               = get_field('location');
        $location_label         = get_acf_field_text('location', true);

        $value                  = get_field('value');
        $value_label            = get_acf_field_text('value', true);

        $renovation_cost        = get_field('renovation_cost');
        $renovation_cost_label  = get_acf_field_text('renovation_cost', true);

        $sold_for               = get_field('sold_for');
        $sold_for_label         = get_acf_field_text('sold_for', true);
        ?>
        <div class="case-study-card" style="<?php echo esc_attr($style); ?>">
            <div class="case-study-card__inner">
                <div class="case-study-card__details">
                    <?php if ($location) : ?>
                        <div class="location" title="<?php echo esc_html($location_label); ?>">
                            <?php echo esc_html($location); ?>
                        </div>
                    <?php endif; ?>
                    <h3 class="title"><?php the_title(); ?></h3>
                    <div class="content"><?php the_content(); ?></div>
                    <div class="attributes">
                        <?php if ($value) : ?>
                            <div class="attribute-item value">
                                <div class="label">
                                    <?php echo esc_html($value_label); ?>
                                </div>
                                <h4><?php echo esc_html($value); ?></h4>
                            </div>
                        <?php endif; ?>
                        <?php if ($renovation_cost) : ?>
                            <div class="attribute-item cost">
                                <div class="label">
                                    <?php echo esc_html($renovation_cost_label); ?>
                                </div>
                                <h4><?php echo esc_html($renovation_cost); ?></h4>
                            </div>
                        <?php endif; ?>
                        <?php if ($sold_for) : ?>
                            <div class="attribute-item sold-for">
                                <div class="label">
                                    <?php echo esc_html($sold_for_label); ?>
                                </div>
                                <h4><?php echo esc_html($sold_for); ?></h4>
                            </div>
                        <?php endif; ?>
                    </div>
                </div>
                <div class="case-study-card__footer">
                    <div class="pagination h4">
                        <span class="current"><?php echo sprintf('%02d', $current_post); ?></span>
                        <span class="separator">/</span>
                        <span class="total"><?php echo sprintf('%02d', $total_count); ?></span>
                    </div>
                    <div class="mobile-navigation">
                        <div class="swiper-button swiper-prev">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <g clip-path="url(#clip0_6614_1481)">
                                    <path d="M15.0396 8.00009H0.96036" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M6.67969 2.28027L0.959979 7.99998L6.67969 13.7197" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_6614_1481">
                                    <rect width="16" height="16" fill="white" transform="matrix(-1 0 0 1 16 0)"/>
                                    </clipPath>
                                </defs>
                            </svg>
                            <span class="text">
                                Prev
                            </span>
                        </div>
                        <div class="swiper-button swiper-next">
                            <span class="text">
                                Next
                            </span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <g clip-path="url(#clip0_6614_1489)">
                                    <path d="M0.96036 8.00009H15.0396" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M9.32031 2.28027L15.04 7.99998L9.32031 13.7197" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_6614_1489">
                                        <rect width="16" height="16" fill="white"/>
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <?php
    }
}

// =============================================================================
// EDITOR VIEW
// =============================================================================
if ($is_editor_mode) {
    echo '<div class="editor-version" style="border: 1px solid #ddd; padding: 20px; background: #f9f9f9;">';
    echo '<p style="text-align:center; font-size: 12px; color: #999;">EDITOR PREVIEW (Slider Disabled)</p>';
    if ($query->have_posts()) {
        while ($query->have_posts()) {
            $query->the_post();
            render_case_study_card_template($query->current_post + 1, $total_posts);
        }
    } else {
        echo '<p>No case studies found.</p>';
    }
    echo '</div>';
    wp_reset_postdata();
    return;
}

// =============================================================================
// FRONTEND VIEW
// =============================================================================
$config = [
    'slidesPerView' => 1,
    'speed'         => $speed,
    'loop'          => $loop,
    'autoHeight'    => false
];
if ($autoplay) {
    $config['autoplay'] = ['delay' => $autoplay_delay, 'disableOnInteraction' => false];
}

$wrapper_attrs = get_block_wrapper_attributes([
    'class' => 'foxtrot-block case-study-slider-block ' . ($is_slider ? 'is-slider' : 'no-slider'),
    'data-swiper-config' => $is_slider ? esc_attr(json_encode($config)) : null
]);
?>

<div <?php echo $wrapper_attrs; ?>>
    <div class="case-study-slider-block__inner">
        <?php if ($query->have_posts()) : ?>
            
            <div class="case-study-content <?php echo $is_slider ? 'swiper' : ''; ?>">
                <div class="swiper-wrapper">
                    <?php while ($query->have_posts()) : $query->the_post(); 
                        $thumb_url = get_the_post_thumbnail_url(get_the_ID(), 'large');
                    ?>
                        <div class="swiper-slide" data-next-thumb="<?php echo esc_url($thumb_url); ?>" data-next-title="<?php echo esc_html(get_the_title()); ?>">
                            <?php render_case_study_card_template($query->current_post + 1, $total_posts); ?>
                        </div>
                    <?php endwhile; wp_reset_postdata(); ?>
                </div>
            </div>

            <?php if ($is_slider) : ?>
                <div class="navigation">
                    <div class="next-slide-preview"></div>
                    <div class="nav-controls">
                        
                    <!-- prev -->
                        <div class="swiper-button swiper-prev">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <g clip-path="url(#clip0_6614_1481)">
                                    <path d="M15.0396 8.00009H0.96036" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M6.67969 2.28027L0.959979 7.99998L6.67969 13.7197" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_6614_1481">
                                    <rect width="16" height="16" fill="white" transform="matrix(-1 0 0 1 16 0)"/>
                                    </clipPath>
                                </defs>
                            </svg>
                            <span class="text">
                                Prev
                            </span>
                        </div>

                        <div class="divider"></div>
                        
                        <!-- next -->
                        <div class="swiper-button swiper-next">
                            <span class="text">
                                Next
                            </span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <g clip-path="url(#clip0_6614_1489)">
                                    <path d="M0.96036 8.00009H15.0396" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M9.32031 2.28027L15.04 7.99998L9.32031 13.7197" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_6614_1489">
                                        <rect width="16" height="16" fill="white"/>
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>

                    </div>
                </div>
            <?php endif; ?>

        <?php endif; ?>
    </div>
</div>