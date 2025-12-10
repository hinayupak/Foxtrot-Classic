<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Enqueue Scripts and Styles
 */
function foxtrot_scripts() {
    // 1. Update the asset file path to 'theme.asset.php'
    $asset_file_path = get_template_directory() . '/build/theme.asset.php';

    if ( file_exists( $asset_file_path ) ) {
        $asset_file = include $asset_file_path;
    } else {
        $asset_file = array( 'dependencies' => array(), 'version' => '1.0.0' );
    }

    wp_enqueue_style( 'foxtrot-google-fonts', 'https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;700&family=Inter:wght@400;600&display=swap', array(), null );
    
    // 2. Update CSS filename: 'style-index.css' -> 'theme.css'
    wp_enqueue_style( 'foxtrot-style', get_template_directory_uri() . '/build/style-theme.css', array(), $asset_file['version'] );
    

    // 3. Update JS filename: 'index.js' -> 'theme.js'
    wp_enqueue_script( 'foxtrot-script', get_template_directory_uri() . '/build/theme.js', $asset_file['dependencies'], $asset_file['version'], true );
}
add_action( 'wp_enqueue_scripts', 'foxtrot_scripts' );


/**
 * Inc Files
 */
require get_template_directory() . '/inc/setup.php';
require get_template_directory() . '/inc/editor-settings.php';
require get_template_directory() . '/inc/blocks.php';


/**
* Load CPTs
*/
foreach (glob(get_theme_file_path() . '/inc/post-types/*.php') as $file) {
    require_once $file;
}