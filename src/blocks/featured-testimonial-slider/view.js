import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

document.addEventListener('DOMContentLoaded', () => {
    const sliderContainers = document.querySelectorAll('.featured-testimonial-slider-block__swiper');

    sliderContainers.forEach((container) => {
        if (!container.dataset.swiperConfig) return;
        
        const config = JSON.parse(container.dataset.swiperConfig);

        new Swiper(container, {
            modules: [Navigation, Pagination, Autoplay],
            ...config
        });
    });
});