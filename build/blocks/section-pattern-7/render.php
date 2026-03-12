<?php
/**
 * Section Pattern 7 Block
 */
$is_reversed = $attributes['isReversed'] ?? false;

// Classes array
$classes = [ 'foxtrot-block section-pattern-7-block' ];

// If reversed layout class
if ( $is_reversed ) {
    $classes[] = 'is-reversed';
}

$wrapper_attributes = get_block_wrapper_attributes( [
    'class' => implode( ' ', $classes ),
] );
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="section-pattern-7-block__inner">
        <?php echo $content; ?>
    </div>
</div>