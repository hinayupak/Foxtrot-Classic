<?php
/**
 * Blog Posts Page (Settings → Reading)
 */
get_header();
?>

<main id="primary" class="site-main blog-index">

  <?php if ( have_posts() ) : ?>

    <header class="archive-header">
      <h1 class="archive-title">
        <?php echo esc_html( get_the_title( get_option( 'page_for_posts' ) ) ); ?>
      </h1>
    </header>

    <?php
    while ( have_posts() ) :
      the_post();
      get_template_part( 'template-parts/content', 'archive' );
    endwhile;

    the_posts_pagination();

  else :

    get_template_part( 'template-parts/content', 'none' );

  endif;
  ?>

</main>

<?php get_footer(); ?>
