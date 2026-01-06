/**
 * Gutenberg Accordion Animation Handler
 * 
 * Optimized for performance and resource efficiency. Uses forced initial states
 * to override Interactivity API hydration and Web Animations API for smooth transitions.
 * 
 * @version 1.3.0
 */
(() => {
    /** @type {WeakMap<HTMLElement, {isAnimating: boolean, lastOpenState: boolean}>} */
    const accordionState = new WeakMap();

    /** @const {Object} Animation settings */
    const SETTINGS = {
        duration: 300,
        easing: 'ease-out',
        attributeFilter: ['class']
    };

    /**
     * Animates the panel height using Web Animations API.
     * 
     * @param {HTMLElement} item  - The accordion item container.
     * @param {HTMLElement} panel - The content panel.
     * @param {boolean} isOpen    - Target state.
     */
    const animatePanel = (item, panel, isOpen) => {
        const state = accordionState.get(item);
        if (!state || state.isAnimating) return;

        state.isAnimating = true;

        if (isOpen) {
            panel.style.display = 'block';
        }

        const startHeight = isOpen ? 0 : panel.offsetHeight;
        const endHeight = isOpen ? panel.scrollHeight : 0;

        const animation = panel.animate([
            { height: `${startHeight}px`, opacity: isOpen ? 0 : 1 },
            { height: `${endHeight}px`, opacity: isOpen ? 1 : 0 }
        ], {
            duration: SETTINGS.duration,
            easing: SETTINGS.easing
        });

        animation.onfinish = () => {
            panel.style.height = isOpen ? 'auto' : '0px';
            panel.style.display = isOpen ? 'block' : 'none';
            panel.style.opacity = isOpen ? '1' : '0';
            state.isAnimating = false;
        };
    };

    /**
     * Sets the initial DOM state.
     * Applies !important styles strictly on load to force visibility for open items.
     * 
     * @param {HTMLElement} item 
     * @param {HTMLElement} panel 
     */
    const syncInitialState = (item, panel) => {
        const isOpen = item.classList.contains('is-open');

        panel.style.overflow = 'hidden';
        
        if (isOpen) {
            // Force visibility on initial load to override Gutenberg hydration
            panel.style.setProperty('display', 'block', 'important');
            panel.style.setProperty('height', 'auto', 'important');
            panel.style.setProperty('opacity', '1', 'important');

            // Release !important after hydration so animations can work on click
            setTimeout(() => {
                panel.style.display = 'block';
                panel.style.height = 'auto';
                panel.style.opacity = '1';
            }, 500);
        } else {
            panel.style.display = 'none';
            panel.style.height = '0px';
            panel.style.opacity = '0';
        }

        accordionState.set(item, {
            isAnimating: false,
            lastOpenState: isOpen
        });
    };

    /**
     * Core initialization
     */
    const init = () => {
        const items = document.querySelectorAll('.wp-block-accordion-item');
        if (!items.length) return;

        items.forEach((item) => {
            const panel = item.querySelector('.wp-block-accordion-panel');
            if (!panel) return;

            // 1. Initial Force-Sync
            syncInitialState(item, panel);

            // 2. Setup Mutation Observer
            const observer = new MutationObserver(() => {
                const isOpen = item.classList.contains('is-open');
                const state = accordionState.get(item);

                if (state && state.lastOpenState !== isOpen) {
                    state.lastOpenState = isOpen;
                    animatePanel(item, panel, isOpen);
                }
            });

            observer.observe(item, { 
                attributes: true, 
                attributeFilter: SETTINGS.attributeFilter 
            });
        });
    };

    // Initialize on DOM Ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();