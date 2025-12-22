<?php
/**
 * Render for Tab Carousel Block
 */

// Attributes
$heading     = $attributes['heading'] ?? '';
$tab_titles  = $attributes['tabTitles'] ?? [];
$slides_view = $attributes['slidesPerView'] ?? ['mobile' => 1.2, 'tablet' => 2.2, 'desktop' => 3.2, 'xl' => 4, 'xxl' => 4];

// Behavior
$autoplay       = $attributes['autoplay'] ?? false;
$autoplay_delay = $attributes['autoplayDelay'] ?? 3000;
$speed          = $attributes['speed'] ?? 800;
$loop           = $attributes['loop'] ?? false;
$show_nav       = $attributes['showNavigation'] ?? true;
$show_dots      = $attributes['showPagination'] ?? true;

// Swiper Config
$config = [
    'slidesPerView' => (float)$slides_view['mobile'],
    'spaceBetween'  => 20,
    'speed'         => $speed,
    'loop'          => $loop,
    'navigation'    => $show_nav, 
    'pagination'    => $show_dots,
    'breakpoints'   => [
        768  => ['slidesPerView' => (float)$slides_view['tablet']],
        1024 => ['slidesPerView' => (float)$slides_view['desktop']],
        1440 => ['slidesPerView' => (float)$slides_view['xl']],
        1600 => ['slidesPerView' => (float)$slides_view['xxl']],
    ]
];

if ($autoplay) {
    $config['autoplay'] = ['delay' => $autoplay_delay, 'disableOnInteraction' => false];
}

$wrapper_attrs = get_block_wrapper_attributes([
    'class' => 'foxtrot-block tab-carousel-block',
    'data-swiper-config' => esc_attr(json_encode($config))
]);

// Icons
$icon_prev = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><g clip-path="url(#clip0_6614_451)"><path d="M22.5595 11.9999H1.44054" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.02 3.42017L1.44046 11.9997L10.02 20.5793" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="clip0_6614_451"><rect width="24" height="24" fill="white" transform="matrix(-1 0 0 1 24 0)"/></clipPath></defs></svg>';
$icon_next = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><g clip-path="url(#clip0_6614_455)"><path d="M1.44054 11.9999H22.5595" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.98 3.42017L22.5595 11.9997L13.98 20.5793" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="clip0_6614_455"><rect width="24" height="24" fill="white"/></clipPath></defs></svg>';

?>

<div <?php echo $wrapper_attrs; ?>>
    <div class="tab-carousel-block__inner">

        <!-- Top -->
        <?php if ($heading) : ?>
            <div class="row row-top">
                <h2 class="heading"><?php echo wp_kses_post($heading); ?></h2>
            </div>
        <?php endif; ?>

        <!-- Middle -->
        <div class="row row-middle">
            
            <div class="tabs-navigation">
                <?php foreach ($tab_titles as $index => $title) : ?>
                    <?php $active_class = ($index === 0) ? 'active' : ''; ?>
                    <button class="tab-btn <?php echo $active_class; ?>" data-tab-index="<?php echo esc_attr($index); ?>">
                        <span><?php echo esc_html($title); ?></span>
                    </button>
                <?php endforeach; ?>
            </div>

            <!-- Desktop Navigation -->
            <?php if ($show_nav && !empty($tab_titles)) : ?>
                <div class="slider-navigation desktop-nav">
                    <?php foreach ($tab_titles as $index => $title) : ?>
                        <?php $style = ($index === 0) ? '' : 'display: none;'; ?>
                        <div class="nav-controls" data-index="<?php echo esc_attr($index); ?>" style="<?php echo esc_attr($style); ?>">
                            <div class="swiper-button swiper-button-prev"><?php echo $icon_prev; ?></div>
                            <div class="swiper-button swiper-button-next"><?php echo $icon_next; ?></div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>

        <!-- Bottom -->
        <div class="row row-bottom">
            <div class="tabs-content">
                <?php echo $content; ?>
            </div>

            <?php if ($show_dots && !empty($tab_titles)) : ?>
                <div class="slider-pagination">
                    <?php foreach ($tab_titles as $index => $title) : ?>
                        <?php $style = ($index === 0) ? '' : 'display: none;'; ?>
                        <div class="pagination-controls" data-index="<?php echo esc_attr($index); ?>" style="<?php echo esc_attr($style); ?>">
                            <div class="swiper-pagination"></div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>

        <!-- Mobile -->
        <div class="row row-mobile">
            <?php if ($show_nav && !empty($tab_titles)) : ?>
                <div class="slider-navigation mobile-nav">
                    <?php foreach ($tab_titles as $index => $title) : ?>
                        <?php $style = ($index === 0) ? '' : 'display: none;'; ?>
                        <div class="nav-controls" data-index="<?php echo esc_attr($index); ?>" style="<?php echo esc_attr($style); ?>">
                            <div class="swiper-button swiper-button-prev"><?php echo $icon_prev; ?></div>
                            <div class="swiper-button swiper-button-next"><?php echo $icon_next; ?></div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>

    </div>
</div>