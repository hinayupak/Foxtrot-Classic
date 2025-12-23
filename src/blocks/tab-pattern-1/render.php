<?php
/**
 * Render for Tab Pattern 1
 */

// 1. Get Attributes
$heading     = $attributes['heading'] ?? '';
$tab_titles  = $attributes['tabTitles'] ?? [];
$btn_text    = $attributes['btnText'] ?? '';
$btn_url     = $attributes['btnUrl'] ?? '#';
$btn_new_tab = $attributes['btnNewTab'] ?? false;

// 2. Prepare Button HTML
$btn_attrs = [
    'href'  => esc_url($btn_url),
    'class' => 'wp-block-button__link'
];

if ($btn_new_tab) {
    $btn_attrs['target'] = '_blank';
    $btn_attrs['rel']    = 'noopener noreferrer';
}

$btn_attr_string = '';
foreach ($btn_attrs as $key => $value) {
    $btn_attr_string .= $key . '="' . esc_attr($value) . '" ';
}

$button_html = '';
if ($btn_text) {
    $button_html = sprintf(
        '<div class="btn-container"><a %s>%s</a></div>',
        $btn_attr_string,
        esc_html($btn_text)
    );
}

// 3. Wrapper Attributes
$wrapper_attributes = get_block_wrapper_attributes([
    'class' => 'foxtrot-block tab-pattern-1-block'
]);
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="tab-pattern-1-block__inner">

        <!-- LEFT COLUMN: Navigation -->
        <div class="col col-left">
             <div class="row row-top">
                <?php if ($heading) : ?>
                    <h2 class="heading"><?php echo wp_kses_post($heading); ?></h2>
                <?php endif; ?>

                <!-- Tab Navigation Buttons -->
                <div class="tabs-navigation">
                    <?php foreach ($tab_titles as $index => $title) : ?>
                        <?php $active_class = ($index === 0) ? 'active' : ''; ?>
                        <button class="tab-btn <?php echo $active_class; ?>" data-tab-index="<?php echo esc_attr($index); ?>">
                            <span><?php echo esc_html($title); ?></span>
                        </button>
                    <?php endforeach; ?>
                </div>
             </div>

             <!-- Desktop Button (Hidden on Mobile via CSS) -->
             <?php if ($button_html) : ?>
                <div class="desktop-only">
                    <?php echo $button_html; ?>
                </div>
             <?php endif; ?>
        </div>

        <!-- RIGHT COLUMN: Content -->
        <div class="col col-right">
            <div class="foxtrot-tab-content">
                <?php echo $content; ?>
            </div>
        </div>

    </div>

    <!-- Mobile Button (Hidden on Desktop via CSS) -->
    <?php if ($button_html) : ?>
        <div class="row-mobile mobile-only">
            <?php echo $button_html; ?>
        </div>
    <?php endif; ?>
</div>