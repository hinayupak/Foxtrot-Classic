<?php
/**
 * Render Template: Tab Panel Block
 *
 */

// Initialize block variables.
$label    = $attributes['label'] ?? 'New Tab';
$tab_id   = $attributes['tabId'] ?? '';
$panel_id = 'panel-' . $tab_id;

// Retrieve the active tab ID passed via the parent block's context.
$active_tab_id_from_context = $context['foxtrot/activeTabId'] ?? '';

/**
 * State Management: Determine Active Status
 * 
 * Logic flow:
 * 1. Validate against the explicit activeTabId stored in the parent block.
 * 2. Fallback: If no ID is stored, the first child in the rendering sequence 
 *    is designated as the active panel.
 */
$is_active = false;

if ( ! empty( $active_tab_id_from_context ) ) {
    // Explicitly set active state if IDs match.
    $is_active = ( $active_tab_id_from_context === $tab_id );
} else {
    /**
     * Sequential Initialization Fallback
     * 
     * Uses a global state tracker to ensure only one panel is active per parent
     * container when no user-defined default is present.
     */
    global $foxtrot_tabs_rendered_states;
    
    // Ensure the state tracker is initialized.
    if ( ! isset( $foxtrot_tabs_rendered_states ) ) {
        $foxtrot_tabs_rendered_states = [];
    }

    // Assign active state to the first rendered child in the current block instance.
    if ( ! isset( $foxtrot_tabs_rendered_states['current_active'] ) ) {
        $is_active = true;
        $foxtrot_tabs_rendered_states['current_active'] = $tab_id;
    }
}

// Prepare HTML classes and ARIA attributes based on state.
$active_class  = $is_active ? ' active' : '';
$aria_selected = $is_active ? 'true' : 'false';
$hidden_attr   = $is_active ? '' : ' hidden';

// Merge custom classes with standard block wrapper attributes.
$wrapper_attributes = get_block_wrapper_attributes([
    'class' => 'foxtrot-block tab-panel-block' . $active_class,
]);
?>

<div <?php echo $wrapper_attributes; ?>>
    <!-- Tab Trigger: Functions as Accordion Header (Mobile) and Tab Button (Desktop) -->
    <button 
        class="tab-trigger<?php echo $active_class; ?>" 
        role="tab" 
        aria-selected="<?php echo $aria_selected; ?>" 
        aria-controls="<?php echo $panel_id; ?>" 
        id="<?php echo $tab_id; ?>"
        tabindex="<?php echo $is_active ? '0' : '-1'; ?>"
    >
        <span class="tab-trigger-text"><?php echo wp_kses_post( $label ); ?></span>
    </button>

    <!-- Tab Panel Content: Handles semantic content area and accessibility relationships -->
    <div 
        class="tab-panel<?php echo $active_class; ?>" 
        role="tabpanel" 
        id="<?php echo $panel_id; ?>" 
        aria-labelledby="<?php echo $tab_id; ?>"
        <?php echo $hidden_attr; ?>
    >
        <div class="tab-panel-block__inner">
            <?php echo $content; ?>
        </div>
    </div>
</div>