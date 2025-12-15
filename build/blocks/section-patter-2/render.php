<?php
/**
 * Render template for Section Pattern 2.
 */

$wrapper_attributes = get_block_wrapper_attributes( [
    'class' => 'foxtrot-block section-pattern-2-block',
] );

$heading = isset( $attributes['heading'] ) ? $attributes['heading'] : '';

?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="section-pattern-2-block__inner">
        
        <?php if ( ! empty( $heading ) ) : ?>
            <div class="row row-top">
                <h2 class="heading">
                    <?php echo wp_kses_post( $heading ); ?>
                </h2>
            </div>
        <?php endif; ?>

        <div class="row row-bottom">
            <?php echo $content; ?>
        </div>

    </div>
</div>