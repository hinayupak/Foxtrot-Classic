<?php
/**
 * Render template: Foxtrot Banner Pattern 3
 */

$min_height = ! empty( $attributes['minHeight'] ) ? $attributes['minHeight'] : '100px';

$wrapper_attributes = get_block_wrapper_attributes( [
    'class' => 'foxtrot-block banner-pattern-3-block',
    'style' => "--banner-pattern-3-block-min-height: {$min_height};",
] );
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="banner-pattern-3-block__inner">
        <?php echo $content; ?>
    </div>
</div>