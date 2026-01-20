<?php
/**
 * Archive / Blog card
 */
?>

<article id="post-<?php the_ID(); ?>" <?php post_class( 'archive-post' ); ?>>

  <?php if ( has_post_thumbnail() ) : ?>
    <a href="<?php the_permalink(); ?>" class="archive-thumb">
      <?php the_post_thumbnail( 'large' ); ?>
    </a>
  <?php endif; ?>

  <div class="archive-content">

    <header class="entry-header">
      <h2 class="entry-title">
        <a href="<?php the_permalink(); ?>">
          <?php the_title(); ?>
        </a>
      </h2>
    </header>

    <div class="entry-excerpt">
      <?php the_excerpt(); ?>
    </div>

  </div>

</article>
