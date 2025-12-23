document.addEventListener('DOMContentLoaded', () => {
    // 1. Select the main block container
    const blocks = document.querySelectorAll('.tab-pattern-1-block');

    blocks.forEach(block => {
        // 2. Select internal elements based on the classes used in render.php
        const navButtons = block.querySelectorAll('.tabs-navigation .tab-btn');
        // We target the panes inside the content wrapper to be safe
        const tabPanes = block.querySelectorAll('.foxtrot-tab-content .foxtrot-tab-pane');

        // Function to switch tabs
        const switchTab = (index) => {
            // A. Update Buttons: Toggle 'active' class
            navButtons.forEach((btn, i) => {
                // Toggle class on the button
                if (i === index) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });

            // B. Update Panes: Toggle 'active' class for visibility/animation
            tabPanes.forEach((pane, i) => {
                if (i === index) {
                    pane.classList.add('active');
                    // Reset animation to ensure it plays every time
                    pane.style.animation = 'none';
                    // Trigger reflow
                    pane.offsetHeight; 
                    // Re-apply animation
                    pane.style.animation = ''; 
                } else {
                    pane.classList.remove('active');
                }
            });
        };

        // Add Click Listeners
        navButtons.forEach((btn, index) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                switchTab(index);
            });
        });

        // Initialize First Tab if content exists
        if (tabPanes.length > 0) {
            switchTab(0);
        }
    });

    /**
     * SCROLL OPACITY ANIMATION
     */
    const opacityContainers = document.querySelectorAll('.scroll-opacity-animation');

    if (opacityContainers.length > 0) {
        
        const observerOptions = {
            root: null, // Use the viewport
            // -15% from top: Item fades OUT when it gets near the top
            // -55% from bottom: Item fades IN when it gets near the bottom
            rootMargin: '-15% 0px -55% 0px', 
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // If element is in the "Focus Area"
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in-view');
                } else {
                    // If element leaves the area (scrolling up OR down)
                    entry.target.classList.remove('is-in-view');
                }
            });
        }, observerOptions);

        opacityContainers.forEach(container => {
            // Select only the items inside the container
            const items = container.querySelectorAll('.foxtrot-content-item');
            items.forEach(item => observer.observe(item));
        });
    }
});