<?php
/**
 * Render Template: Tabs Container
 */

$wrapper_attributes = get_block_wrapper_attributes([
    'class' => 'foxtrot-block tabs-block',
]);
?>
<div <?php echo $wrapper_attributes; ?>>
    <div class="tabs-block__inner" role="tablist">
        <?php echo $content; ?>
    </div>
</div>