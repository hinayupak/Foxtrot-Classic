/**
 * Counter Animation
 * 
 * Animates numbers when a group becomes sufficiently visible in the viewport.
 * Includes safeguards to prevent animation errors when content does not contain
 * a valid number or does not qualify for animation.
 */
class CounterAnimation {
    constructor(options = {}) {
        this.groupSelector = options.groupSelector || '.animation-group-counter';
        this.itemSelector = options.itemSelector || '.animation-counter';

        this.thresholdTrigger = 0.2; // Start animation when 20% visible
        this.thresholdReset = 0.1;   // Reset when only 10% remains visible

        this.bufferTime = 300;       // Delay between sequential items
        this.duration = 1500;        // Animation duration (ms)

        this.groupTimers = new Map();

        this.init();
    }

    init() {
        const groups = document.querySelectorAll(this.groupSelector);
        if (!groups.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const ratio = entry.intersectionRatio;

                if (entry.isIntersecting && ratio >= this.thresholdTrigger) {
                    this.animateGroup(entry.target);
                } else if (ratio < this.thresholdReset) {
                    this.resetGroup(entry.target);
                }
            });
        }, {
            threshold: [this.thresholdReset, this.thresholdTrigger]
        });

        groups.forEach(group => {
            // Prepare all counter elements before animation begins
            group.querySelectorAll(this.itemSelector).forEach(el => this.prepareElement(el));

            observer.observe(group);
        });
    }

    /**
     * Extracts the numeric portion of the element text
     * and stores metadata required for animation.
     * 
     * If no number exists, the element is marked as non-animatable.
     */
    prepareElement(el) {
        const text = el.innerText.trim();
        
        // Fail-safe: If element is blank, mark as skip and exit
        if (!text) {
            el.dataset.counterSkip = 'true';
            return;
        }

        const match = text.match(/(\d+)/);

        // Fail-safe: no numeric value found
        if (!match) {
            el.dataset.counterSkip = 'true';
            return;
        }

        const number = parseInt(match[0], 10);

        // Fail-safe: invalid or zero values should not animate
        if (!Number.isFinite(number) || number <= 0) {
            el.dataset.counterSkip = 'true';
            return;
        }

        // Store metadata for animation
        el.dataset.targetNum = number;
        el.dataset.prefix = text.substring(0, match.index);
        el.dataset.suffix = text.substring(match.index + match[0].length);
        el.dataset.fullOriginal = text;

        // Initialize display state
        el.innerText = `${el.dataset.prefix}0${el.dataset.suffix}`;
    }

    /**
     * Resets a group so the animation can replay
     * if the user scrolls away and back again.
     */
    resetGroup(group) {
        if (this.groupTimers.has(group)) {
            this.groupTimers.get(group).forEach(t => clearTimeout(t));
            this.groupTimers.delete(group);
        }

        group.querySelectorAll(this.itemSelector).forEach(el => {
            // Skip non-animatable elements or elements never prepared
            if (el.dataset.counterSkip === 'true' || !el.dataset.targetNum) return;

            if (el.dataset.rafId) {
                cancelAnimationFrame(parseInt(el.dataset.rafId));
                delete el.dataset.rafId;
            }

            const prefix = el.dataset.prefix || '';
            const suffix = el.dataset.suffix || '';

            el.innerText = `${prefix}0${suffix}`;
            el.classList.remove('is-animated');
        });
    }

    /**
     * Animates all counters within a group sequentially.
     */
    animateGroup(group) {
        const counters = group.querySelectorAll(this.itemSelector);
        const timers = [];

        counters.forEach((el, index) => {
            // Skip elements that do not qualify for animation
            if (el.dataset.counterSkip === 'true' || !el.dataset.targetNum) return;

            if (el.classList.contains('is-animated')) return;

            el.classList.add('is-animated');

            const t = setTimeout(() => {
                this.runCounter(el);
            }, index * this.bufferTime);

            timers.push(t);
        });

        this.groupTimers.set(group, timers);
    }

    /**
     * Runs the animated count-up effect.
     */
    runCounter(el) {
        const target = parseInt(el.dataset.targetNum, 10);

        // Final safeguard against invalid values
        if (!Number.isFinite(target) || target <= 0) {
            if (el.dataset.fullOriginal) {
                el.innerText = el.dataset.fullOriginal;
            }
            return;
        }

        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';

        let startTime = null;

        const animation = (currentTime) => {
            if (!startTime) startTime = currentTime;

            const progress = Math.min((currentTime - startTime) / this.duration, 1);

            // EaseOutExpo easing for smoother finish
            const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            const currentCount = Math.floor(ease * target);

            el.innerText = `${prefix}${currentCount}${suffix}`;

            if (progress < 1) {
                el.dataset.rafId = requestAnimationFrame(animation);
            } else {
                // Restore original formatting when animation completes
                el.innerText = el.dataset.fullOriginal || `${prefix}${target}${suffix}`;
                delete el.dataset.rafId;
            }
        };

        el.dataset.rafId = requestAnimationFrame(animation);
    }
}

document.addEventListener('DOMContentLoaded', () => new CounterAnimation());