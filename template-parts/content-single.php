<?php
/**
 * Template part for displaying single post content
 *
 * @package Foxtrot
 */
?>

<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
    <header class="post-hero">
        <div class="inner">
            <h1 class="heading h2">
                <?php the_title(); ?>
            </h1>

            <?php if ( has_post_thumbnail() ) : ?>
                <figure class="media">
                    <?php the_post_thumbnail( 'full', ['loading' => 'eager'] ); ?>
                </figure>
            <?php endif; ?>
        </div>
    </header>

	<div class="post-body">
		<div class="post-layout">
			<div class="inner">

				<main class="content" id="post-content">
					<?php the_content(); ?>
				</main>

				<?php get_template_part( 'template-parts/sidebar', 'post' ); ?>

			</div>
		</div>

		<div class="post-separator">
			<hr>
		</div>

		<section class="post-related">
			<h2>Related articles</h2>
		</section>

		<?php get_template_part( 'template-parts/content', 'banner' ); ?>
	</div>
</article>
