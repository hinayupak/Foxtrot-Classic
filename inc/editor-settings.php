<?php
/**
 * Editor Settings & Meta Registration
 */


/**
 * Register Meta Keys for REST API
 */
function foxtrot_register_meta() {
    // Header Overlay Key
    register_post_meta( '', '_foxtrot_header_overlay', array(
        'show_in_rest' => true,
        'single'       => true,
        'type'         => 'boolean',
        'auth_callback' => function() { return current_user_can( 'edit_posts' ); }
    ) );

    // Header Minimal
    register_post_meta( '', '_foxtrot_header_minimal', array(
        'show_in_rest' => true,
        'single'       => true,
        'type'         => 'boolean',
        'auth_callback' => function() { return current_user_can( 'edit_posts' ); }
    ) );

    // Footer Minimal
    register_post_meta( '', '_foxtrot_footer_minimal', array(
        'show_in_rest' => true,
        'single'       => true,
        'type'         => 'boolean',
        'auth_callback' => function() { return current_user_can( 'edit_posts' ); }
    ) );

    // Full Width Key
    register_post_meta( '', '_foxtrot_full_width', array(
        'show_in_rest' => true,
        'single'       => true,
        'type'         => 'boolean',
        'auth_callback' => function() { return current_user_can( 'edit_posts' ); }
    ) );

    // Hide Title (Boolean)
    register_post_meta( '', '_foxtrot_hide_title', array(
        'show_in_rest' => true,
        'single'       => true,
        'type'         => 'boolean',
        'auth_callback' => function() { return current_user_can( 'edit_posts' ); }
    ) );

    // Hide Footer (Boolean)
    register_post_meta( '', '_foxtrot_hide_footer', array(
        'show_in_rest' => true,
        'single'       => true,
        'type'         => 'boolean',
        'auth_callback' => function() { return current_user_can( 'edit_posts' ); }
    ) );

    // Header Code Injection (String)
    register_post_meta( '', '_foxtrot_code_head', array(
        'show_in_rest' => true,
        'single'       => true,
        'type'         => 'string',
        'auth_callback' => function() { return current_user_can( 'unfiltered_html' ); } 
    ) );

    // Footer Code Injection (String)
    register_post_meta( '', '_foxtrot_code_footer', array(
        'show_in_rest' => true,
        'single'       => true,
        'type'         => 'string',
        'auth_callback' => function() { return current_user_can( 'unfiltered_html' ); }
    ) );
}
add_action( 'init', 'foxtrot_register_meta' );


/**
 * Enqueue Editor Scripts (Sidebar JS)
 */
/**
 * Enqueue Editor-Only Assets (Sidebar / UI fixes)
 */
function foxtrot_enqueue_editor_assets() {
    $asset_file = get_template_directory() . '/build/editor.asset.php';

    if ( file_exists( $asset_file ) ) {
        $assets = require $asset_file;
        
        // This loads editor.css into the Admin Interface (Sidebar)
        wp_enqueue_style(
            'foxtrot-editor-ui',
            get_template_directory_uri() . '/build/editor.css',
            array(),
            $assets['version']
        );
        
        // This loads editor.js
        wp_enqueue_script(
            'foxtrot-editor-js',
            get_template_directory_uri() . '/build/editor.js',
            $assets['dependencies'],
            $assets['version'],
            true
        );
    }
}
add_action( 'enqueue_block_editor_assets', 'foxtrot_enqueue_editor_assets' );


/**
 * Body Classes (Frontend Logic)
 */
function foxtrot_body_classes( $classes ) {
    $post_id = get_the_ID();

    // Check Header Overlay
    if ( get_post_meta( $post_id, '_foxtrot_header_overlay', true ) ) {
        $classes[] = 'is-header-overlay';
    }

    // Check Header Minimal
    if ( get_post_meta( $post_id, '_foxtrot_header_minimal', true ) ) {
        $classes[] = 'is-header-minimal';
    }

    // Check Footer Minimal
    if ( get_post_meta( $post_id, '_foxtrot_footer_minimal', true ) ) {
        $classes[] = 'is-footer-minimal';
    }

    // Check Full Width
    if ( get_post_meta( $post_id, '_foxtrot_full_width', true ) ) {
        $classes[] = 'is-full-width';
    }

    // Check Hide Title
    if ( get_post_meta( $post_id, '_foxtrot_hide_title', true ) ) {
        $classes[] = 'hide-page-title';
    }

    // Check Hide Footer
    if ( get_post_meta( $post_id, '_foxtrot_hide_footer', true ) ) {
        $classes[] = 'hide-site-footer';
    }

    return $classes;
}
add_filter( 'body_class', 'foxtrot_body_classes' );


/**
 * Output Code in <head>
 */
function foxtrot_inject_header_code() {
    if ( is_singular() ) {
        $code = get_post_meta( get_the_ID(), '_foxtrot_code_head', true );
        if ( ! empty( $code ) ) {
            echo "<!-- Foxtrot Header Injection -->\n";
            echo $code . "\n";
            echo "<!-- End Injection -->\n";
        }
    }
}
add_action( 'wp_head', 'foxtrot_inject_header_code', 99 ); // Priority 99 to load late in head

/**
 * Output Code before </body>
 */
function foxtrot_inject_footer_code() {
    if ( is_singular() ) {
        $code = get_post_meta( get_the_ID(), '_foxtrot_code_footer', true );
        if ( ! empty( $code ) ) {
            echo "<!-- Foxtrot Footer Injection -->\n";
            echo $code . "\n";
            echo "<!-- End Injection -->\n";
        }
    }
}
add_action( 'wp_footer', 'foxtrot_inject_footer_code', 99 );