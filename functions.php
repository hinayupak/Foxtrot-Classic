<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Enqueue Scripts and Styles
 */
function foxtrot_scripts() {
	$asset_file_path = get_template_directory() . '/build/index.asset.php';

	if ( file_exists( $asset_file_path ) ) {
		$asset_file = include $asset_file_path;
	} else {
		$asset_file = array( 'dependencies' => array(), 'version' => '1.0.0' );
	}

	wp_enqueue_style( 'foxtrot-google-fonts', 'https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;700&family=Inter:wght@400;600&display=swap', array(), null );
	wp_enqueue_style( 'foxtrot-style', get_template_directory_uri() . '/build/style-index.css', array(), $asset_file['version'] );
	wp_enqueue_script( 'foxtrot-script', get_template_directory_uri() . '/build/index.js', $asset_file['dependencies'], $asset_file['version'], true );
}
add_action( 'wp_enqueue_scripts', 'foxtrot_scripts' );


/**
 * Inc Files
 */
require get_template_directory() . '/inc/setup.php';
require get_template_directory() . '/inc/editor-settings.php';