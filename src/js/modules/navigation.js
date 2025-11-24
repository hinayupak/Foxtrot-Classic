/**
 * Navigation Module
 * Handles Offcanvas toggle logic & Submenu Accordions
 */

const initNavigation = () => {
    const body = document.body;
    
    // --- 1. Offcanvas Toggles ---
    const toggleBtn = document.querySelector('.mobile-toggle');
    const closeBtn = document.querySelector('.offcanvas-close');
    const backdrop = document.querySelector('.offcanvas-backdrop');

    const toggleMenu = () => {
        body.classList.toggle('menu-open');
    };

    if (toggleBtn) toggleBtn.addEventListener('click', (e) => { e.preventDefault(); toggleMenu(); });
    if (closeBtn) closeBtn.addEventListener('click', (e) => { e.preventDefault(); body.classList.remove('menu-open'); });
    if (backdrop) backdrop.addEventListener('click', () => { body.classList.remove('menu-open'); });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && body.classList.contains('menu-open')) body.classList.remove('menu-open');
    });

    // --- 2. Mobile Submenu Logic (Fixed) ---
    const mobileNav = document.querySelector('.mobile-navigation');

    if (mobileNav) {
        // Find all parent items
        const parents = mobileNav.querySelectorAll('.menu-item-has-children');

        parents.forEach((parent) => {
            // Check if toggle already exists to prevent duplicates on re-renders
            if ( parent.querySelector('.submenu-toggle') ) return;

            // Create the Toggle Button
            const toggle = document.createElement('button');
            toggle.className = 'submenu-toggle';
            toggle.setAttribute('aria-label', 'Toggle Submenu');
            toggle.innerHTML = '<span class="icon-plus"></span>'; 

            // Append button after the link
            const link = parent.querySelector('a');
            if (link) {
                link.after(toggle);
            }

            // Click Event
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation(); // Stop bubbling
                
                // 1. Toggle class on the Parent LI (to show/hide submenu)
                parent.classList.toggle('submenu-active');
                
                // 2. Toggle class on the Button itself (to rotate icon)
                // We use 'e.currentTarget' to guarantee we target the button
                e.currentTarget.classList.toggle('is-open');
            });
        });
    }
};

// Run on load
document.addEventListener('DOMContentLoaded', initNavigation);