<?php
    $uncategorized = get_category_by_slug('uncategorized');
    $categories = get_categories([
        'hide_empty' => true,
        'exclude'    => $uncategorized ? $uncategorized->term_id : '',
    ]);

    if ( ! empty( $categories ) ) :
        $blog_page_id  = get_option( 'page_for_posts' );
        $blog_page_url = $blog_page_id ? get_permalink( $blog_page_id ) : home_url( '/' );

        $current_cat_id = is_category() ? get_queried_object_id() : 0;
        $is_blog_page   = is_home() && ! is_category();
?>
    <nav class="template-part-posts-filter categories" aria-label="Categories">
        <ul class="filter-list">
            <?php if ( count( $categories ) > 1 ) : ?>
                <li class="filter-item category-all<?php echo $is_blog_page ? ' active' : ''; ?>" <?php echo $is_blog_page ? 'aria-current="page"' : ''; ?>>
                    <a href="<?php echo esc_url( $blog_page_url ); ?>">View all</a>
                </li>
            <?php endif; ?>

            <?php foreach ( $categories as $category ) : 
                $active = ( $current_cat_id === $category->term_id );
            ?>
                <li class="filter-item<?php echo $active ? ' active' : ''; ?>" <?php echo $active ? 'aria-current="page"' : ''; ?>>
                    <a href="<?php echo esc_url( get_category_link( $category->term_id ) ); ?>">
                        <?php echo esc_html( $category->name ); ?>
                    </a>
                </li>
            <?php endforeach; ?>
        </ul>
    </nav>
<?php endif; ?>