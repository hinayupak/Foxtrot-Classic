<?php
// 1. Get Attributes
$attributes = $attributes ?? [];
$use_dynamic     = $attributes['useDynamicContent'] ?? false;
$link_whole_card = $attributes['linkWholeCard'] ?? true; // Default to true

// Default Manual Values
$heading      = $attributes['heading'] ?? '';
$text         = $attributes['text'] ?? '';
$bg_image_url = $attributes['bgImageUrl'] ?? '';
$btn_text     = $attributes['btnText'] ?? 'Learn More';
$btn_url      = $attributes['btnUrl'] ?? '#';
$target_attr  = ($attributes['btnNewTab'] ?? false) ? 'target="_blank" rel="noopener noreferrer"' : '';

// 2. DYNAMIC CONTENT LOGIC
if ( $use_dynamic && ! empty( $block->context['postId'] ) ) {
    $post_id = $block->context['postId'];
    
    $heading = get_the_title( $post_id );
    $text = get_the_excerpt( $post_id );
    $text = wp_trim_words( $text, 20, '...' );
    $btn_url = get_permalink( $post_id );
    $target_attr = ''; // Dynamic usually opens in same tab

    // Image Priority: Featured > Fallback > None
    $feat_img = get_the_post_thumbnail_url( $post_id, 'large' );
    if ( $feat_img ) {
        $bg_image_url = $feat_img;
    } elseif ( ! empty( $attributes['fallbackImageUrl'] ) ) {
        $bg_image_url = $attributes['fallbackImageUrl'];
    } else {
        $bg_image_url = ''; 
    }
}

// 3. DETERMINE WRAPPER TAG
// We only make it an anchor if $link_whole_card is TRUE AND we have a valid URL (including #)
$is_clickable_wrapper = $link_whole_card && ! empty( $btn_url );

$wrapper_tag = $is_clickable_wrapper ? 'a' : 'div';

$wrapper_attributes_arr = [
    'class' => 'foxtrot-block card-block is-overlay-style'
];

// If wrapper is link, add href and target
if ( $is_clickable_wrapper ) {
    $wrapper_attributes_arr['href'] = esc_url( $btn_url );
    if ( ! empty( $target_attr ) ) {
        $wrapper_attributes_arr['target'] = '_blank';
        $wrapper_attributes_arr['rel'] = 'noopener noreferrer';
    }
}

$wrapper_attributes = get_block_wrapper_attributes( $wrapper_attributes_arr );
?>

<<?php echo $wrapper_tag; ?> <?php echo $wrapper_attributes; ?>>
    <div class='floating-btn'>
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
            <g clip-path="url(#clip0_6614_4164)">
                <path d="M1.40039 12.5999L12.6004 1.3999" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M3.5 1.3999H12.6V10.4999" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
            <defs>
                <clipPath id="clip0_6614_4164">
                <rect width="14" height="14" fill="white"/>
                </clipPath>
            </defs>
        </svg>
    </div>
    
    <!-- Background Layer -->
    <div class="card-block__bg" style="background-color: #1a1a1a;">
        <?php if ( ! empty( $bg_image_url ) ) : ?>
            <img src="<?php echo esc_url( $bg_image_url ); ?>" alt="" />
        <?php endif; ?>
        <div class="card-block__overlay"></div>
    </div>

    <!-- Content Layer -->
    <div class="card-block__inner">
        <?php if ( ! empty( $heading ) ) : ?>
            <h3 class="heading"><?php echo wp_kses_post( $heading ); ?></h3>
        <?php endif; ?>

        <?php if ( ! empty( $text ) ) : ?>
            <div class="text"><?php echo wp_kses_post( $text ); ?></div>
        <?php endif; ?>

        <?php if ( ! empty( $btn_text ) ) : ?>
            <div class="btn-container">
                <?php 
                // IMPORTANT: Nested Logic
                // If Wrapper is <a>, Button must be <span> (Visual only)
                // If Wrapper is <div>, Button must be <a> (Functional)
                if ( $is_clickable_wrapper ) : 
                ?>
                    <span class="wp-block-button__link is-style-outline">
                        <span><?php echo esc_html( $btn_text ); ?></span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none">
                            <path d="M1 6.5H16" stroke="#F8CF48" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="#F8CF48" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </span>
                <?php else : ?>
                    <a 
                        class="wp-block-button__link is-style-outline" <?php echo $target_attr; ?> 
                        href="<?php echo esc_url( $btn_url ); ?>" 
                    >
                        <span><?php echo esc_html( $btn_text ); ?></span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none">
                            <path d="M1 6.5H16" stroke="#F8CF48" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="#F8CF48" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </a>
                <?php endif; ?>
            </div>
        <?php endif; ?>
    </div>

</<?php echo $wrapper_tag; ?>>