<?php
/**
 * Template part for displaying related posts
 *
 * Related by category first, then fallback to fill slots
 *
 * @package Foxtrot
 */

$post_id        = get_the_ID();
$posts_per_page = 3;
$related_posts  = [];

/**
 * Get posts from the same categories
 */
$categories = wp_get_post_categories( $post_id );

if ( ! empty( $categories ) ) {
    $category_query = new WP_Query( [
        'post_type'           => 'post',
        'posts_per_page'      => $posts_per_page,
        'post__not_in'        => [ $post_id ],
        'category__in'        => $categories,
        'ignore_sticky_posts' => true,
        'no_found_rows'       => true,
    ] );

    if ( $category_query->have_posts() ) {
        $related_posts = $category_query->posts;
    }
}

/**
 * Fill remaining slots with any other posts
 */
$remaining = $posts_per_page - count( $related_posts );

if ( $remaining > 0 ) {
    $exclude_ids   = wp_list_pluck( $related_posts, 'ID' );
    $exclude_ids[] = $post_id;

    $fallback_query = new WP_Query( [
        'post_type'           => 'post',
        'posts_per_page'      => $remaining,
        'post__not_in'        => $exclude_ids,
        'ignore_sticky_posts' => true,
        'no_found_rows'       => true,
    ] );

    if ( $fallback_query->have_posts() ) {
        $related_posts = array_merge( $related_posts, $fallback_query->posts );
    }
}

/**
 * Render
 */
if ( ! empty( $related_posts ) ) : ?>
    <section class="template-part-related-posts">
        <div class="inner">
            <div class="top">
                <h2 class="heading">
                    Related Articles
                </h2>

                <?php
                    $blog_page_id  = get_option( 'page_for_posts' );
                    $blog_page_url = $blog_page_id ? get_permalink( $blog_page_id ) : home_url( '/' );
                ?>
                <div class="wp-block-button is-style-outline">
                    <a class="wp-block-button__link" href="<?php echo esc_url( $blog_page_url ); ?>">
                        <span>View all</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none">
                            <path d="M1 6.5H16" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M12.3516 2L16.8516 6.5L12.3516 11" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </a>
                </div>
            </div>

            <div class="posts-grid">
                <div class="inner">
                    <?php
                        foreach ( $related_posts as $post ) :
                            setup_postdata( $post );
                            get_template_part( 'template-parts/content', 'archive' );
                        endforeach;

                        wp_reset_postdata();
                    ?>
                </div>
            </div>
        </div>
    </section>
<?php endif; ?>
