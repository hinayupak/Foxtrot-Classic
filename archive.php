<?php
/**
 * Archive Template
 * Categories, Tags, Author, Date, CPT archives
 */
get_header();
?>

<main id="primary" class="site-main blog-archive">

  <?php if ( have_posts() ) : ?>

    <header class="archive-header">
      <?php
        the_archive_title( '<h1 class="archive-title">', '</h1>' );
        the_archive_description( '<div class="archive-description">', '</div>' );
      ?>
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
