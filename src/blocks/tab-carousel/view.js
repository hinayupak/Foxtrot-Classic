import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

document.addEventListener('DOMContentLoaded', () => {
    const blocks = document.querySelectorAll('.tab-carousel-block');

    blocks.forEach((block) => {
        if (!block.dataset.swiperConfig) return;
        const baseConfig = JSON.parse(block.dataset.swiperConfig);

        const navButtons = block.querySelectorAll('.tab-btn');
        const tabPanes   = block.querySelectorAll('.tabs-content > .wp-block-group');
        
        // Select all nav wrappers (This includes both desktop and mobile wrappers)
        const allNavGroups = Array.from(block.querySelectorAll('.nav-controls'));
        const dotGroups    = block.querySelectorAll('.pagination-controls');

        const swiperInstances = [];

        // Initialize Swiper
        tabPanes.forEach((pane, index) => {
            pane.classList.add('swiper');
            const wrapper = document.createElement('div');
            wrapper.classList.add('swiper-wrapper');

            while (pane.firstChild) {
                if (pane.firstChild.nodeType === 1) pane.firstChild.classList.add('swiper-slide');
                wrapper.appendChild(pane.firstChild);
            }
            pane.appendChild(wrapper);

            // Filter nav groups to find ALL wrappers for this specific tab index (Desktop + Mobile)
            const targetedNavGroups = allNavGroups.filter(el => el.dataset.index == index);
            
            // Collect Prev/Next buttons from ALL matching wrappers
            const prevButtons = targetedNavGroups.map(el => el.querySelector('.swiper-button-prev'));
            const nextButtons = targetedNavGroups.map(el => el.querySelector('.swiper-button-next'));

            const myDots = dotGroups[index];

            const instanceConfig = { 
                modules: [Navigation, Pagination, Autoplay],
                ...baseConfig,
                observer: true,
                observeParents: true,
            };

            // Pass Arrays of HTML Elements to Swiper
            if (baseConfig.navigation && prevButtons.length > 0) {
                instanceConfig.navigation = {
                    nextEl: nextButtons,
                    prevEl: prevButtons,
                };
            } else {
                instanceConfig.navigation = false;
            }

            if (baseConfig.pagination && myDots) {
                instanceConfig.pagination = {
                    el: myDots.querySelector('.swiper-pagination'),
                    clickable: true,
                };
            } else {
                instanceConfig.pagination = false;
            }

            const swiper = new Swiper(pane, instanceConfig);
            swiperInstances.push(swiper);
        });

        // Tab Switching
        const switchTab = (index) => {
            // Buttons
            navButtons.forEach((btn, i) => btn.classList.toggle('active', i === index));
            
            // Content
            tabPanes.forEach((pane, i) => {
                const isTarget = (i === index);
                pane.style.display = isTarget ? 'block' : 'none';
                if (isTarget && swiperInstances[i]) swiperInstances[i].update();
            });

            // Toggle visibility of ALL nav groups (Desktop & Mobile)
            allNavGroups.forEach(el => {
                el.style.display = (el.dataset.index == index) ? 'flex' : 'none';
            });

            // Toggle Dots
            dotGroups.forEach((el, i) => el.style.display = (i === index) ? 'block' : 'none');
        };

        navButtons.forEach((btn, index) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                switchTab(index);
            });
        });

        switchTab(0);
    });
});