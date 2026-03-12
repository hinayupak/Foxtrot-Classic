<?php
/**
 * Render for Foxtrot Two Column Grid
 */

// Get attributes safely
$heading             = $attributes['heading'] ?? '';
$long_text           = $attributes['longText'] ?? '';
$btn_text            = $attributes['btnText'] ?? '';
$btn_url             = $attributes['btnUrl'] ?? '#';
$btn_new_tab         = $attributes['btnNewTab'] ?? false;
$open_on_hover       = $attributes['openOnHover'] ?? false;
$accordion_redirect  = $attributes['accordionRedirectUrl'] ?? '';

// Setup Button Attributes
$btn_attrs = [
    'href'  => esc_url($btn_url),
    'class' => 'wp-block-button__link'
];

if ($btn_new_tab) {
    $btn_attrs['target'] = '_blank';
    $btn_attrs['rel']    = 'noopener noreferrer';
}

// Convert button attrs array to string
$btn_attr_string = '';
foreach ($btn_attrs as $key => $value) {
    $btn_attr_string .= $key . '="' . esc_attr($value) . '" ';
}

// Prepare Wrapper Attributes (Adds spacing + your custom classes)
$wrapper_attributes = get_block_wrapper_attributes([
    'class' => 'foxtrot-block section-pattern-4-block',
    'data-open-on-hover' => $open_on_hover ? 'true' : 'false',
    'data-accordion-redirect' => esc_url($accordion_redirect),
]);

?>

<div <?php echo $wrapper_attributes; ?>>

    <div class="section-pattern-4-block__inner">
        <div class="col col-left">
            <?php if ($heading) : ?>
                <h2 class="heading"><?php echo wp_kses_post($heading); ?></h2>
            <?php endif; ?>

            <?php if ($long_text) : ?>
                <div class="long-text"><?php echo wp_kses_post($long_text); ?></div>
            <?php endif; ?>

            <?php if ($btn_text) : ?>
                <div class="btn-container">
                    <a <?php echo $btn_attr_string; ?>>
                        <?php echo esc_html($btn_text); ?>
                    </a>
                </div>
            <?php endif; ?>
        </div>

        <div class="col col-right">
            <div class="foxtrot-accordion-group">
                <?php echo $content; ?>
            </div>
        </div>

        <?php if ($btn_text) : ?>
            <div class="col col-mobile">
                <div class="btn-container">
                    <a <?php echo $btn_attr_string; ?>>
                        <?php echo esc_html($btn_text); ?>
                    </a>
                </div>
            </div>
        <?php endif; ?>
    </div>

</div>