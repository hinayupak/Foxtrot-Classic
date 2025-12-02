document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.25 // Trigger when 25% of the block is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const block = entry.target;
            const counters = block.querySelectorAll('.foxtrot-animate-num');

            if (entry.isIntersecting) {
                // --- ENTERING VIEWPORT ---
                
                // Get duration from parent
                const durationAttr = block.getAttribute('data-duration');
                const duration = parseFloat(durationAttr) * 1000 || 700;

                counters.forEach(counter => {
                    // Only start if not already running
                    if (!counter.hasAttribute('data-animating')) {
                        animateValue(counter, duration);
                    }
                });

            } else {
                // --- LEAVING VIEWPORT ---
                
                counters.forEach(counter => {
                    // 1. Mark as stopped so the animation loop knows to quit
                    counter.removeAttribute('data-animating');

                    // 2. Reset the number to 0 (or 0.0) instantly
                    const targetString = counter.getAttribute('data-target');
                    const isDecimal = targetString.includes('.');
                    const decimalPlaces = isDecimal ? targetString.split('.')[1].length : 0;
                    
                    counter.innerText = isDecimal ? "0." + "0".repeat(decimalPlaces) : "0";
                });
            }
        });
    }, observerOptions);

    // Initialize
    const blocks = document.querySelectorAll('.foxtrot-block.counter-block');
    blocks.forEach(block => {
        observer.observe(block);
    });
});

function animateValue(obj, duration) {
    // Flag to indicate animation is active
    obj.setAttribute('data-animating', 'true');

    const targetString = obj.getAttribute('data-target');
    const target = parseFloat(targetString);
    
    // Determine decimal formatting
    const isDecimal = targetString.includes('.') || !Number.isInteger(target);
    const decimalPlaces = isDecimal ? targetString.split('.')[1].length : 0;

    let startTimestamp = null;
    
    const step = (timestamp) => {
        // STOP CHECK: If the attribute was removed (because user scrolled away), stop the loop
        if (!obj.hasAttribute('data-animating')) return;

        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        // Easing function (easeOutQuad) for smoother feel: t * (2 - t)
        // or simple linear: const currentValue = progress * target;
        const ease = progress * (2 - progress); 
        const currentValue = ease * target;

        // Update DOM
        if (isDecimal) {
            obj.innerHTML = currentValue.toFixed(decimalPlaces);
        } else {
            obj.innerHTML = Math.floor(currentValue);
        }

        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            // Final check to ensure we land exactly on the target
            if (obj.hasAttribute('data-animating')) {
                obj.innerHTML = targetString;
            }
        }
    };

    window.requestAnimationFrame(step);
}