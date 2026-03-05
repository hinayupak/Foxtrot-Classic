<?php
/**
 * Render template: Tabs V2
 */

$inner_blocks = $block->parsed_block['innerBlocks'] ?? [];

if ( empty( $inner_blocks ) ) {
    return;
}

$instance_id = 'tabs-v2-' . bin2hex(random_bytes(4));

$wrapper_attributes = get_block_wrapper_attributes([
    'class' => 'foxtrot-block tabs-v2-block',
    'id'    => $instance_id
]);
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="tabs-v2-block__inner">
        
        <!-- Structural Navigation (Tablist) -->
        <div class="tabs-nav" role="tablist">
            <div class="tabs-nav__inner" role="tablist">
                <?php foreach ( $inner_blocks as $index => $inner_block ) : 
                    $is_active = ( 0 === $index );
                    $heading_text = sprintf( __( 'Tab %d', 'foxtrot' ), $index + 1 );
                    
                    foreach ( $inner_block['innerBlocks'] as $child ) {
                        if ( 'core/heading' === $child['blockName'] ) {
                            $heading_text = $child['attrs']['content'] ?? strip_tags( $child['innerHTML'] );
                            break;
                        }
                    }

                    $tab_id   = "{$instance_id}-btn-{$index}";
                    $panel_id = "{$instance_id}-panel-{$index}";
                    ?>
                    <button 
                        role="tab" 
                        aria-selected="<?php echo $is_active ? 'true' : 'false'; ?>" 
                        aria-controls="<?php echo esc_attr( $panel_id ); ?>" 
                        id="<?php echo esc_attr( $tab_id ); ?>"
                        class="tab-btn <?php echo $is_active ? 'is-active' : ''; ?>"
                        tabindex="<?php echo $is_active ? '0' : '-1'; ?>"
                    >
                        <?php echo wp_kses_post( $heading_text ); ?>
                    </button>
                <?php endforeach; ?>
            </div>
        </div>

        <!-- Structural Content Panels -->
        <div class="tabs-content-panels">
            <?php echo $content; ?>
        </div>
    </div>
</div>