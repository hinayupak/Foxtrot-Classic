<?php
/**
 * Render template for Form Block
 */

$wrapper_attributes = get_block_wrapper_attributes([
    'class' => 'foxtrot-block form-block'
]);

$form_code = isset($attributes['formCode']) ? $attributes['formCode'] : '';
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="form-block__inner">
        <div class="wp-block-columns is-not-stacked-on-mobile">
            
            <div class="wp-block-column">
                <?php echo $content; ?>
            </div>

            <div class="wp-block-column">
                <?php if ( ! empty( $form_code ) ) : ?>
                    <div class="foxtrot-form-container">
                        <?php 
                            /**
                             * We use do_shortcode to process tags like [gravityform] or [contact-form-7].
                             * If it's a script or iframe, do_shortcode will simply return the string 
                             * allowing the embed to work.
                             */
                            echo do_shortcode( $form_code ); 
                        ?>
                    </div>
                <?php endif; ?>
            </div>

        </div>
    </div>
</div>