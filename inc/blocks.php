<?php
/**
 * Block Registration & Patterns
 *
 * @package Foxtrot
 */

function foxtrot_register_custom_blocks() {
	// Path to the build directory where wp-scripts outputs the blocks
	$build_dir = get_template_directory() . '/build/blocks';

	// Check if the directory exists
	if ( ! file_exists( $build_dir ) ) {
		return;
	}

	// Get all subdirectories (which represent individual blocks)
	$block_directories = glob( $build_dir . '/*', GLOB_ONLYDIR );

	if ( $block_directories ) {
		foreach ( $block_directories as $block_dir ) {
			// Register the block using the block.json inside the build folder
			register_block_type( $block_dir . '/block.json' );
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