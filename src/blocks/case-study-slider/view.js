import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';

document.addEventListener('DOMContentLoaded', () => {
    const sliderContainers = document.querySelectorAll('.case-study-slider-block');

    sliderContainers.forEach((container) => {
        if (!container.dataset.swiperConfig) return;
        
        const userConfig = JSON.parse(container.dataset.swiperConfig);

        // Merge user config with navigation selectors
        const swiperOptions = {
            modules: [Navigation, Pagination, Autoplay, EffectFade],
            effect: 'fade', // Better for this specific UI overlay style
            fadeEffect: {
                crossFade: true
            },
            navigation: {
                nextEl: container.querySelectorAll('.nav-next'),
                prevEl: container.querySelectorAll('.nav-prev'),
            },
            ...userConfig
        };

        const swiper = new Swiper(container, swiperOptions);
    });
});