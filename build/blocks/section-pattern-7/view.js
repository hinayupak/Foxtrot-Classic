/******/ (() => { // webpackBootstrap
/*!**********************************************!*\
  !*** ./src/blocks/section-pattern-7/view.js ***!
  \**********************************************/
document.addEventListener('DOMContentLoaded', () => {
  /**
   * SCROLL OPACITY ANIMATION
   */
  const containers = document.querySelectorAll('.section-pattern-7-block .scroll-opacity-animation');
  if (containers.length > 0) {
    const observerOptions = {
      root: null,
      // Focus Window: 
      // -15% from top (starts fading out as it reaches the top)
      // -45% from bottom (starts fading in as it reaches the middle/bottom)
      // Adjusted -55% to -45% for a slightly better user experience on mobile
      rootMargin: '-15% 0px -35% 0px',
      threshold: [0, 0.1, 0.2, 0.3] // Multiple thresholds help with smoother detection
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in-view');
          // entry.target.classList.add('is-open');
        } else {
          entry.target.classList.remove('is-in-view');
          // entry.target.classList.remove('is-open');
        }
      });
    }, observerOptions);
    containers.forEach(container => {
      // Target the items using the base class for better reliability
      const items = container.querySelectorAll('.wp-block-accordion-item');
      items.forEach(item => {
        observer.observe(item);
      });
    });
  }
});
/******/ })()
;
//# sourceMappingURL=view.js.map