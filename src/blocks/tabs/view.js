/**
 * Foxtrot Tabs - Frontend Interactivity
 */
(function () {
    'use strict';

    const ANIMATION_DURATION = 400;

    const initTabsBlock = (container) => {
        if (!container) return;

        const innerContainer = container.querySelector('.tabs-block__inner');
        if (!innerContainer) return;

        const switchTab = (activeTrigger) => {
            const targetPanelId = activeTrigger.getAttribute('aria-controls');
            const targetPanel = document.getElementById(targetPanelId);

            if (!targetPanel || container.dataset.animating === 'true') return;

            container.dataset.animating = 'true';

            const allWrappers = innerContainer.querySelectorAll(':scope > .tab-panel-block');

            allWrappers.forEach((wrapper) => {
                const trigger = wrapper.querySelector('.tab-trigger');
                const panel = wrapper.querySelector('.tab-panel');
                const isTarget = trigger === activeTrigger;

                // Update Wrapper Class
                wrapper.classList.toggle('active', isTarget);

                // Update Trigger state
                if (trigger) {
                    trigger.classList.toggle('active', isTarget);
                    trigger.setAttribute('aria-selected', isTarget ? 'true' : 'false');
                    trigger.setAttribute('tabindex', isTarget ? '0' : '-1');
                }

                // Update Panel state (Fade Logic)
                if (panel) {
                    if (isTarget) {
                        panel.removeAttribute('hidden');
                        window.requestAnimationFrame(() => {
                            panel.classList.add('active');
                        });
                    } else {
                        if (panel.classList.contains('active')) {
                            panel.classList.remove('active');
                            setTimeout(() => {
                                if (!panel.classList.contains('active')) {
                                    panel.setAttribute('hidden', '');
                                }
                            }, ANIMATION_DURATION);
                        }
                    }
                }
            });

            setTimeout(() => {
                container.dataset.animating = 'false';
            }, ANIMATION_DURATION);
        };

        innerContainer.addEventListener('click', (event) => {
            const trigger = event.target.closest('.tab-trigger');
            if (!trigger || !innerContainer.contains(trigger)) return;
            event.preventDefault();
            switchTab(trigger);
        });

        // Keyboard Navigation
        innerContainer.addEventListener('keydown', (event) => {
            const trigger = event.target.closest('.tab-trigger');
            if (!trigger) return;

            const triggers = Array.from(innerContainer.querySelectorAll('.tab-trigger'));
            const index = triggers.indexOf(trigger);
            let nextIndex;

            switch (event.key) {
                case 'ArrowRight': case 'ArrowDown':
                    nextIndex = (index + 1) % triggers.length;
                    break;
                case 'ArrowLeft': case 'ArrowUp':
                    nextIndex = (index - 1 + triggers.length) % triggers.length;
                    break;
                case 'Home': nextIndex = 0; break;
                case 'End': nextIndex = triggers.length - 1; break;
                default: return; 
            }

            event.preventDefault();
            triggers[nextIndex].focus();
        });
    };

    const setup = () => {
        const instances = document.querySelectorAll('.foxtrot-block.tabs-block');
        instances.forEach((instance) => {
            if (instance.dataset.tabsInitialized) return;
            initTabsBlock(instance);
            instance.dataset.tabsInitialized = 'true';
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }

    if (window.wp && window.wp.data) {
        window.wp.data.subscribe(() => {
            setTimeout(setup, 150);
        });
    }
})();