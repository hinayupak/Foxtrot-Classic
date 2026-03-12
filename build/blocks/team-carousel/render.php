<?php
/**
 * Render for Team Carousel
 */

// Attributes
$heading         = $attributes['heading'] ?? '';
$posts_to_show   = isset($attributes['postsToShow']) ? intval($attributes['postsToShow']) : 6;
$space_between   = isset($attributes['spaceBetween']) ? intval($attributes['spaceBetween']) : 20;
$is_editor_mode  = $attributes['isEditorPreview'] ?? false; 

// buttons
$btn_primary_text = $attributes['btnPrimaryText'] ?? '';
$btn_primary_url = $attributes['btnPrimaryUrl'] ?? '#';
$btn_primary_target = ! empty( $attributes['btnPrimaryNewTab'] ) ? '_blank' : '_self';

$btn_secondary_text = $attributes['btnSecondaryText'] ?? '';
$btn_secondary_url = $attributes['btnSecondaryUrl'] ?? '#';
$btn_secondary_target = ! empty( $attributes['btnSecondaryNewTab'] ) ? '_blank' : '_self';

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

// Behavior
$disable_card_hover  = !empty($attributes['disableCardHover']);

// 2. Build Query Arguments
$args = [
    'post_type'      => 'team-members',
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
            'taxonomy' => 'team-member-categories', // Ensure this matches your registered Taxonomy slug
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

// Team Card template
if ( ! function_exists( 'render_team_card_template' ) ) {
    function render_team_card_template($disable_card_hover = false) {
        $position = get_field('position');
        $linkedin = get_field('socials')['linkedin'] ?? '';
        $facebook = get_field('socials')['facebook'] ?? '';
        $img_url  = get_the_post_thumbnail_url(get_the_ID(), 'large');

        // Add class to conditionally disable hover
        $card_classes = ['team-card'];
        if ($disable_card_hover) {
            $card_classes[] = 'disable-card-hover';
        }
        ?>
        <div class="<?php echo esc_attr(implode(' ', $card_classes)); ?>">

            <div class="static">
                <div class="featured-image">
                    <?php if ($img_url) : ?>
                        <img src="<?php echo esc_url($img_url); ?>" alt="<?php the_title_attribute(); ?>">
                    <?php else: ?>
                        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 0 0'%3E%3Crect fill='gray'/%3E%3C/svg%3E"
                            alt="<?php the_title_attribute(); ?>"
                        />
                    <?php endif; ?>
                </div>

                <div class="texts">
                    <h5 class="title">
                        <?php the_title(); ?>
                    </h5>
                
                    <?php if ($position) : ?>
                        <div class="position">
                            <?php echo esc_html($position); ?>
                        </div>
                    <?php endif; ?>

                    <!-- socials -->
                    <?php if ($linkedin || $facebook) : ?>
                        <div class="socials">
                            <?php if ($linkedin) : ?>
                                <a href="<?php echo esc_html($linkedin); ?>" target="_blank" rel="nofollow">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
                                        <path d="M4.22222 2.11111C4.22222 3.23211 3.47278 4.19689 2.11006 4.19689C0.827556 4.19689 0 3.287 0 2.166C0 1.01544 0.802222 0 2.11111 0C3.42 0 4.19689 0.960556 4.22222 2.11111ZM0 19V5.27778H4.22222V19H0ZM6.33333 9.96867C6.33333 8.33783 6.2795 6.97511 6.22567 5.79817H10.0193L10.2072 7.61689H10.2874C10.8216 6.76083 12.1304 5.50578 14.3218 5.50578C16.9944 5.50578 19 7.29494 19 11.1446V19H14.7778V11.7578C14.7778 10.0753 14.1371 8.79172 12.6667 8.79172C11.5457 8.79172 10.9841 9.6995 10.6896 10.4479C10.5819 10.716 10.5556 11.0897 10.5556 11.4644V19H6.33333V9.96867Z" fill="#fff"/>
                                    </svg>
                                </a>
                            <?php endif; ?>

                            <?php if ($facebook) : ?>
                                <a href="<?php echo esc_html($facebook); ?>" target="_blank" rel="nofollow">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="18" viewBox="0 0 10 18" fill="none">
                                        <path d="M7.21675 0C6.00825 0 4.84925 0.4806 3.99471 1.33607C3.14017 2.19155 2.6601 3.35182 2.6601 4.56164V7.10137H0.221675C0.0995073 7.10137 0 7.2 0 7.32329V10.6767C0 10.799 0.0985221 10.8986 0.221675 10.8986H2.6601V17.7781C2.6601 17.9004 2.75862 18 2.88177 18H6.23153C6.35369 18 6.4532 17.9014 6.4532 17.7781V10.8986H8.9133C9.01478 10.8986 9.10345 10.8296 9.12808 10.731L9.96552 7.37753C9.97376 7.34481 9.97443 7.31064 9.9675 7.27761C9.96056 7.24459 9.94619 7.21358 9.92548 7.18696C9.90477 7.16033 9.87827 7.13878 9.84799 7.12395C9.81771 7.10912 9.78445 7.1014 9.75074 7.10137H6.4532V4.56164C6.4532 4.46126 6.47295 4.36187 6.51132 4.26913C6.5497 4.17639 6.60594 4.09212 6.67684 4.02114C6.74774 3.95016 6.83191 3.89386 6.92455 3.85545C7.01719 3.81703 7.11648 3.79726 7.21675 3.79726H9.77832C9.90049 3.79726 10 3.69863 10 3.57534V0.221918C10 0.0996163 9.90148 0 9.77832 0H7.21675Z" fill="#fff"/>
                                    </svg>
                                </a>
                            <?php endif; ?>
                        </div>
                    <?php endif; ?>
                </div>
            </div>

            <div class="hovered">
                <div class="texts">
                    <h5 class="title">
                        <?php the_title(); ?>
                    </h5>
                    
                    <?php if ($position) : ?>
                        <div class="position">
                            <?php echo esc_html($position); ?>
                        </div>
                    <?php endif; ?>

                    <hr>

                    <div class="content">
                        <?php the_content(); ?>
                    </div>
                </div>

                <?php if ($linkedin || $facebook) : ?>
                    <!-- socials -->
                    <div class="socials">
                        <?php if ($linkedin) : ?>
                            <a href="<?php echo esc_html($linkedin); ?>" target="_blank" rel="nofollow">
                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
                                    <path d="M4.22222 2.11111C4.22222 3.23211 3.47278 4.19689 2.11006 4.19689C0.827556 4.19689 0 3.287 0 2.166C0 1.01544 0.802222 0 2.11111 0C3.42 0 4.19689 0.960556 4.22222 2.11111ZM0 19V5.27778H4.22222V19H0ZM6.33333 9.96867C6.33333 8.33783 6.2795 6.97511 6.22567 5.79817H10.0193L10.2072 7.61689H10.2874C10.8216 6.76083 12.1304 5.50578 14.3218 5.50578C16.9944 5.50578 19 7.29494 19 11.1446V19H14.7778V11.7578C14.7778 10.0753 14.1371 8.79172 12.6667 8.79172C11.5457 8.79172 10.9841 9.6995 10.6896 10.4479C10.5819 10.716 10.5556 11.0897 10.5556 11.4644V19H6.33333V9.96867Z" fill="#2F372F"/>
                                </svg>
                            </a>
                        <?php endif; ?>

                        <?php if ($facebook) : ?>
                            <a href="<?php echo esc_html($facebook); ?>" target="_blank" rel="nofollow">
                                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="18" viewBox="0 0 10 18" fill="none">
                                    <path d="M7.21675 0C6.00825 0 4.84925 0.4806 3.99471 1.33607C3.14017 2.19155 2.6601 3.35182 2.6601 4.56164V7.10137H0.221675C0.0995073 7.10137 0 7.2 0 7.32329V10.6767C0 10.799 0.0985221 10.8986 0.221675 10.8986H2.6601V17.7781C2.6601 17.9004 2.75862 18 2.88177 18H6.23153C6.35369 18 6.4532 17.9014 6.4532 17.7781V10.8986H8.9133C9.01478 10.8986 9.10345 10.8296 9.12808 10.731L9.96552 7.37753C9.97376 7.34481 9.97443 7.31064 9.9675 7.27761C9.96056 7.24459 9.94619 7.21358 9.92548 7.18696C9.90477 7.16033 9.87827 7.13878 9.84799 7.12395C9.81771 7.10912 9.78445 7.1014 9.75074 7.10137H6.4532V4.56164C6.4532 4.46126 6.47295 4.36187 6.51132 4.26913C6.5497 4.17639 6.60594 4.09212 6.67684 4.02114C6.74774 3.95016 6.83191 3.89386 6.92455 3.85545C7.01719 3.81703 7.11648 3.79726 7.21675 3.79726H9.77832C9.90049 3.79726 10 3.69863 10 3.57534V0.221918C10 0.0996163 9.90148 0 9.77832 0H7.21675Z" fill="#2F372F"/>
                                </svg>
                            </a>
                        <?php endif; ?>
                    </div>
                <?php endif; ?>
            </div>


        </div>
        <?php
    }
}

// =============================================================================
// MODE A: EDITOR PREVIEW
// =============================================================================
if ( $is_editor_mode ) {
    if ( $query->have_posts() ) {
        $cols = isset($slides_view['desktop']) ? max(1, floor($slides_view['desktop'])) : 3;
        echo '<div class="editor-team-grid" style="display: grid; grid-template-columns: repeat(' . esc_attr($cols) . ', 1fr); gap: ' . esc_attr($space_between) . 'px;">';
        while ( $query->have_posts() ) {
            $query->the_post();
            render_team_card_template($disable_card_hover); 
        }
        echo '</div>';
        
        // Notice if filtered result is small but limit is large
        if ( $posts_to_show > 3 ) {
             echo '<div style="margin-top:10px; font-size:11px; color:#888; text-align:center;">' . sprintf(__('Editor preview limited to 3 items. Frontend will show %s items.', 'foxtrot'), ($posts_to_show == -1 ? 'all' : $posts_to_show)) . '</div>';
        }
    } else {
        echo '<p style="text-align:center; padding: 20px; color:#666;">' . __('No teams found with these filters.', 'foxtrot') . '</p>';
    }
    wp_reset_postdata();
    return; 
}

// =============================================================================
// MODE B: FRONTEND
// =============================================================================
$config = [
    'slidesPerView' => (float)$slides_view['mobile'],
    'spaceBetween'  => $space_between,
    'speed'         => $speed,
    'loop'          => $loop,
    'navigation'    => $show_nav, 
    'pagination'    => $show_dots,
    'autoHeight'    => false,
    'breakpoints'   => [
        768  => ['slidesPerView' => (float)$slides_view['tablet']],
        1024 => ['slidesPerView' => (float)$slides_view['desktop']],
        1440 => ['slidesPerView' => (float)$slides_view['xl']],
        1600 => ['slidesPerView' => (float)$slides_view['xxl']],
    ],
    'keyboard' => [
        'enabled' => true,
        'onlyInViewport' => true
    ]
];

if ($autoplay) {
    $config['autoplay'] = ['delay' => $autoplay_delay, 'disableOnInteraction' => false];
}

$icon_prev = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M22.5 12H1.5M10 3.5L1.5 12L10 20.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$icon_next = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M1.5 12H22.5M14 3.5L22.5 12L14 20.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

$wrapper_attrs = get_block_wrapper_attributes([
    'class' => 'foxtrot-block team-carousel-block',
    'data-swiper-config' => esc_attr(json_encode($config))
], $attributes);

$anchor = ! empty( $attributes['anchor'] ) ? 'id="' . esc_attr( $attributes['anchor'] ) . '"' : '';
?>

<div <?php echo $anchor . ' ' . $wrapper_attrs; ?>>
    <div class="team-carousel-block__inner">

        <!-- Top -->
        <div class="row row-top">
            <div class="col col-left">
                <?php if ($heading) : ?>
                    <h2 class="heading"><?php echo wp_kses_post($heading); ?></h2>
                <?php endif; ?>
            </div>

            <div class="col col-right">
                <div class="btn-container desktop-btn-container">
                    <?php if ( $btn_primary_text ) : ?>
                        <a 
                            class="wp-block-button__link" 
                            href="<?php echo esc_url( $btn_primary_url ); ?>"
                            target="<?php echo esc_attr( $btn_primary_target ); ?>"
                            rel="<?php echo $btn_primary_target === '_blank' ? 'noopener noreferrer' : ''; ?>"
                        >
                            <?php echo esc_html( $btn_primary_text ); ?>
                        </a>
                    <?php endif; ?>

                    <?php if ( $btn_secondary_text ) : ?>
                        <a 
                            class="wp-block-button__link is-style-outline" 
                            href="<?php echo esc_url( $btn_secondary_url ); ?>"
                            target="<?php echo esc_attr( $btn_secondary_target ); ?>"
                            rel="<?php echo $btn_secondary_target === '_blank' ? 'noopener noreferrer' : ''; ?>"
                            style="display: inline-flex; align-items: center; gap: 8px;"
                        >
                            <span><?php echo esc_html( $btn_secondary_text ); ?></span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none">
                                <path d="M1 6.5H16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </a>
                    <?php endif; ?>
                </div>
            </div>
        </div>

        <!-- Middle -->
        <div class="row row-middle">
            <?php if ($query->have_posts()) : ?>
                <div class="team-content swiper">
                    <div class="swiper-wrapper">
                        <?php while ($query->have_posts()) : $query->the_post(); ?>
                            <div class="swiper-slide">
                                <?php render_team_card_template($disable_card_hover); ?>
                            </div>
                        <?php endwhile; wp_reset_postdata(); ?>
                    </div>
                </div>
            <?php endif; ?>
        </div>

        <!-- Pagination -->
        <?php if ($show_dots && $query->have_posts()) : ?>
            <div class="row row-pagination">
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

        <!-- Mobile Buttons -->
        <?php if ($show_nav && $query->have_posts()) : ?>
            <div class="btn-container mobile-btn-container">
                <?php if ( $btn_primary_text ) : ?>
                    <a 
                        class="wp-block-button__link" 
                        href="<?php echo esc_url( $btn_primary_url ); ?>"
                        target="<?php echo esc_attr( $btn_primary_target ); ?>"
                        rel="<?php echo $btn_primary_target === '_blank' ? 'noopener noreferrer' : ''; ?>"
                    >
                        <?php echo esc_html( $btn_primary_text ); ?>
                    </a>
                <?php endif; ?>

                <?php if ( $btn_secondary_text ) : ?>
                    <a 
                        class="wp-block-button__link is-style-outline" 
                        href="<?php echo esc_url( $btn_secondary_url ); ?>"
                        target="<?php echo esc_attr( $btn_secondary_target ); ?>"
                        rel="<?php echo $btn_secondary_target === '_blank' ? 'noopener noreferrer' : ''; ?>"
                        style="display: inline-flex; align-items: center; gap: 8px;"
                    >
                        <span><?php echo esc_html( $btn_secondary_text ); ?></span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none">
                            <path d="M1 6.5H16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </a>
                <?php endif; ?>
            </div>
        <?php endif; ?>

    </div>
</div>