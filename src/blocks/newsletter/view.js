/**
 * Newsletter Confirmation Handler
 *
 * Hides `.newsletter-bottom-text` when a Gravity Forms
 * `.gform_confirmation_message` appears inside `.shortcode`
 */

document.addEventListener('DOMContentLoaded', () => {

    /**
     * =========================================================
     * CONFIGURATION (Easy to modify)
     * =========================================================
     */
    const BLOCK_SELECTOR        = '.newsletter-block';
    const SHORTCODE_SELECTOR    = '.shortcode';
    const CONFIRM_SELECTOR      = '.gform_confirmation_message';
    const BOTTOM_TEXT_SELECTOR  = '.newsletter-bottom-text';

    /**
     * =========================================================
     * SELECT ALL NEWSLETTER BLOCKS
     * =========================================================
     */
    const blocks = document.querySelectorAll(BLOCK_SELECTOR);
    if (!blocks.length) return; // Fail safe if no blocks exist

    /**
     * =========================================================
     * PROCESS EACH NEWSLETTER BLOCK
     * =========================================================
     */
    blocks.forEach(block => {

        const shortcodeContainer = block.querySelector(SHORTCODE_SELECTOR);
        const bottomText         = block.querySelector(BOTTOM_TEXT_SELECTOR);

        // Fail safe: required elements must exist
        if (!shortcodeContainer || !bottomText) return;

        /**
         * Function to hide the bottom text
         */
        const hideBottomText = () => {
            // Prevent running twice
            if (bottomText.dataset.hidden) return;
            bottomText.dataset.hidden = "true";

            // Apply transition styles
            bottomText.style.transition = 'opacity 0.3s ease, transform 0.5s ease';
            bottomText.style.opacity = '0';
            bottomText.style.transform = 'translateY(-10px)';

            // Hide completely after animation
            setTimeout(() => {
                bottomText.style.display = 'none';
            }, 300); // Must match transition duration
        };

        /**
         * If confirmation already exists (page reload after submission)
         */
        if (shortcodeContainer.querySelector(CONFIRM_SELECTOR)) {
            hideBottomText();
            return;
        }

        /**
         * Observe dynamic changes inside the shortcode container
         * Gravity Forms inserts the confirmation message asynchronously
         */
        const observer = new MutationObserver(() => {

            if (shortcodeContainer.querySelector(CONFIRM_SELECTOR)) {
                hideBottomText();

                // Stop observing once the action is completed
                observer.disconnect();
            }

        });

        observer.observe(shortcodeContainer, {
            childList: true,
            subtree: true
        });

    });

});