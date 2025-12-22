<?php
/**
 * Render template for the Foxtrot Newsletter Block.
 */

// Attributes
$featured_image_url = $attributes['featuredImageUrl'] ?? '';
$heading = $attributes['heading'] ?? '';
$subheading = $attributes['subheading'] ?? '';
$shortcode = $attributes['shortcode'] ?? '';
$bottom_text = $attributes['bottomText'] ?? '';

$wrapper_attributes = get_block_wrapper_attributes( [
    'class' => 'foxtrot-block newsletter-block',
] );
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="newsletter-block__inner">
        
        <!-- Left Column -->
        <div class="col col-image">
            <?php if ( $featured_image_url ) : ?>
                <img 
                    src="<?php echo esc_url( $featured_image_url ); ?>" 
                    alt="<?php echo esc_attr( $heading ); ?>" 
                    class="newsletter-img"
                    loading="lazy" 
                />
            <?php endif; ?>
        </div>

        <!-- Right Column -->
        <div class="col col-content">
            
            <?php if ( $heading ) : ?>
                <h2 class="heading">
                    <?php echo wp_kses_post( $heading ); ?>
                </h2>
            <?php endif; ?>

            <?php if ( $subheading ) : ?>
                <div class="subheading">
                    <?php echo wp_kses_post( $subheading ); ?>
                </div>
            <?php endif; ?>

            <?php if ( $shortcode ) : ?>
                <div class="shortcode">
                    <?php echo do_shortcode( $shortcode ); ?>
                </div>
            <?php endif; ?>

            <?php if ( $bottom_text ) : ?>
                <div class="newsletter-bottom-text">
                    <?php echo wp_kses_post( $bottom_text ); ?>
                </div>
            <?php endif; ?>

        </div>
        
    </div>
</div>