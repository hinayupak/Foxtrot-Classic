/**
 * Accordion helper for Section Pattern 5
 */
document.addEventListener('DOMContentLoaded', () => {
    // Target ONLY the accordion groups inside this specific block type.
    const accordionGroups = document.querySelectorAll('.section-pattern-5-block .foxtrot-accordion-group');

    accordionGroups.forEach(group => {
        // Use ':scope > details' to only select direct children.
        // This prevents bugs if you accidentally place a details block INSIDE the content of another details block.
        const detailsElements = group.querySelectorAll(':scope > details');

        detailsElements.forEach(targetDetail => {
            const summary = targetDetail.querySelector('summary');

            // Safety check: ensure summary exists
            if (!summary) return;

            summary.addEventListener('click', (e) => {
                // Stop the default instant open/close behavior
                e.preventDefault();

                // Check if we are opening or closing
                const isClosing = targetDetail.hasAttribute('open');

                // If Opening: Close all OTHER details in THIS specific group first
                if (!isClosing) {
                    detailsElements.forEach(sibling => {
                        // Only close siblings that are currently open and are not the target
                        if (sibling !== targetDetail && sibling.hasAttribute('open')) {
                            animateClose(sibling);
                        }
                    });
                    // Then open this one
                    animateOpen(targetDetail);
                } 
                // If Closing: Just close this one
                else {
                    animateClose(targetDetail);
                }
            });
        });
    });
});

/**
 * Animates a details element opening
 */
function animateOpen(details) {
    // Add open attribute so content is rendered (but visually hidden if height was 0)
    details.setAttribute('open', '');

    const summary = details.querySelector('summary');
    if (!summary) return;

    // Calculate heights
    const summaryHeight = summary.offsetHeight;
    const contentHeight = details.scrollHeight;

    // If already fully open, stop
    if (details.style.height === `${contentHeight}px`) return;

    // Run the animation
    const animation = details.animate(
        [
            { height: `${summaryHeight}px` }, // Start at summary height
            { height: `${contentHeight}px` }  // End at full height
        ], 
        {
            duration: 300,
            easing: 'ease-out'
        }
    );

    // Cleanup
    animation.onfinish = () => {
        details.style.height = ''; 
        details.open = true; 
    };
}

/**
 * Animates a details element closing
 */
function animateClose(details) {
    const summary = details.querySelector('summary');
    if (!summary) return;

    // alculate heights
    const startHeight = details.offsetHeight;
    const endHeight = summary.offsetHeight;

    // Run the animation
    const animation = details.animate(
        [
            { height: `${startHeight}px` },
            { height: `${endHeight}px` }
        ], 
        {
            duration: 300,
            easing: 'ease-out'
        }
    );

    // Cleanup
    animation.onfinish = () => {
        details.removeAttribute('open');
        details.style.height = ''; 
    };
}