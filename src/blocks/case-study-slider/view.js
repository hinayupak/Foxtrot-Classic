import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

document.addEventListener('DOMContentLoaded', () => {
    const blocks = document.querySelectorAll('.case-study-slider-block');

    blocks.forEach((block) => {
        // EXIT EARLY: If only 1 post, PHP won't output data-swiper-config.
        if (!block.dataset.swiperConfig) return;

        const sliderEl = block.querySelector('.case-study-content.swiper');
        const nextPreview = block.querySelector('.next-slide-preview');
        if (!sliderEl) return;

        // PRE-CACHE: Grab all thumbnail URLs once at startup
        const slides = sliderEl.querySelectorAll('.swiper-slide');
        const thumbCache = Array.from(slides).map(slide => slide.getAttribute('data-next-thumb') || '');
        const totalSlides = thumbCache.length;

        /**
         * Update Next Thumbnail Preview
         */
        const updateNextPreview = (realIndex) => {
            if (!nextPreview) return;

            // Modulo calculation ensures it loops from last back to first correctly
            const nextIndex = (realIndex + 1) % totalSlides;
            const nextThumbUrl = thumbCache[nextIndex];
            const nextTitle = slides[nextIndex].getAttribute('data-next-title') || 'Next slide';

            // Only update DOM if the source changed (prevents flickering)
            if (nextPreview.dataset.currentImg === nextThumbUrl) return;
            nextPreview.dataset.currentImg = nextThumbUrl;

            if (nextThumbUrl && nextThumbUrl.trim() !== "") {
                nextPreview.innerHTML = `<img src="${nextThumbUrl}" alt="Next slide" />`;
            } else {
                // Fail-safe black box
                nextPreview.innerHTML = `<div class="empty-preview">${nextTitle}</div>`;
            }
        };

        // INITIALIZE SWIPER
        const baseConfig = JSON.parse(block.dataset.swiperConfig);
        const instanceConfig = { 
            modules: [Navigation, Pagination, Autoplay],
            ...baseConfig,
            on: {
                init: (s) => updateNextPreview(s.realIndex),
                realIndexChange: (s) => updateNextPreview(s.realIndex)
            }
        };

        // Custom Navigation Elements
        const prevBtn = block.querySelector('.swiper-prev');
        const nextBtn = block.querySelector('.swiper-next');
        if (prevBtn && nextBtn) {
            instanceConfig.navigation = {
                nextEl: nextBtn,
                prevEl: prevBtn,
            };
        }

        const swiper = new Swiper(sliderEl, instanceConfig);

        // PREVIEW INTERACTION
        if (nextPreview) {
            nextPreview.addEventListener('click', () => swiper.slideNext());
        }
    });
});