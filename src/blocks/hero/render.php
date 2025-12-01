<?php
/**
 * Hero Block Template
 */

$attributes = $attributes ?? [];

// Media & Overlay
$bg_video_url   = $attributes['bgVideoUrl'] ?? '';
$bg_image_url   = $attributes['bgImageUrl'] ?? '';
$bg_filter      = $attributes['bgFilter'] ?? '';

$badge_image_url= $attributes['badgeImageUrl'] ?? '';
$badge_text     = $attributes['badgeText'] ?? '';

$heading_level  = $attributes['headingLevel'] ?? 'h1';
$title          = $attributes['title'] ?? '';
$description    = $attributes['description'] ?? '';

// ... (Keep existing button variables) ...
$btn_p_text     = $attributes['btnPrimaryText'] ?? '';
$btn_p_url      = $attributes['btnPrimaryUrl'] ?? '#';
$btn_p_new_tab  = $attributes['btnPrimaryNewTab'] ?? false;

$btn_s_text     = $attributes['btnSecondaryText'] ?? '';
$btn_s_url      = $attributes['btnSecondaryUrl'] ?? '#';
$btn_s_new_tab  = $attributes['btnSecondaryNewTab'] ?? false;

// Height Variables
$h_sm = $attributes['minHeightSm'] ?? '400px';
$h_md = $attributes['minHeightMd'] ?? '';
$h_lg = $attributes['minHeightLg'] ?? '';
$h_xl = $attributes['minHeightXl'] ?? '';
$h_xxl = $attributes['minHeightXxl'] ?? '';

// Wrapper Style (CSS Variables)
$style_string = "--hero-h-sm: {$h_sm};";
if ( ! empty( $h_md ) ) $style_string .= " --hero-h-md: {$h_md};";
if ( ! empty( $h_lg ) ) $style_string .= " --hero-h-lg: {$h_lg};";
if ( ! empty( $h_xl ) ) $style_string .= " --hero-h-xl: {$h_xl};";
if ( ! empty( $h_xxl ) ) $style_string .= " --hero-h-xxl: {$h_xxl};";

$wrapper_attributes = get_block_wrapper_attributes( [ 
    'class' => 'foxtrot-block hero-block',
    'style' => $style_string 
] );
?>

<div <?php echo $wrapper_attributes; ?>>

    <?php if ( $bg_video_url || $bg_image_url || $bg_filter ) : ?>
        <div class="hero-block__background">

            <?php if ( $bg_video_url ) : ?>
                <video 
                    class="hero-block__video"
                    src="<?php echo esc_url( $bg_video_url ); ?>" 
                    autoplay muted loop playsinline
                    <?php echo $bg_image_url ? 'poster="' . esc_url( $bg_image_url ) . '"' : ''; ?>
                ></video>
            <?php elseif ( $bg_image_url ) : ?>
                <div 
                    class="hero-block__image" 
                    style="background-image: url('<?php echo esc_url( $bg_image_url ); ?>');"
                ></div>
            <?php endif; ?>

            <?php if ( $bg_filter ) : ?>
                <div class="hero-block__overlay" style="background: <?php echo esc_attr( $bg_filter ); ?>"></div>
            <?php endif; ?>

        </div>
    <?php endif; ?>

    <div class="hero-block__inner">

        <div class="hero-block__row hero-block__row--top">

            <?php if ( $badge_image_url || $badge_text ) : ?>
                <div class="hero-block__badge">

                    <?php if ( $badge_image_url ) : ?>
                        <img 
                            class="hero-block__badge-image"
                            src="<?php echo esc_url( $badge_image_url ); ?>" 
                            alt="<?php echo esc_attr( $badge_text ); ?>"
                        >
                    <?php endif; ?>

                    <?php if ( $badge_text ) : ?>
                        <div class="hero-block__badge-text">
                            <?php echo wp_kses_post( do_shortcode( $badge_text ) ); ?>
                        </div>
                    <?php endif; ?>

                </div>
            <?php endif; ?>

            <?php if ( ! empty( $title ) ) : ?>
                <<?php echo $heading_level; ?> class="hero-block__heading">
                    <?php echo wp_kses_post( do_shortcode( $title ) ); ?>
                </<?php echo $heading_level; ?>>
            <?php endif; ?>

        </div>

        <div class="hero-block__row hero-block__row--bottom">

            <?php if ( $btn_p_text || $btn_s_text ) : ?>
                <div class="hero-block__buttons">

                    <?php if ( $btn_p_text ) : ?>
                        <a 
                            class="wp-block-button__link"
                            href="<?php echo esc_url( $btn_p_url ); ?>" 
                            <?php echo $btn_p_new_tab ? 'target="_blank" rel="noopener noreferrer"' : ''; ?>
                        >
                            <span><?php echo esc_html( $btn_p_text ); ?></span>
                        </a>
                    <?php endif; ?>

                    <?php if ( $btn_s_text ) : ?>
                        <a 
                            class="wp-block-button__link is-style-outline"
                            href="<?php echo esc_url( $btn_s_url ); ?>" 
                            <?php echo $btn_s_new_tab ? 'target="_blank" rel="noopener noreferrer"' : ''; ?>
                        >
                            <span><?php echo esc_html( $btn_s_text ); ?></span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none">
                                <path d="M1 6.5H16" stroke="#F8CF48" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="#F8CF48" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </a>
                    <?php endif; ?>

                </div>
            <?php endif; ?>

            <?php if ( $description ) : ?>
                <div class="hero-block__description">
                    <?php echo wp_kses_post( do_shortcode( $description ) ); ?>
                </div>
            <?php endif; ?>

        </div>

    </div>
</div>