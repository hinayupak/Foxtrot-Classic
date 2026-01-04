<?php
/**
 * Hero Pattern 2 Render Template
 */

$bg_video_url = $attributes['bgVideoUrl'] ?? '';
$bg_image_url = $attributes['bgImageUrl'] ?? '';
$bg_filter    = $attributes['bgFilter'] ?? '';

// Build Height Styles
$h_sm  = $attributes['minHeightSm']  ?? '421px';
$styles = [ "--hero-2-h-sm: {$h_sm};" ];
if ( !empty($attributes['minHeightMd']) ) $styles[] = "--hero-2-h-md: {$attributes['minHeightMd']};";
if ( !empty($attributes['minHeightLg']) ) $styles[] = "--hero-2-h-lg: {$attributes['minHeightLg']};";

$wrapper_attributes = get_block_wrapper_attributes( [ 
    'class' => 'foxtrot-block hero-2-block',
    'style' => implode( ' ', $styles )
] );
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="hero-2-block__background">
        <?php if ( $bg_video_url ) : ?>
            <video src="<?php echo esc_url( $bg_video_url ); ?>" autoplay muted loop playsinline></video>
        <?php elseif ( $bg_image_url ) : ?>
            <img src="<?php echo esc_url( $bg_image_url ); ?>" alt="" loading="lazy" />
        <?php endif; ?>

        <?php if ( $bg_filter ) : ?>
            <div class="hero-2-block__overlay" style="background: <?php echo esc_attr( $bg_filter ); ?>;"></div>
        <?php endif; ?>
    </div>

    <div class="hero-2-block__inner">
        <?php echo $content; ?>
    </div>
</div>