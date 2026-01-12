<?php
/**
 * Render template for Section Pattern 8 Block
 */

$wrapper_attributes = get_block_wrapper_attributes([
    'class' => 'foxtrot-block section-pattern-8-block'
]);

// Media
$video_url      = $attributes['videoUrl'] ?? '';
$poster_url     = $attributes['videoFallbackImageUrl'] ?? '';
$open_in_modal  = $attributes['openInModal'] ?? false;

// --- PREPARE INNER CONTENT (The "Living" Video) ---
$inner_content_html = '';
$has_video = false;

if ( empty($video_url) && !empty($poster_url) ) {
    // IMAGE ONLY (No Video)
    $inner_content_html = sprintf(
        '<img src="%s" alt="%s" class="foxtrot-main-image" style="width:100%%; height:auto; display:block;">',
        esc_url($poster_url),
        esc_attr($heading)
    );
} elseif ( !empty($video_url) ) {
    $has_video = true;
    
    // Check OEmbed
    $oembed_html = wp_oembed_get( $video_url );

    if ( $oembed_html ) {
        // --- EXTERNAL VIDEO (YouTube/Vimeo) ---
        
        // Default Params for Autoplay/Mute
        $params = array(
            'autoplay'    => '1', 
            'mute'        => '1', 
            'muted'       => '1', 
            'controls'    => '0', 
            'loop'        => '1', 
            'background'  => '1', 
            'playsinline' => '1',
            'rel'         => '0',
            'showinfo'    => '0',
            'modestbranding' => '1'
        );

        // EXTRACTION: If YouTube, we MUST get the ID to make 'loop' work
        // Regex to find YouTube ID
        if ( preg_match('/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/', $video_url, $yt_matches) ) {
            if ( isset($yt_matches[1]) ) {
                // YouTube requires 'playlist=VIDEO_ID' to loop a single video
                $params['playlist'] = $yt_matches[1];
            }
        }

        // Inject params into the iframe src
        $oembed_html = preg_replace_callback('/src="([^"]+)"/', function($matches) use ($params) {
            $url = $matches[1];
            // Check if URL already has params
            $separator = (strpos($url, '?') !== false) ? '&' : '?';
            return 'src="' . $url . $separator . http_build_query($params) . '"';
        }, $oembed_html);

        // Add pointer-events:none so the iframe doesn't steal the click from our wrapper
        // We also add wmode=opaque to fix z-index issues on some browsers
        $oembed_html = str_replace('<iframe', '<iframe class="foxtrot-iframe-element" style="pointer-events: none;"', $oembed_html);
        
        // Output
        $inner_content_html = $oembed_html;

    } else {
        // --- LOCAL HTML5 VIDEO ---
        $poster_attr = $poster_url ? 'poster="' . esc_url($poster_url) . '"' : '';
        // Add pointer-events:none so clicking hits the wrapper
        $inner_content_html = sprintf(
            '<video src="%s" %s autoplay muted loop playsinline class="foxtrot-video-element" style="pointer-events: none;"></video>',
            esc_url($video_url),
            $poster_attr
        );
    }
}

// --- PREPARE OVERLAY & BUTTON ---
$overlay_html = '';
if ( $has_video ) {
    $overlay_html = '
    <div class="foxtrot-video-overlay" role="button" aria-label="Play Video">
         <button class="foxtrot-play-btn" tabindex="-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="116" height="116" viewBox="0 0 116 116" fill="none">
                <rect width="116" height="116" rx="58" fill="#F8CF48"/>
                <path d="M75 58L48 77.0526L48 38.9474L75 58Z" fill="#222222"/>
            </svg>
        </button>
    </div>';
}

// --- WRAPPER LOGIC (Modal vs Inline) ---
$final_media_html = '';

if ( $has_video ) {
    if ( $open_in_modal ) {
        // OPTION A: MODAL MODE (Anchor Tag for GLightbox)
        $final_media_html = sprintf(
            '<a href="%s" class="foxtrot-video-wrapper foxtrot-glightbox glightbox">
                <div class="foxtrot-media-container">
                    %s
                </div>
                %s
            </a>',
            esc_url($video_url),
            $inner_content_html, // This is the autoplaying background
            $overlay_html
        );
    } else {
        // OPTION B: INLINE MODE (Div for local playback)
        $final_media_html = sprintf(
            '<div class="foxtrot-video-wrapper foxtrot-animated-video">
                <div class="foxtrot-media-container">
                    %s
                </div>
                %s
            </div>',
            $inner_content_html,
            $overlay_html
        );
    }
} else {
    // No Video, just Image
    $final_media_html = $inner_content_html;
}
?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="section-pattern-8-block__inner">
        <div class="wp-block-columns is-not-stacked-on-mobile">
            
            <div class="wp-block-column">
                <?php echo $content; ?>
            </div>

            <div class="wp-block-column">
                <?php echo $final_media_html; ?>

                <!-- mobile buttons will be inserted here via JS -->
                <div class="visible-mobile buttons is-layout-flex wp-block-buttons-is-layout-flex"></div>
            </div>

        </div>
    </div>
</div>