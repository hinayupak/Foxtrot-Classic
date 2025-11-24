<?php
/**
 * Theme Setup and Configuration
 *
 * @package Foxtrot
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'foxtrot_setup' ) ) :
	function foxtrot_setup() {
		// ... existing code ...
		load_theme_textdomain( 'foxtrot', get_template_directory() . '/languages' );
		add_theme_support( 'automatic-feed-links' );
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'editor-styles' );
		add_editor_style( 'build/index.css' );

		add_theme_support(
			'html5',
			array(
				'search-form',
				'comment-form',
				'comment-list',
				'gallery',
				'caption',
				'style',
				'script',
			)
		);

		// Enable Custom Logo with Flexible Dimensions (Skip Crop)
		add_theme_support(
			'custom-logo',
			array(
				// Setting these to null or very large numbers ensures almost any image fits
				'height'               => null, 
				'width'                => null,
				'flex-height'          => true,
				'flex-width'           => true,
				'header-text'          => array( 'site-title', 'site-description' ),
				'unlink-homepage-logo' => true, 
			)
		);

		register_nav_menus(
			array(
				'primary' => esc_html__( 'Primary Menu', 'foxtrot' ),
				'footer'  => esc_html__( 'Footer Menu', 'foxtrot' ),
			)
		);
	}
endif;
add_action( 'after_setup_theme', 'foxtrot_setup' );

/**
 * Allow SVG Uploads
 */
function foxtrot_mime_types( $mimes ) {
	$mimes['svg'] = 'image/svg+xml';
	return $mimes;
}
add_filter( 'upload_mimes', 'foxtrot_mime_types' );

/**
 * Set the content width in pixels.
 * 
 * We use 1728px (approx 90vw of a 1920px screen) because 
 * this variable requires an integer for PHP calculations.
 */
function foxtrot_content_width() {
	$GLOBALS['content_width'] = apply_filters( 'foxtrot_content_width', 1728 );
}
add_action( 'after_setup_theme', 'foxtrot_content_width', 0 );