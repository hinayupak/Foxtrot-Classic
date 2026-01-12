// Import GLightbox
import GLightbox from 'glightbox';

document.addEventListener('DOMContentLoaded', () => {
    
    // --- FEATURE A: LIGHTBOX (New) ---
    // Initialize GLightbox on any element with class 'glightbox'
    const lightbox = GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        autoplayVideos: true,
        
        // Settings to fix focus/aria issues:
        zoomable: true,
        draggable: true,
        openEffect: 'fade', // 'zoom' or 'fade'
        closeEffect: 'fade',
    });


    // --- FEATURE B: CINEMATIC AUTOPLAY (Existing) ---
    const animatedWrappers = document.querySelectorAll('.section-pattern-1-block .foxtrot-animated-video');

    animatedWrappers.forEach(wrapper => {
        const overlay = wrapper.querySelector('.foxtrot-video-overlay');
        const videoEl = wrapper.querySelector('video');
        const iframeEl = wrapper.querySelector('iframe');

        const activateVideo = (e) => {
            if(e) e.preventDefault();

            wrapper.classList.add('is-active');

            if (videoEl) {
                videoEl.muted = false;
                videoEl.controls = true;
                videoEl.loop = false; 
                videoEl.currentTime = 0;
                videoEl.play().catch(err => console.log(err));
            }

            if (iframeEl) {
                iframeEl.style.pointerEvents = 'auto';
                let src = iframeEl.getAttribute('src');
                src = src.replace('mute=1', 'mute=0').replace('muted=1', 'muted=0')
                         .replace('controls=0', 'controls=1').replace('background=1', 'background=0');
                iframeEl.setAttribute('src', src);
            }
        };

        if (overlay) {
            overlay.addEventListener('click', activateVideo);
        }
    });
});