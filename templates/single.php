<?php
/**
 * The template for displaying all single posts
 *
 * @package Foxtrot
 */

get_header();
?>

<main id="primary" class="site-main">
    <div class="container">
        <?php
        while ( have_posts() ) :
            the_post();

            // Load the content from template-parts/content-single.php
            get_template_part( 'template-parts/content', 'single' );

            // Previous/Next Post Navigation
            the_post_navigation(
                array(
                    'prev_text' => '<span class="nav-subtitle">' . esc_html__( 'Previous:', 'foxtrot' ) . '</span> <span class="nav-title">%title</span>',
                    'next_text' => '<span class="nav-subtitle">' . esc_html__( 'Next:', 'foxtrot' ) . '</span> <span class="nav-title">%title</span>',
                    'class'     => 'post-navigation',
                )
            );

            // Comments
            if ( comments_open() || get_comments_number() ) :
                comments_template();
            endif;

        endwhile; // End of the loop.
        ?>
    </div>
</main>

<?php
get_footer();