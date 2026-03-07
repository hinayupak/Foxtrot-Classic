<?php
/**
 * Section Pattern 9 Block
 */

$wrapper_attributes = get_block_wrapper_attributes( [
    'class' => 'foxtrot-block section-pattern-9-block',
] );
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="section-pattern-9-block__inner">
        <!-- Animation is handled by global js in /modules/animation-counter.js -->
        <?php echo $content; ?>
    </div>
</div>