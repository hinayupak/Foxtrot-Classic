/**
 * TOCGenerator Module
 * 
 * A high-performance, SEO-friendly Table of Contents generator.
 * Features:
 * - Automated SEO slug generation with collision (duplicate) handling.
 * - Intersection Observer for high-efficiency active state tracking.
 * - Event Delegation for optimized memory management.
 * - Custom smooth-scroll with specific offset for sticky headers.
 */
const TOCGenerator = (() => {
    /**
     * @description Module Configuration
     * @property {number} scrollOffset - Pixel allowance for sticky headers.
     * @property {string} activeClass - CSS class applied to the visible section link.
     * @property {string} headingSelectors - Which heading levels to include in the TOC.
     */
    const CONFIG = {
        tocClass: '.toc',
        listClass: '.toc-list',
        targetAttr: 'target-container',
        scrollOffset: 110,
        activeClass: 'active',
        headingSelectors: 'h1, h2, h3, h4, h5, h6'
    };

    // Cache for DOM elements and state
    let tocLinks = [];
    let headings = [];
    const usedIds = {}; // Tracks ID usage to prevent duplicates

    /**
     * Sanitizes strings to create SEO-friendly URL fragments (slidification).
     * @param {string} text - The heading text content.
     * @returns {string} - A URL-safe slug.
     */
    const slugify = (text) => {
        return text
            .toString()
            .toLowerCase()
            .trim()
            .normalize('NFD')                // Decompose combined characters (accents)
            .replace(/[\u0300-\u036f]/g, '') // Remove the accent marks
            .replace(/\s+/g, '-')            // Replace spaces with hyphens
            .replace(/[^\w-]+/g, '')         // Remove non-word characters (symbols)
            .replace(/--+/g, '-')            // Consolidate multiple hyphens
            .replace(/^-+/, '')              // Trim leading hyphen
            .replace(/-+$/, '')              // Trim trailing hyphen
            || 'section';                    // Absolute fallback
    };

    /**
     * Logic to prevent duplicate IDs. If 'my-heading' exists, 
     * it generates 'my-heading-2', etc.
     * @param {string} baseSlug 
     * @returns {string} Unique ID
     */
    const generateUniqueId = (baseSlug) => {
        if (!usedIds[baseSlug]) {
            usedIds[baseSlug] = 1;
            return baseSlug;
        }
        usedIds[baseSlug]++;
        return `${baseSlug}-${usedIds[baseSlug]}`;
    };

    /**
     * Updates the UI to highlight the link corresponding to the active section.
     * @param {string} id - The ID of the heading currently in view.
     */
    const setActiveLink = (id) => {
        tocLinks.forEach(link => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle(CONFIG.activeClass, isActive);
        });
    };

    /**
     * Intersection Observer setup. 
     * Uses rootMargin to create a logical "trigger zone" at the top of the viewport.
     */
    const initObserver = () => {
        const observerOptions = {
            // rootMargin: Top, Right, Bottom, Left
            // The -100px top margin aligns exactly with our sticky header allowance.
            // The -70% bottom margin ensures only the heading near the top is "active".
            rootMargin: `-${CONFIG.scrollOffset}px 0px -70% 0px`,
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveLink(entry.target.id);
                }
            });
        }, observerOptions);

        headings.forEach((heading) => observer.observe(heading));
    };

    /**
     * Orchestrates the smooth scroll animation with the custom offset.
     * @param {HTMLElement} element - The target heading element.
     */
    const scrollToElement = (element) => {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - CONFIG.scrollOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    };

    /**
     * Click handler using Event Delegation. 
     * Attached to the parent container to save memory and handle dynamic content.
     */
    const handleTocClick = (event) => {
        const link = event.target.closest('a');
        if (!link) return;

        event.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            scrollToElement(targetElement);
            // Update URL without triggering a page jump
            history.pushState(null, null, `#${targetId}`);
        }
    };

    /**
     * Core initialization function.
     */
    const init = () => {
        const tocWrapper = document.querySelector(CONFIG.tocClass);
        if (!tocWrapper) return;

        const targetSelector = tocWrapper.getAttribute(CONFIG.targetAttr);
        const container = document.querySelector(targetSelector);
        const tocList = tocWrapper.querySelector(CONFIG.listClass);

        // Fail-safe: Exit if required DOM structures are missing
        if (!container || !tocList) {
            console.error('TOC Error: Target container or list display not found.');
            return;
        }

        const rawHeadings = container.querySelectorAll(CONFIG.headingSelectors);
        if (rawHeadings.length === 0) {
            tocWrapper.style.display = 'none';
            return;
        }

        // Efficiency: Use a DocumentFragment to perform a single DOM injection
        const fragment = document.createDocumentFragment();
        headings = Array.from(rawHeadings);

        headings.forEach((heading) => {
            // 1. Ensure ID existence with SEO-friendly slug
            if (!heading.id) {
                const baseSlug = slugify(heading.textContent);
                heading.id = generateUniqueId(baseSlug);
            }

            // 2. Build the TOC Anchor element
            const link = document.createElement('a');
            link.href = `#${heading.id}`;
            link.className = `toc-link h5 toc-${heading.tagName.toLowerCase()}`;
            link.textContent = heading.textContent.trim();
            
            fragment.appendChild(link);
            tocLinks.push(link); // Cache link reference for the Observer
        });

        // Update DOM
        tocList.innerHTML = '';
        tocList.appendChild(fragment);
        
        // Performance: One listener for all links
        tocList.addEventListener('click', handleTocClick);
        
        // Feature Support: Check for IntersectionObserver (IE11 Fallback)
        if ('IntersectionObserver' in window) {
            initObserver();
        }
    };

    // Public method
    return { init };
})();

// Bootstrapping the module
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', TOCGenerator.init);
} else {
    TOCGenerator.init();
}