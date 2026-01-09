import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Select all block instances on the page
    const blocks = document.querySelectorAll('.case-study-slider-block');

    blocks.forEach((block) => {
        // 2. Parse Configuration
        if (!block.dataset.swiperConfig) return;
        const baseConfig = JSON.parse(block.dataset.swiperConfig);
        
        // 3. Target the specific carousel container within this block
        const slider = block.querySelector('.case-study-content');
        
        // Safety check: if no posts were found in PHP, this container might not exist
        if (!slider) return;

        // 4. Select Controls (Scoped to this block)
        // We use querySelectorAll to grab BOTH Desktop and Mobile arrows
        const prevButtons = block.querySelectorAll('.swiper-button-prev');
        const nextButtons = block.querySelectorAll('.swiper-button-next');
        const paginationEl = block.querySelector('.swiper-pagination');

        // Ensure required classes exist
        slider.classList.add('swiper');

        // 5. Prepare Swiper Config
        const instanceConfig = { 
            modules: [Navigation, Pagination, Autoplay],
            ...baseConfig,
            // Essential for dynamic layouts or hidden elements
            observer: true,
            observeParents: true,
            // Accessibility
            a11y: {
                prevSlideMessage: 'Previous slide',
                nextSlideMessage: 'Next slide',
            },
        };

        // 6. Bind Navigation
        // Swiper allows passing an Array of HTML elements to control one slider
        if (baseConfig.navigation && prevButtons.length > 0) {
            instanceConfig.navigation = {
                nextEl: Array.from(nextButtons), // Convert NodeList to Array
                prevEl: Array.from(prevButtons),
            };
        } else {
            instanceConfig.navigation = false;
        }

        // 7. Bind Pagination
        if (baseConfig.pagination && paginationEl) {
            instanceConfig.pagination = {
                el: paginationEl,
                clickable: true,
                type: 'fraction',

                formatFractionCurrent: (number) => {
                    return number < 10 ? `0${number}` : number;
                },
                formatFractionTotal: (number) => {
                    return number < 10 ? `0${number}` : number;
                },
            };
        } else {
            instanceConfig.pagination = false;
        }

        // 8. Initialize Swiper
        new Swiper(slider, instanceConfig);
    });
});