<?php
/**
 * Render for Timeline Carousel
 */

$wrapper_attributes = get_block_wrapper_attributes( [
    'class' => 'foxtrot-block timeline-carousel-block',
] );

$heading  = $attributes['heading'] ?? '';
$longText = $attributes['longText'] ?? '';

// Settings
$autoplay        = $attributes['autoplay'] ?? false;
$autoplay_delay  = $attributes['autoplayDelay'] ?? 3000;
$speed           = $attributes['speed'] ?? 800;
$loop            = $attributes['loop'] ?? false;

// Fallback for slides per view if not defined
$mobile_slides = $slides_view['mobile'] ?? 1;

$config = [
    'slidesPerView'      => (float)$mobile_slides,
    'spaceBetween'       => 0,
    'speed'              => (int)$speed,
    'loop'               => (bool)$loop,
    
    // Default (Mobile)
    'slidesPerGroup'     => 1, 
    'slidesPerGroupSkip' => 0,
    
    'navigation'         => [
        'nextEl' => '.swiper-next',
        'prevEl' => '.swiper-prev',
    ],
    'breakpoints'   => [
        768  => [ 'slidesPerView'  => 2, 'slidesPerGroup' => 2 ],
        1024 => [ 'slidesPerView' => 3, 'slidesPerGroup' => 3 ],
        1440 => [ 'slidesPerView' => 4, 'slidesPerGroup' => 4 ],
        1600 => [ 'slidesPerView'  => 5, 'slidesPerGroup' => 5, ],
    ]
];

if ($autoplay) {
    $config['autoplay'] = ['delay' => (int)$autoplay_delay, 'disableOnInteraction' => false];
}

// --- Icons ---
$icon_prev = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22.5 12H1.5M10 3.5L1.5 12L10 20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>';
$icon_next = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.5 12H22.5M14 3.5L22.5 12L14 20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>';
?>

<div <?php echo $wrapper_attributes; ?> data-config='<?php echo json_encode($config); ?>'>
    <div class="timeline-carousel-block__inner">

        <div class="row row-top">
            <div class="col col-left">
                <?php if ( ! empty( $heading ) ) : ?>
                    <h2 class="heading">
                        <?php echo wp_kses_post( $heading ); ?>
                    </h2>
                <?php endif; ?>

                <?php if ( ! empty( $longText ) ) : ?> 
                    <div class="long-text">
                        <?php echo wp_kses_post( $longText ); ?>
                    </div>
                <?php endif; ?>
            </div>

            <div class="col col-right visible-desktop">
                <div class="individual-navigation">
                    <div class="card-button card-prev"><?php echo $icon_prev; ?></div>
                    <div class="card-button card-next"><?php echo $icon_next; ?></div>
                </div>
                <!-- Group skip -->
                <!-- <div class="group-skip-navigation">
                    <div class="nav-controls">
                        <div class="swiper-button swiper-prev"><?php echo $icon_prev; ?></div>
                        <div class="swiper-button swiper-next"><?php echo $icon_next; ?></div>
                    </div>
                </div> -->
            </div>
        </div>

        <div class="row row-bottom">
            <!-- Swiper Container -->
            <div class="swiper timeline-swiper">
                <div class="swiper-wrapper">
                    <?php 
                        /**
                         * To make Swiper work, every block inside $content 
                         * needs the 'swiper-slide' class.
                         */
                        echo str_replace('timeline-card', 'timeline-card swiper-slide', $content);
                    ?>
                </div>
            </div>

            <div class="visible-mobile">
                <div class="individual-navigation">
                    <div class="card-button card-prev"><?php echo $icon_prev; ?></div>
                    <div class="card-button card-next"><?php echo $icon_next; ?></div>
                </div>
            </div>
        </div>

    </div>
</div>