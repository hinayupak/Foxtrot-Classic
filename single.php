<?php
/**
 * Single Post Template
 */
get_header();
?>

<main id="primary" class="site-main single-post none-gutenberg">
    <div class="container">
        <?php
            if ( have_posts() ) :
                while ( have_posts() ) :
                    the_post();

                    get_template_part( 'template-parts/content', 'single' );

                    // Optional: comments
                    // if ( comments_open() || get_comments_number() ) {
                    //     comments_template();
                    // }

                endwhile;
            endif;
        ?>
    </div>
</main>

<?php get_footer(); ?>
