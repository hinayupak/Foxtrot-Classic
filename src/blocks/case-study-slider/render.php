<?php
/**
 * Render for Case Study Slider
 */

// Detection logic
$is_editor_mode = (defined('REST_REQUEST') && REST_REQUEST && !empty($_GET['context']) && $_GET['context'] === 'edit') || is_admin();

$posts_to_show   = isset($attributes['postsToShow']) ? intval($attributes['postsToShow']) : 6;

// Query Attributes
$order_by        = $attributes['orderBy'] ?? 'date';
$order           = $attributes['order'] ?? 'DESC';
$categories      = $attributes['selectedCategories'] ?? [];
$exclude_str     = $attributes['excludePosts'] ?? '';

// Behavior
$autoplay        = $attributes['autoplay'] ?? false;
$autoplay_delay  = $attributes['autoplayDelay'] ?? 3000;
$speed           = $attributes['speed'] ?? 800;
$loop            = $attributes['loop'] ?? false;
$show_nav        = true;
$show_pagination = false;

// Query Arguments
$args = [
    'post_type'      => 'case-studies',
    'post_status'    => 'publish',
    'no_found_rows'  => true,
    'orderby'        => sanitize_text_field($order_by),
    'order'          => sanitize_text_field($order),
];

// Handle Posts Limit (Editor vs Frontend)
if ( $is_editor_mode ) {
    $args['posts_per_page'] = 2; // Show only 2 in editor for speed
} else {
    $args['posts_per_page'] = $posts_to_show;
}

// Exclusions
if ( ! empty($exclude_str) ) {
    $exclude_ids = array_map('intval', explode(',', $exclude_str));
    $args['post__not_in'] = $exclude_ids;
}

// Taxonomy Filter
if ( ! empty($categories) ) {
    $args['tax_query'] = [
        [
            'taxonomy' => 'case-study-categories',
            'field'    => 'term_id',
            'terms'    => $categories,
        ]
    ];
}

// Swiper Config
$config = [
    'slidesPerView' => 1,
    'speed'         => $speed,
    'loop'          => $loop,
    'navigation'    => $show_nav, 
    'pagination'    => $show_pagination,
    'autoHeight'    => true
];

if ($autoplay) {
    $config['autoplay'] = ['delay' => $autoplay_delay, 'disableOnInteraction' => false];
}

$query = new WP_Query($args);

// Move helper function outside or wrap it to prevent "Redeclare function" errors
if ( ! function_exists( 'render_case_study_card_template' ) ) {
    function render_case_study_card_template($current_post, $total_posts) {
            $location = get_field('location'); 
            $value = get_field('value'); 
            $renovation_cost = get_field('renovation_cost'); 
            $sold_for = get_field('sold_for');

            // background style
            $img_url = get_the_post_thumbnail_url(get_the_ID(), 'full');
            $style  = 'background: ';
            $style .= 'linear-gradient(0deg, rgba(34,34,34,0.50) 0%, rgba(34,34,34,0.70) 100%)';
            if ( $img_url ) {
                $style .= ", url('" . esc_url($img_url) . "')";
            }
        ?>
        <div class="case-study-card" style="<?php echo esc_attr($style); ?>">
            <div class="case-study-card__inner">
                <div class="case-study-card__details">

                    <?php if ($location) : ?>
                        <div class="location">
                            <?php echo esc_html($location); ?>
                        </div>
                    <?php endif; ?>

                    <h3 class="title">
                        <?php the_title(); ?>
                    </h3>

                    <div class="content">
                        <?php the_content(); ?>
                    </div>

                    <div class="attributes">
                        <?php if ($value) : ?>
                            <div class="attribute-item value">
                                <div class="label">Value</div>
                                <h4><?php echo esc_html($value); ?></h4>
                            </div>
                        <?php endif; ?>

                        <?php if ($renovation_cost) : ?>
                            <div class="divider"></div>
                            <div class="attribute-item renovation-cost">
                                <div class="label">Renovation cost</div>
                                <h4><?php echo esc_html($renovation_cost); ?></h4>
                            </div>
                        <?php endif; ?>

                        <?php if ($sold_for) : ?>
                            <div class="divider"></div>
                            <div class="attribute-item sold-for">
                                <div class="label">Sold for</div>
                                <h4><?php echo esc_html($sold_for); ?></h4>
                            </div>
                        <?php endif; ?>
                        
                    </div>
                </div>

                <div class="case-study-card__footer">
                    <div class="pagination h4">
                        <span class="current"><?php echo sprintf('%02d', $current_post); ?></span>
                        <span class="separator">/</span>
                        <span class="total"><?php echo sprintf('%02d', $total_posts); ?></span>
                    </div>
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
    echo '<div class="editor-version" style="border: 2px dashed #ccc; padding: 20px;">';
    echo '<p style="text-align:center; font-weight:bold;">Editor Preview (Slider disabled)</p>';
    ?>

    <h3>args</h3>
    <?php
        echo '<pre>';
        print_r($args);
        echo '</pre>';
    ?>
    <h3>config</h3>
    <?php
        echo '<pre>';
        print_r($config);
        echo '</pre>';
    ?>

    <?php
    if ( $query->have_posts() ) {
        while ( $query->have_posts() ) {
            $query->the_post();
            render_case_study_card_template();
        }
    } else {
        echo '<p style="text-align:center;">' . __('No case study found.', 'foxtrot') . '</p>';
    }
    echo '</div>';
    wp_reset_postdata();
    return; // Stop here so the frontend HTML below isn't rendered in the editor
}

// =============================================================================
// FRONTEND VIEW
// =============================================================================
$wrapper_attrs = get_block_wrapper_attributes([
    'class' => 'foxtrot-block case-study-slider-block',
    'data-swiper-config' => esc_attr(json_encode($config))
]);
?>

<div <?php echo $wrapper_attrs; ?>>
    <div class="case-study-slider-block__inner">
        <!-- <?php
            echo '<pre>';
            print_r($args);
            echo '</pre>';
        ?>
        <hr>
        <?php
            echo '<pre>';
            print_r($config);
            echo '</pre>';
        ?>
        <hr> -->
        <?php if ($query->have_posts()) : ?>
            <div class="case-study-content">
                <div class="swiper-wrapper">
                    <?php while ($query->have_posts()) : $query->the_post(); ?>
                        <div class="swiper-slide">
                            <?php
                            $current_post = $query->current_post + 1;
                            $total_posts  = $query->post_count;
                            render_case_study_card_template($current_post, $total_posts); ?>
                        </div>
                    <?php endwhile; wp_reset_postdata(); ?>
                </div>
            </div>

            <div class="nav-controls">
                <div class="swiper-button swiper-button-prev">prev</div>
                <div class="swiper-button swiper-button-next">next</div>
            </div>

        <?php endif; ?>
    </div>
</div>