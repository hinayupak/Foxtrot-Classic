/**
 * Image Carousel View Script
 * 
 * This script initializes SwiperJS instances for the Image Carousel block.
 * It is designed to be resource-efficient, handling multiple instances 
 * on a single page with robust error checking.
 */

import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

const initImageCarousels = () => {
	const blocks = document.querySelectorAll( '.image-carousel-block' );

	if ( ! blocks.length ) {
		return;
	}

	blocks.forEach( ( block ) => {
		// Data Validation: Ensure configuration exists.
		if ( ! block.dataset.config ) {
			return;
		}

		// Select internal Swiper container.
		const swiperElement = block.querySelector( '.image-carousel-swiper' );
		if ( ! swiperElement ) {
			return;
		}

		// Prevent multiple initializations on the same element.
		if ( swiperElement.classList.contains( 'swiper-initialized' ) ) {
			return;
		}

		// Parse Configuration with error handling.
		let config = {};
		try {
			config = JSON.parse( block.dataset.config );
		} catch ( error ) {
			console.error( 'Image Carousel: Invalid JSON configuration.', error );
			return;
		}

		/**
		 * Instance Configuration
		 * Merges PHP-provided config with core functional settings.
		 */
		const instanceSettings = {
			modules: [ Navigation, Pagination, Autoplay ],
			...config,
			
			// Performance & Reliability optimizations
			observer: true,
			observeParents: true,
			watchSlidesProgress: true,
			
			// Enhanced Accessibility
			a11y: {
				enabled: true,
				prevSlideMessage: 'Previous slide',
				nextSlideMessage: 'Next slide',
				firstSlideMessage: 'This is the first slide',
				lastSlideMessage: 'This is the last slide',
			},

			// Ensure navigation buttons are scoped to this specific block instance
			navigation: {
				prevEl: block.querySelector( '.swiper-button-prev' ),
				nextEl: block.querySelector( '.swiper-button-next' ),
			},
		};

		// Initialize Swiper
		new Swiper( swiperElement, instanceSettings );
	} );
};

document.addEventListener( 'DOMContentLoaded', initImageCarousels );