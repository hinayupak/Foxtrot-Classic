<?php
/**
 * Render template for the Foxtrot Banner Pattern 1.
 */

// Attributes
$bg_image_url = $attributes['bgImageUrl'] ?? '';
$heading_level = $attributes['headingLevel'] ?? 'h2';
$title = $attributes['title'] ?? '';
$subheading = $attributes['subheading'] ?? '';

$btn_primary_text = $attributes['btnPrimaryText'] ?? '';
$btn_primary_url = $attributes['btnPrimaryUrl'] ?? '#';
$btn_primary_target = ! empty( $attributes['btnPrimaryNewTab'] ) ? '_blank' : '_self';

$btn_secondary_text = $attributes['btnSecondaryText'] ?? '';
$btn_secondary_url = $attributes['btnSecondaryUrl'] ?? '#';
$btn_secondary_target = ! empty( $attributes['btnSecondaryNewTab'] ) ? '_blank' : '_self';

// Dimensions
$min_height_sm = $attributes['minHeightSm'] ?? '384px';
$min_height_md = $attributes['minHeightMd'] ?? '';
$min_height_lg = $attributes['minHeightLg'] ?? '';
$min_height_xl = $attributes['minHeightXl'] ?? '';
$min_height_xxl = $attributes['minHeightXxl'] ?? '';

// Build Inline Styles
$inline_styles = [];

$inline_styles[] = "--banner-pattern-1-h-sm: {$min_height_sm}";
if ( $min_height_md ) $inline_styles[] = "--banner-pattern-1-h-md: {$min_height_md}";
if ( $min_height_lg ) $inline_styles[] = "--banner-pattern-1-h-lg: {$min_height_lg}";
if ( $min_height_xl ) $inline_styles[] = "--banner-pattern-1-h-xl: {$min_height_xl}";
if ( $min_height_xxl ) $inline_styles[] = "--banner-pattern-1-h-xxl: {$min_height_xxl}";

if ( $bg_image_url ) {
    $inline_styles[] = "background-image: url('" . esc_url( $bg_image_url ) . "')";
    $inline_styles[] = "background-size: cover";
    $inline_styles[] = "background-position: center";
}

// Join styles
$style_string = implode( '; ', $inline_styles );

// --- FIX: Add a trailing semicolon ---
// Without this, WP concatenates "384px" + "padding-top:..." resulting in "384pxpadding-top:..."
if ( ! empty( $style_string ) ) {
    $style_string .= ';';
}

$wrapper_attributes = get_block_wrapper_attributes( [
    'class' => 'foxtrot-block banner-pattern-1-block',
    'style' => $style_string,
] );
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="banner-pattern-1-block__inner">
        
        <div class="col col-left">
            <?php if ( $title ) : ?>
                <<?php echo esc_attr( $heading_level ); ?> class="heading">
                    <?php echo wp_kses_post( $title ); ?>
                </<?php echo esc_attr( $heading_level ); ?>>
            <?php endif; ?>

            <?php if ( $subheading ) : ?>
                <div class="banner-pattern-1-block__desc">
                    <?php echo wp_kses_post( $subheading ); ?>
                </div>
            <?php endif; ?>
        </div>

        <div class="col col-right">
            <div class="btn-container">
                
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
</div>