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

// ... (Keep existing text variables) ...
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
if ( $h_md ) $style_string .= " --hero-h-md: {$h_md};";
if ( $h_lg ) $style_string .= " --hero-h-lg: {$h_lg};";
if ( $h_xl ) $style_string .= " --hero-h-xl: {$h_xl};";
if ( $h_xxl ) $style_string .= " --hero-h-xxl: {$h_xxl};";

$wrapper_attributes = get_block_wrapper_attributes( [ 
    'class' => 'hero-block',
    'style' => $style_string 
] );
?>

<div <?php echo $wrapper_attributes; ?>>
    
    <div class="hero-block__bg">
        <?php if ( ! empty( $bg_video_url ) ) : ?>
            <video src="<?php echo esc_url( $bg_video_url ); ?>" autoplay muted loop playsinline></video>
        <?php else : ?>
            <img src="<?php echo esc_url( $bg_image_url ); ?>" alt="Hero Background">
        <?php endif; ?>
        
        <!-- UPDATED: Apply Filter from Attribute -->
        <div class="hero-block__overlay" style="background: <?php echo esc_attr( $bg_filter ); ?>"></div>
    </div>

    <div class="hero-block__content">
        <!-- ... (Keep existing content logic) ... -->
        <div class="hero-block__badge">
            <?php if ( $badge_image_url ) : ?>
                <img src="<?php echo esc_url( $badge_image_url ); ?>" alt="Badge Icon">
            <?php endif; ?>
            <span><?php echo wp_kses_post( $badge_text ); ?></span>
        </div>

        <?php echo sprintf( '<%1$s class="hero-block__title">%2$s</%1$s>', tag_escape( $heading_level ), wp_kses_post( $title ) ); ?>

        <div class="hero-block__desc">
            <?php echo wp_kses_post( $description ); ?>
        </div>

        <div class="hero-block__buttons">
            <?php if ( $btn_p_text ) : ?>
                <a 
                    href="<?php echo esc_url( $btn_p_url ); ?>" 
                    class="wp-block-button__link"
                    <?php echo $btn_p_new_tab ? 'target="_blank" rel="noopener noreferrer"' : ''; ?>
                >
                    <?php echo esc_html( $btn_p_text ); ?>
                </a>
            <?php endif; ?>

            <?php if ( $btn_s_text ) : ?>
                <a 
                    href="<?php echo esc_url( $btn_s_url ); ?>" 
                    class="wp-block-button__link is-style-outline"
                    <?php echo $btn_s_new_tab ? 'target="_blank" rel="noopener noreferrer"' : ''; ?>
                >
                    <?php echo esc_html( $btn_s_text ); ?>
                </a>
            <?php endif; ?>
        </div>

    </div>
</div>