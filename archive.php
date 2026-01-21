<?php
/**
 * Archive Template
 * Categories, Tags, Author, Date, CPT archives
 */
get_header();
?>

<main class="site-main blog-archive none-gutenberg">

    <header class="entry-header">
        <div class="inner">
            <h1 class="title">
                <?php echo get_the_archive_title(); ?>
            </h1>
            <div class="long-text">
                Lorem ipsum dolor sit amet consectetur. Tempor adipiscing id hac leo sed facilisis neque netus. Mi ut vel morbi nisl. Gravida vitae neque et in.
            </div>
        </div>
    </header>

    <div class="entry-content">
        <div class="inner">

            <!-- filter -->
            <?php
            $categories = get_categories([
                'hide_empty' => true,
            ]);

            if ( ! empty( $categories ) ) :
                $blog_page_id  = get_option( 'page_for_posts' );
                $blog_page_url = $blog_page_id ? get_permalink( $blog_page_id ) : home_url( '/' );

                $current_cat_id = is_category() ? get_queried_object_id() : 0;
                $is_blog_page   = is_home() && ! is_category();
            ?>
                <nav class="posts-filter categories" aria-label="Categories">
                    <ul class="posts-filter__list">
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



            <!-- posts -->
            <section class="posts-grid" aria-label="Blog posts">
                <?php if ( have_posts() ) : ?>
                    <div class="posts-grid__inner">
                        <?php
                            while ( have_posts() ) :
                                the_post();
                                get_template_part( 'template-parts/content', 'archive' );
                            endwhile;
                        ?>
                    </div>

                    <!-- Pagination -->
                    <nav class="posts-pagination" role="navigation" aria-label="Posts Pagination">
                        <?php
                        echo paginate_links( array(
                            'type'      => 'list',

                            'prev_text' => '
                                <span class="pagination-icon pagination-prev" aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <g clip-path="url(#clipPrev)">
                                            <path d="M22.5595 11.9999H1.44054" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M10.0195 3.42017L1.43997 11.9997L10.0195 20.5793" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                        </g>
                                        <defs>
                                            <clipPath id="clipPrev">
                                                <rect width="24" height="24" fill="white" transform="matrix(-1 0 0 1 24 0)"/>
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </span>
                                <span class="screen-reader-text">Previous page</span>
                            ',

                            'next_text' => '
                                <span class="pagination-icon pagination-next" aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <g clip-path="url(#clipNext)">
                                            <path d="M1.44054 11.9999H22.5595" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M13.9805 3.42017L22.56 11.9997L13.9805 20.5793" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                        </g>
                                        <defs>
                                            <clipPath id="clipNext">
                                                <rect width="24" height="24" fill="white"/>
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </span>
                                <span class="screen-reader-text">Next page</span>
                            ',
                        ) );
                        ?>
                    </nav>


                <?php else : ?>
                    <p><?php esc_html_e( 'No posts found.', 'foxtrot' ); ?></p>
                <?php endif; ?>
            </section>

        </div>
    </div>

    <?php get_template_part( 'template-parts/content', 'banner' ); ?>

</main>

<?php get_footer(); ?>