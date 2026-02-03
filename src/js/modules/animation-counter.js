/**
 * Counter Animation
 */
class CounterAnimation {
    constructor(options = {}) {
        this.groupSelector = options.groupSelector || '.animation-group-counter';
        this.itemSelector = options.itemSelector || '.animation-counter';
        this.thresholdTrigger = 0.8; // Start at 80% visible
        this.thresholdReset = 0.1;   // Reset when only 10% remains visible
        this.bufferTime = 300;       // 0.3s between items
        this.duration = 1500;        // 1.5s animation duration
        
        this.groupTimers = new Map();
        this.init();
    }

    init() {
        const groups = document.querySelectorAll(this.groupSelector);
        
        // Setup Intersection Observer with two thresholds
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const ratio = entry.intersectionRatio;
                
                if (entry.isIntersecting && ratio >= this.thresholdTrigger) {
                    this.animateGroup(entry.target);
                } else if (ratio < this.thresholdReset) {
                    // Reset if the user scrolls far enough away
                    this.resetGroup(entry.target);
                }
            });
        }, { 
            threshold: [this.thresholdReset, this.thresholdTrigger] 
        });

        groups.forEach(group => {
            // Pre-parse and store target values before any animation starts
            group.querySelectorAll(this.itemSelector).forEach(el => this.prepareElement(el));
            observer.observe(group);
        });
    }

    /**
     * Captures the original number and structure and stores it in data attributes
     */
    prepareElement(el) {
        const text = el.innerText.trim();
        const match = text.match(/(\d+)/);
        if (!match) return;

        // Store data so we don't "lose" the target when text changes to 0
        el.dataset.targetNum = match[0];
        el.dataset.prefix = text.substring(0, match.index);
        el.dataset.suffix = text.substring(match.index + match[0].length);
        el.dataset.fullOriginal = text;
        
        // Set initial state to zero
        el.innerText = `${el.dataset.prefix}0${el.dataset.suffix}`;
    }

    resetGroup(group) {
        // Clear pending sequential start timers
        if (this.groupTimers.has(group)) {
            this.groupTimers.get(group).forEach(t => clearTimeout(t));
            this.groupTimers.delete(group);
        }

        group.querySelectorAll(this.itemSelector).forEach(el => {
            // Stop any current animation frame
            if (el.dataset.rafId) cancelAnimationFrame(parseInt(el.dataset.rafId));
            
            // Reset to zero and allow re-animation
            el.innerText = `${el.dataset.prefix || ''}0${el.dataset.suffix || ''}`;
            el.classList.remove('is-animated');
        });
    }

    animateGroup(group) {
        const counters = group.querySelectorAll(this.itemSelector);
        const timers = [];

        counters.forEach((el, index) => {
            // Prevent restarting if already animating or already finished in this view
            if (el.classList.contains('is-animated')) return;
            el.classList.add('is-animated');

            const t = setTimeout(() => {
                this.runCounter(el);
            }, index * this.bufferTime);
            
            timers.push(t);
        });

        this.groupTimers.set(group, timers);
    }

    runCounter(el) {
        const target = parseInt(el.dataset.targetNum, 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        let startTime = null;

        const animation = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / this.duration, 1);
            
            // easeOutExpo easing for a premium feel
            const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const currentCount = Math.floor(ease * target);
            
            el.innerText = `${prefix}${currentCount}${suffix}`;

            if (progress < 1) {
                el.dataset.rafId = requestAnimationFrame(animation);
            } else {
                el.innerText = el.dataset.fullOriginal;
                delete el.dataset.rafId;
            }
        };

        el.dataset.rafId = requestAnimationFrame(animation);
    }
}

document.addEventListener('DOMContentLoaded', () => new CounterAnimation());