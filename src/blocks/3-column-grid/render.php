<?php
$attributes = $attributes ?? [];
$heading     = $attributes['heading'] ?? '';
$btn_text    = $attributes['btnText'] ?? '';
$btn_url     = $attributes['btnUrl'] ?? '#';
$btn_new_tab = $attributes['btnNewTab'] ?? false;

$wrapper_attributes = get_block_wrapper_attributes( [
    'class' => 'foxtrot-block foxtrot-three-column-grid'
] );

$target_attr = $btn_new_tab ? 'target="_blank" rel="noopener noreferrer"' : '';
?>

<section <?php echo $wrapper_attributes; ?>>
    
    <div class="foxtrot-three-column-grid__inner">
        <div class="row row-top">
            <div class="col col-left">
                <?php if ( ! empty( $heading ) ) : ?>
                    <h2 class="heading"><?php echo wp_kses_post( $heading ); ?></h2>
                <?php endif; ?>
            </div>
            <div class="col col-right">
                <?php if ( ! empty( $btn_text ) ) : ?>
                    <div class="btn-container">
                        <a class="wp-block-button__link" href="<?php echo esc_url( $btn_url ); ?>" <?php echo $target_attr; ?>>
                            <?php echo esc_html( $btn_text ); ?>
                        </a>
                    </div>
                <?php endif; ?>
            </div>
        </div>
        <div class="row row-middle">
            <div class="content">
                <?php echo $content; ?>
            </div>
        </div>
        <div class="row row-bottom">
            <?php if ( ! empty( $btn_text ) ) : ?>
                <a class="wp-block-button__link" href="<?php echo esc_url( $btn_url ); ?>" <?php echo $target_attr; ?>>
                    <?php echo esc_html( $btn_text ); ?>
                </a>
            <?php endif; ?>
        </div>
    </div>

</section>