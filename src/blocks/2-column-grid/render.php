<?php
/**
 * Render Template: 2 Column Grid
 */

$wrapper_attributes = get_block_wrapper_attributes([
    'class' => 'foxtrot-block two-column-grid-block',
]);
?>
<div <?php echo $wrapper_attributes; ?>>
    <div class="two-column-grid-block__inner">
        <?php echo $content; ?>
    </div>
</div>