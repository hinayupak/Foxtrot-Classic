<?php
/**
 * Block Registration & Patterns
 *
 * @package Foxtrot
 */

function foxtrot_register_custom_blocks() {
    // 1. Define the build directory path
    $build_dir = get_template_directory() . '/build/blocks';

    // 2. Performance: Early exit if the directory doesn't exist (prevents I/O operations)
    if ( ! is_dir( $build_dir ) ) {
        return;
    }

    // 3. Scan for directories only
    $block_directories = glob( $build_dir . '/*', GLOB_ONLYDIR );

    // 4. Safety: If glob fails or returns empty, stop here
    if ( empty( $block_directories ) || ! is_array( $block_directories ) ) {
        return;
    }

    foreach ( $block_directories as $block_dir ) {
        // 5. Robustness: Only register if block.json explicitly exists
        if ( file_exists( $block_dir . '/block.json' ) ) {
            register_block_type( $block_dir );
        }
    }
}
add_action( 'init', 'foxtrot_register_custom_blocks' );


/**
 * Register Custom Block Category & Move to Top
 */
function foxtrot_block_categories( $categories, $post ) {
	return array_merge(
		array(
			array(
				'slug'  => 'foxtrot',
				'title' => __( 'Foxtrot Blocks', 'foxtrot' ),
			),
		),
		$categories
	);
}
add_filter( 'block_categories_all', 'foxtrot_block_categories', 99, 2 );


/**
 * OPTIONAL: Restrict blocks to only yours + essential WP blocks
 * Uncomment if you want to clean up the editor.
 */
/*
function foxtrot_allowed_block_types( $allowed_block_types, $editor_context ) {
	return array(
		'core/paragraph',
		'core/heading',
		'core/list',
		'core/image',
		'foxtrot/hero', // Your custom blocks
		// Add others here...
	);
}
add_filter( 'allowed_block_types_all', 'foxtrot_allowed_block_types', 10, 2 );
*/