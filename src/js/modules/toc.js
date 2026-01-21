/**
 * TOC Generator Module with Active State Tracking
 */
const TOCGenerator = (() => {
    const CONFIG = {
        tocClass: '.toc',
        listClass: '.toc-list',
        targetAttr: 'target-container',
        scrollOffset: 100, // Allowance for sticky header
        activeClass: 'active',
        headingSelectors: 'h1, h2, h3, h4, h5, h6'
    };

    // Store references to avoid repetitive DOM queries
    let tocLinks = [];
    let headings = [];

    /**
     * Updates the active class in the TOC
     */
    const setActiveLink = (id) => {
        tocLinks.forEach(link => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle(CONFIG.activeClass, isActive);
        });
    };

    /**
     * Intersection Observer Logic: 
     * Detects which heading is currently at the top of the viewport
     */
    const initObserver = () => {
        const observerOptions = {
            // "rootMargin" defines the trigger point. 
            // -100px from top matches your sticky header allowance.
            // -70% from bottom ensures we trigger the one near the top.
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
     * Smooth scroll logic
     */
    const scrollToElement = (element) => {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - CONFIG.scrollOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    };

    const handleTocClick = (event) => {
        const link = event.target.closest('a');
        if (!link) return;

        event.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            scrollToElement(targetElement);
            history.pushState(null, null, `#${targetId}`);
        }
    };

    const init = () => {
        const tocWrapper = document.querySelector(CONFIG.tocClass);
        if (!tocWrapper) return;

        const targetSelector = tocWrapper.getAttribute(CONFIG.targetAttr);
        const container = document.querySelector(targetSelector);
        const tocList = tocWrapper.querySelector(CONFIG.listClass);

        if (!container || !tocList) return;

        headings = Array.from(container.querySelectorAll(CONFIG.headingSelectors));
        if (headings.length === 0) {
            tocWrapper.style.display = 'none';
            return;
        }

        const fragment = document.createDocumentFragment();

        headings.forEach((heading, index) => {
            // Failsafe: Generate ID if missing
            if (!heading.id) {
                heading.id = `section-${index}`;
            }

            const link = document.createElement('a');
            link.href = `#${heading.id}`;
            link.className = `toc-link h5 toc-${heading.tagName.toLowerCase()}`;
            link.textContent = heading.textContent.trim();
            
            fragment.appendChild(link);
            tocLinks.push(link);
        });

        tocList.innerHTML = '';
        tocList.appendChild(fragment);
        
        // Listeners
        tocList.addEventListener('click', handleTocClick);
        
        // Efficiency: Only start observer if browser supports it
        if ('IntersectionObserver' in window) {
            initObserver();
        }
    };

    return { init };
})();

document.addEventListener('DOMContentLoaded', TOCGenerator.init);