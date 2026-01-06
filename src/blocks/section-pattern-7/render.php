<?php
/**
 * Section Pattern 6 Block
 */

$wrapper_attributes = get_block_wrapper_attributes( [
    'class' => 'foxtrot-block section-pattern-7-block',
] );
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="section-pattern-6-block__inner">
        <?php echo $content; ?>
    </div>
</div>