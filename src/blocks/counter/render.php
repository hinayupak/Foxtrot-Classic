<?php
/**
 * Render for Foxtrot Counter Block
 */

$columns_data = [];
$total_cols   = 3; 

for ( $i = 1; $i <= $total_cols; $i++ ) {
    $num    = $attributes["column{$i}Number"] ?? '';
    $suffix = $attributes["column{$i}Suffix"] ?? '';
    $text   = $attributes["column{$i}Text"] ?? '';

    // LOGIC: Render column if "Number" OR "Text" is not empty.
    // We allow "0" as a valid number, but reject "" (empty string).
    $has_num  = ( isset( $num ) && $num !== '' && $num !== null );
    $has_text = ( isset( $text ) && trim( $text ) !== '' );

    if ( $has_num || $has_text ) {
        $columns_data[] = [
            'num'    => $num,
            'suffix' => $suffix,
            'text'   => $text,
        ];
    }
}

// 1. If all columns are empty, don't render anything
if ( empty( $columns_data ) ) {
    return;
}

// 2. Dynamic Grid Layout
$col_count = count( $columns_data );
$grid_style = "grid-template-columns: repeat({$col_count}, 1fr);";
$inner_style = esc_attr( "display: grid; gap: 24px; {$grid_style}" );

$duration = $attributes['animationDuration'] ?? 0.7;

$wrapper_attributes = get_block_wrapper_attributes( [
    'class'         => 'foxtrot-block counter-block',
    'data-duration' => esc_attr( $duration ),
] );
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="counter-block__inner" style="<?php echo $inner_style; ?>">
        
        <?php foreach ( $columns_data as $col ) : 
            $raw_num = $col['num'];
            $suffix  = $col['suffix'];
            $text    = $col['text'];
        ?>
            <div class="counter-block__col">
                <div class="counter-block__number-wrapper">
                    <?php if ( $raw_num !== '' ) : ?>
                        <span 
                            class="counter-block__number foxtrot-animate-num" 
                            data-target="<?php echo esc_attr( $raw_num ); ?>"
                        >
                            <?php echo esc_html( $raw_num ); ?>
                        </span>
                    <?php endif; ?>

                    <?php if ( ! empty( $suffix ) ) : ?>
                        <span class="counter-block__suffix"><?php echo esc_html( $suffix ); ?></span>
                    <?php endif; ?>
                </div>
                
                <?php if ( ! empty( $text ) ) : ?>
                    <p class="counter-block__text"><?php echo wp_kses_post( $text ); ?></p>
                <?php endif; ?>
            </div>
        <?php endforeach; ?>

    </div>
</div>