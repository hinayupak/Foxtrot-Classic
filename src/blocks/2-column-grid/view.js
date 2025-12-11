/**
 * Accordion helper
 */
document.addEventListener('DOMContentLoaded', () => {
    const accordionGroups = document.querySelectorAll('.foxtrot-accordion-group');

    accordionGroups.forEach(group => {
        const detailsElements = group.querySelectorAll('details');

        detailsElements.forEach(targetDetail => {
            const summary = targetDetail.querySelector('summary');

            // We listen to the CLICK on the summary, not the toggle event
            summary.addEventListener('click', (e) => {
                // 1. Stop the default instant open/close behavior
                e.preventDefault();

                // 2. Check if we are opening or closing
                const isClosing = targetDetail.hasAttribute('open');

                // 3. If Opening: Close all OTHER details in this group first
                if (!isClosing) {
                    detailsElements.forEach(sibling => {
                        if (sibling !== targetDetail && sibling.hasAttribute('open')) {
                            animateClose(sibling);
                        }
                    });
                    // Then open this one
                    animateOpen(targetDetail);
                } 
                // 4. If Closing: Just close this one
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
    // 1. Add open attribute so content is rendered in DOM (but hidden visually if height was 0)
    details.setAttribute('open', '');

    // 2. Calculate the start height (just the summary)
    const summaryHeight = details.querySelector('summary').offsetHeight;
    
    // 3. Calculate the end height (summary + content)
    // We need to query the content height now that 'open' is set
    const contentHeight = details.scrollHeight;

    // 4. If already fully open, stop
    if (details.style.height === `${contentHeight}px`) return;

    // 5. Run the animation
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

    // 6. When animation finishes, clean up styles so content can resize dynamically if window resizes
    animation.onfinish = () => {
        details.style.height = ''; 
        details.open = true; // Ensure state remains
    };
}

/**
 * Animates a details element closing
 */
function animateClose(details) {
    // 1. Calculate start and end heights
    const startHeight = details.offsetHeight;
    const endHeight = details.querySelector('summary').offsetHeight;

    // 2. Run the animation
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

    // 3. When animation finishes, actually remove the 'open' attribute
    animation.onfinish = () => {
        details.removeAttribute('open');
        details.style.height = ''; 
    };
}