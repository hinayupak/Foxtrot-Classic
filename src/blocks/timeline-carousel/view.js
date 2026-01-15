/**
 * Timeline Carousel View Script
 * 
 * Handles progress bar injection, state synchronization, and custom 
 * "step-by-step" navigation logic for the Timeline Carousel block.
 */

import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

/**
 * Initializes all Timeline Carousel blocks on the page.
 */
const initTimelineCarousels = () => {
    const blockContainers = document.querySelectorAll('.timeline-carousel-block');

    if (!blockContainers.length) {
        return;
    }

    blockContainers.forEach((block) => {
        const carouselContainer = block.querySelector('.timeline-swiper');
        const slideElements = block.querySelectorAll('.timeline-card');
        
        if (!carouselContainer || !slideElements.length) {
            return;
        }

        /**
         * 1. DOM Preparation
         * Inject progress bars and ensure every slide has a consistent index 
         * attribute, regardless of Swiper's loop setting.
         */
        slideElements.forEach((slide, index) => {
            // Standardize index for loop/non-loop consistency
            if (!slide.getAttribute('data-slide-index')) {
                slide.setAttribute('data-slide-index', index);
            }

            // Prevent duplicate injection
            if (slide.querySelector('.card-progress-bar')) {
                return;
            }

            const cardYear = slide.querySelector('.card-year');
            const cardBody = slide.querySelector('.card-body');

            if (cardYear && cardBody) {
                const progressBar = document.createElement('div');
                progressBar.className = 'card-progress-bar';
                progressBar.innerHTML = '<div class="progress-fill"></div><div class="dot"></div>';
                cardYear.insertAdjacentElement('afterend', progressBar);
            }
        });

        /**
         * 2. Swiper Initialization
         */
        if (!block.dataset.config) return;
        
        const swiperConfig = JSON.parse(block.dataset.config);
        const swiper = new Swiper(carouselContainer, {
            modules: [Navigation, Pagination, Autoplay],
            ...swiperConfig,
            watchSlidesProgress: true,
            navigation: {
                nextEl: block.querySelector('.group-skip-navigation .swiper-next'),
                prevEl: block.querySelector('.group-skip-navigation .swiper-prev'),
            },
        });

        /**
         * 3. State Synchronization
         * Syncs classes between 'real' slides and Swiper's 'cloned' slides.
         */
        const syncSlideProgress = () => {
            const allSlides = block.querySelectorAll('.swiper-slide');
            
            allSlides.forEach((el) => {
                const index = el.getAttribute('data-slide-index') || el.dataset.swiperSlideIndex;
                const sourceSlide = block.querySelector(
                    `.swiper-slide:not(.swiper-slide-duplicate)[data-slide-index="${index}"]`
                );

                if (sourceSlide) {
                    const isFilled = sourceSlide.classList.contains('is-filled');
                    el.classList.toggle('is-filled', isFilled);
                }
            });
        };

        /**
         * 4. Navigation Logic
         * Logic to fill progress bars within the visible group before skipping to the next.
         */
        const handleStepNext = () => {
            const total = slideElements.length;
            const perView = Math.min(total, Math.ceil(swiper.params.slidesPerView));
            const startIdx = swiper.realIndex;
            let wasStepFilled = false;

            for (let i = 0; i < perView; i++) {
                const targetIdx = swiper.params.loop ? (startIdx + i) % total : (startIdx + i);
                if (targetIdx >= total) continue;

                const slide = block.querySelector(
                    `.swiper-slide:not(.swiper-slide-duplicate)[data-slide-index="${targetIdx}"]`
                );

                if (slide && !slide.classList.contains('is-filled')) {
                    slide.classList.add('is-filled');
                    wasStepFilled = true;
                    break;
                }
            }

            if (!wasStepFilled) {
                if (swiper.params.loop || !swiper.isEnd) {
                    swiper.slideNext();
                }
            } else {
                syncSlideProgress();
            }
        };

        const handleStepPrev = () => {
            const total = slideElements.length;
            const perView = Math.min(total, Math.ceil(swiper.params.slidesPerView));
            const startIdx = swiper.realIndex;
            let wasStepRemoved = false;

            for (let i = perView - 1; i >= 0; i--) {
                const targetIdx = swiper.params.loop ? (startIdx + i) % total : (startIdx + i);
                if (targetIdx >= total || i === 0) continue; // Don't unfill the anchor slide

                const slide = block.querySelector(
                    `.swiper-slide:not(.swiper-slide-duplicate)[data-slide-index="${targetIdx}"]`
                );

                if (slide && slide.classList.contains('is-filled')) {
                    slide.classList.remove('is-filled');
                    wasStepRemoved = true;
                    break;
                }
            }

            if (!wasStepRemoved) {
                swiper.slidePrev();
            } else {
                syncSlideProgress();
            }
        };

        /**
         * 5. Event Binding
         */
        block.querySelectorAll('.card-next').forEach((btn) => 
            btn.addEventListener('click', handleStepNext)
        );
        block.querySelectorAll('.card-prev').forEach((btn) => 
            btn.addEventListener('click', handleStepPrev)
        );

        // Update progress states when the carousel moves
        swiper.on('slideChange', () => {
            const activeIdx = swiper.realIndex;
            const mainSlides = block.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)');

            mainSlides.forEach((slide) => {
                const slideIdx = parseInt(slide.getAttribute('data-slide-index'), 10);
                slide.classList.toggle('is-filled', slideIdx <= activeIdx);
            });
            syncSlideProgress();
        });

        /**
         * 6. Initialization State
         */
        const firstSlide = block.querySelector(
            '.swiper-slide:not(.swiper-slide-duplicate)[data-slide-index="0"]'
        );
        if (firstSlide) {
            firstSlide.classList.add('is-filled');
            syncSlideProgress();
        }
    });
};

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', initTimelineCarousels);