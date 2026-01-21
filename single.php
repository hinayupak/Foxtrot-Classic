<?php
/**
 * Single Post Template
 */
get_header();
?>

<main id="primary" class="site-main single-post none-gutenberg">
    <?php
        if ( have_posts() ) :
            while ( have_posts() ) :
                the_post();
                get_template_part( 'template-parts/content', 'single' );
            endwhile;
        endif;
    ?>
</main>

<?php get_footer(); ?>
