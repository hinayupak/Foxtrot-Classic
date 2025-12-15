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
        add_theme_support( 'wp-block-styles' );
		add_editor_style( 'build/style-theme.css' );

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
                'footer-1'  => esc_html__( 'Footer 1', 'foxtrot' ),
                'footer-2'  => esc_html__( 'Footer 2', 'foxtrot' ),
				'footer-3'  => esc_html__( 'Footer 3', 'foxtrot' ),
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
 * Add Header/Footer Embed Areas to Customizer
 */
function foxtrot_customize_embed( $wp_customize ) {

    // Panel or Section
    $wp_customize->add_section(
        'foxtrot_embed_section',
        array(
            'title'    => __( 'Embed', 'foxtrot' ),
            'priority' => 80,
        )
    );

    /* --------------------------
       HEADER EMBED AREA
    --------------------------- */
    $wp_customize->add_setting(
        'foxtrot_header_embed',
        array(
            'default'           => '',
            'sanitize_callback' => 'wp_kses_post', // Allows safe scripts
        )
    );

    $wp_customize->add_control(
        'foxtrot_header_embed_control',
        array(
            'label'       => __( 'Header Embed Code', 'foxtrot' ),
            'description' => __( 'This will be inserted inside <head>. Useful for meta tags, verification codes, global scripts.', 'foxtrot' ),
            'section'     => 'foxtrot_embed_section',
            'settings'    => 'foxtrot_header_embed',
            'type'        => 'textarea',
        )
    );

    /* --------------------------
       FOOTER EMBED AREA
    --------------------------- */
    $wp_customize->add_setting(
        'foxtrot_footer_embed',
        array(
            'default'           => '',
            'sanitize_callback' => 'wp_kses_post',
        )
    );

    $wp_customize->add_control(
        'foxtrot_footer_embed_control',
        array(
            'label'       => __( 'Footer Embed Code', 'foxtrot' ),
            'description' => __( 'Inserted before </body>. Good for tracking scripts, analytics, and pixel codes.', 'foxtrot' ),
            'section'     => 'foxtrot_embed_section',
            'settings'    => 'foxtrot_footer_embed',
            'type'        => 'textarea',
        )
    );
}
add_action( 'customize_register', 'foxtrot_customize_embed' );
/* --------------------------
	HEADER EMBED AREA
--------------------------- */
function foxtrot_print_header_embed() {
    $code = get_theme_mod( 'foxtrot_header_embed', '' );
    if ( ! empty( $code ) ) {
        echo "\n<!-- Foxtrot Header Embed -->\n" . $code . "\n";
    }
}
add_action( 'wp_head', 'foxtrot_print_header_embed', 99 );
/* --------------------------
	FOOTER EMBED AREA
--------------------------- */
function foxtrot_print_footer_embed() {
    $code = get_theme_mod( 'foxtrot_footer_embed', '' );
    if ( ! empty( $code ) ) {
        echo "\n<!-- Foxtrot Footer Embed -->\n" . $code . "\n";
    }
}
add_action( 'wp_footer', 'foxtrot_print_footer_embed', 99 );


/**
 * Add Social Links to Customizer
 */
function foxtrot_customize_social_links( $wp_customize ) {

    // Section
    $wp_customize->add_section(
        'foxtrot_social_links_section',
        array(
            'title'    => __( 'Social Links', 'foxtrot' ),
            'priority' => 85,
        )
    );

    /* --------------------------
       FACEBOOK
    --------------------------- */
    $wp_customize->add_setting(
        'foxtrot_social_facebook',
        array(
            'default'           => '',
            'sanitize_callback' => 'esc_url_raw',
        )
    );

    $wp_customize->add_control(
        'foxtrot_social_facebook_control',
        array(
            'label'       => __( 'Facebook URL', 'foxtrot' ),
            'description' => __( 'Enter full link including https://', 'foxtrot' ),
            'section'     => 'foxtrot_social_links_section',
            'settings'    => 'foxtrot_social_facebook',
            'type'        => 'url',
        )
    );

    /* --------------------------
       LINKEDIN
    --------------------------- */
    $wp_customize->add_setting(
        'foxtrot_social_linkedin',
        array(
            'default'           => '',
            'sanitize_callback' => 'esc_url_raw',
        )
    );

    $wp_customize->add_control(
        'foxtrot_social_linkedin_control',
        array(
            'label'       => __( 'LinkedIn URL', 'foxtrot' ),
            'description' => __( 'Enter full link including https://', 'foxtrot' ),
            'section'     => 'foxtrot_social_links_section',
            'settings'    => 'foxtrot_social_linkedin',
            'type'        => 'url',
        )
    );

    /* --------------------------
       INSTAGRAM
    --------------------------- */
    $wp_customize->add_setting(
        'foxtrot_social_instagram',
        array(
            'default'           => '',
            'sanitize_callback' => 'esc_url_raw',
        )
    );

    $wp_customize->add_control(
        'foxtrot_social_instagram_control',
        array(
            'label'       => __( 'Instagram URL', 'foxtrot' ),
            'description' => __( 'Enter full link including https://', 'foxtrot' ),
            'section'     => 'foxtrot_social_links_section',
            'settings'    => 'foxtrot_social_instagram',
            'type'        => 'url',
        )
    );
}
add_action( 'customize_register', 'foxtrot_customize_social_links' );


/**
 * Add Site Links (Email & Phone) to Customizer
 */
function foxtrot_customize_site_links( $wp_customize ) {

    // Section
    $wp_customize->add_section(
        'foxtrot_site_links_section',
        array(
            'title'    => __( 'Site Links', 'foxtrot' ),
            'priority' => 82, // between Embed (80) and Social Links (85)
        )
    );

    /* --------------------------
       EMAIL
    --------------------------- */
    $wp_customize->add_setting(
        'foxtrot_site_email',
        array(
            'default'           => '',
            'sanitize_callback' => 'sanitize_email',
        )
    );

    $wp_customize->add_control(
        'foxtrot_site_email_control',
        array(
            'label'       => __( 'Email Address', 'foxtrot' ),
            'description' => __( 'Used for contact links, footer, and theme integrations.', 'foxtrot' ),
            'section'     => 'foxtrot_site_links_section',
            'settings'    => 'foxtrot_site_email',
            'type'        => 'email',
        )
    );

    /* --------------------------
       PHONE
    --------------------------- */
    $wp_customize->add_setting(
        'foxtrot_site_phone',
        array(
            'default'           => '',
            'sanitize_callback' => 'sanitize_text_field',
        )
    );

    $wp_customize->add_control(
        'foxtrot_site_phone_control',
        array(
            'label'       => __( 'Phone Number', 'foxtrot' ),
            'description' => __( 'Do not include spaces unless required (e.g., +63 900 000 0000).', 'foxtrot' ),
            'section'     => 'foxtrot_site_links_section',
            'settings'    => 'foxtrot_site_phone',
            'type'        => 'text',
        )
    );
}
add_action( 'customize_register', 'foxtrot_customize_site_links' );


/**
 * Allow SVG Uploads
 */
function foxtrot_mime_types( $mimes ) {
    $mimes['svg'] = 'image/svg+xml';
    $mimes['svgz'] = 'image/svg+xml';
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