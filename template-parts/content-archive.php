<?php
/**
 * Archive / Blog card
 */
?>

<article id="post-<?php the_ID(); ?>" <?php post_class( 'archive-post card' ); ?>>
    <a href="<?php the_permalink(); ?>" class="card-inner card-link">

        <div class="card-body">

            <!-- temporarily hide as per clients request -->
            <!-- <div class="card-media">
                <?php
                    $thumb_id = get_post_thumbnail_id();

                    if ( $thumb_id && image_get_intermediate_size( $thumb_id, 'medium' ) ) :
                        echo wp_get_attachment_image( $thumb_id, 'medium', false, ['loading' => 'lazy'] );
                    else :
                ?>
                    <img
                        src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 4' preserveAspectRatio='none'><rect width='100%' height='100%' fill='%23000'/></svg>"
                        alt=""
                        aria-hidden="true"
                    >
                <?php endif; ?>
            </div> -->

            <h5 class="card-title">
                <?php the_title(); ?>
            </h5>

            <div class="card-excerpt">
                <?php echo wp_trim_words( get_the_excerpt(), 18, '...' ); ?>
            </div>

        </div>

        <!-- temporarily hide as per clients request -->
        <footer class="card-meta">
            <!--             
            <?php
            $categories = get_the_category();

            if ( ! empty( $categories ) ) : ?>
                <div class="meta-categories">
                    <?php foreach ( $categories as $category ) : 
                        // Change display name if category is "uncategorized"
                        $category_name = ( $category->slug === 'uncategorized' ) 
                            ? 'Resources' 
                            : $category->name;
                    ?>
                        <span class="meta-category">
                            <?php echo esc_html( $category_name ); ?>
                        </span>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>

            <time
                class="meta-date"
                datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>">
                <?php echo esc_html( get_the_date( 'M j, Y' ) ); ?>
            </time> -->

        </footer>

    </a>
</article>