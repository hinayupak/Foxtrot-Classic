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
 * Add Overlay Logo to the Customizer
 */
function foxtrot_customize_register( $wp_customize ) {

    // Section: you can place this inside an existing section if preferred.
    $wp_customize->add_section(
        'foxtrot_overlay_logo_section',
        array(
            'title'    => __( 'Overlay Logo', 'foxtrot' ),
            'priority' => 30,
        )
    );

    // Setting
    $wp_customize->add_setting(
        'foxtrot_overlay_logo',
        array(
            'sanitize_callback' => 'absint',
        )
    );

    // Control = Image Upload
    $wp_customize->add_control(
        new WP_Customize_Media_Control(
            $wp_customize,
            'foxtrot_overlay_logo_control',
            array(
                'label'     => __( 'Upload Overlay Logo', 'foxtrot' ),
                'section'   => 'foxtrot_overlay_logo_section',
                'settings'  => 'foxtrot_overlay_logo',
                'mime_type' => 'image',
            )
        )
    );
}
add_action( 'customize_register', 'foxtrot_customize_register' );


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