/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/gutenberg/wp-block-accordion.js":
/*!************************************************!*\
  !*** ./src/js/gutenberg/wp-block-accordion.js ***!
  \************************************************/
/***/ (() => {

/**
 * Gutenberg Accordion Animation Handler
 * 
 * Optimized for performance and resource efficiency. Uses forced initial states
 * to override Interactivity API hydration and Web Animations API for smooth transitions.
 * 
 * @version 1.3.0
 */
(() => {
  /** @type {WeakMap<HTMLElement, {isAnimating: boolean, lastOpenState: boolean}>} */
  const accordionState = new WeakMap();

  /** @const {Object} Animation settings */
  const SETTINGS = {
    duration: 300,
    easing: 'ease-out',
    attributeFilter: ['class']
  };

  /**
   * Animates the panel height using Web Animations API.
   * 
   * @param {HTMLElement} item  - The accordion item container.
   * @param {HTMLElement} panel - The content panel.
   * @param {boolean} isOpen    - Target state.
   */
  const animatePanel = (item, panel, isOpen) => {
    const state = accordionState.get(item);
    if (!state || state.isAnimating) return;
    state.isAnimating = true;
    if (isOpen) {
      panel.style.display = 'block';
    }
    const startHeight = isOpen ? 0 : panel.offsetHeight;
    const endHeight = isOpen ? panel.scrollHeight : 0;
    const animation = panel.animate([{
      height: `${startHeight}px`,
      opacity: isOpen ? 0 : 1
    }, {
      height: `${endHeight}px`,
      opacity: isOpen ? 1 : 0
    }], {
      duration: SETTINGS.duration,
      easing: SETTINGS.easing
    });
    animation.onfinish = () => {
      panel.style.height = isOpen ? 'auto' : '0px';
      panel.style.display = isOpen ? 'block' : 'none';
      panel.style.opacity = isOpen ? '1' : '0';
      state.isAnimating = false;
    };
  };

  /**
   * Sets the initial DOM state.
   * Applies !important styles strictly on load to force visibility for open items.
   * 
   * @param {HTMLElement} item 
   * @param {HTMLElement} panel 
   */
  const syncInitialState = (item, panel) => {
    const isOpen = item.classList.contains('is-open');
    panel.style.overflow = 'hidden';
    if (isOpen) {
      // Force visibility on initial load to override Gutenberg hydration
      panel.style.setProperty('display', 'block', 'important');
      panel.style.setProperty('height', 'auto', 'important');
      panel.style.setProperty('opacity', '1', 'important');

      // Release !important after hydration so animations can work on click
      setTimeout(() => {
        panel.style.display = 'block';
        panel.style.height = 'auto';
        panel.style.opacity = '1';
      }, 500);
    } else {
      panel.style.display = 'none';
      panel.style.height = '0px';
      panel.style.opacity = '0';
    }
    accordionState.set(item, {
      isAnimating: false,
      lastOpenState: isOpen
    });
  };

  /**
   * Core initialization
   */
  const init = () => {
    const items = document.querySelectorAll('.wp-block-accordion-item');
    if (!items.length) return;
    items.forEach(item => {
      const panel = item.querySelector('.wp-block-accordion-panel');
      if (!panel) return;

      // 1. Initial Force-Sync
      syncInitialState(item, panel);

      // 2. Setup Mutation Observer
      const observer = new MutationObserver(() => {
        const isOpen = item.classList.contains('is-open');
        const state = accordionState.get(item);
        if (state && state.lastOpenState !== isOpen) {
          state.lastOpenState = isOpen;
          animatePanel(item, panel, isOpen);
        }
      });
      observer.observe(item, {
        attributes: true,
        attributeFilter: SETTINGS.attributeFilter
      });
    });
  };

  // Initialize on DOM Ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/***/ }),

/***/ "./src/js/index.js":
/*!*************************!*\
  !*** ./src/js/index.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _scss_style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../scss/style.scss */ "./src/scss/style.scss");
/* harmony import */ var _gutenberg_wp_block_accordion__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./gutenberg/wp-block-accordion */ "./src/js/gutenberg/wp-block-accordion.js");
/* harmony import */ var _gutenberg_wp_block_accordion__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_gutenberg_wp_block_accordion__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _modules_header__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/header */ "./src/js/modules/header.js");
/* harmony import */ var _modules_header__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_modules_header__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _modules_navigation__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/navigation */ "./src/js/modules/navigation.js");
/* harmony import */ var _modules_navigation__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_modules_navigation__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _modules_toc__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/toc */ "./src/js/modules/toc.js");
/* harmony import */ var _modules_toc__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_modules_toc__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _modules_animation_counter__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/animation-counter */ "./src/js/modules/animation-counter.js");
/* harmony import */ var _modules_animation_counter__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_modules_animation_counter__WEBPACK_IMPORTED_MODULE_5__);
// Import SCSS so Webpack processes it


// Gutenberg


// Import Modules





// console.log('Foxtrot Theme: Assets Loaded');

/***/ }),

/***/ "./src/js/modules/animation-counter.js":
/*!*********************************************!*\
  !*** ./src/js/modules/animation-counter.js ***!
  \*********************************************/
/***/ (() => {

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
    this.thresholdReset = 0.1; // Reset when only 10% remains visible

    this.bufferTime = 300; // Delay between sequential items
    this.duration = 1500; // Animation duration (ms)

    this.groupTimers = new Map();
    this.init();
  }
  init() {
    const groups = document.querySelectorAll(this.groupSelector);
    if (!groups.length) return;
    const observer = new IntersectionObserver(entries => {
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
    const animation = currentTime => {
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

/***/ }),

/***/ "./src/js/modules/header.js":
/*!**********************************!*\
  !*** ./src/js/modules/header.js ***!
  \**********************************/
/***/ (() => {

const header = document.querySelector('header.site-header');
const headerBg = () => {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};

// On scroll
window.addEventListener('scroll', headerBg);
// On page load
headerBg();

/***/ }),

/***/ "./src/js/modules/navigation.js":
/*!**************************************!*\
  !*** ./src/js/modules/navigation.js ***!
  \**************************************/
/***/ (() => {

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
  if (toggleBtn) toggleBtn.addEventListener('click', e => {
    e.preventDefault();
    toggleMenu();
  });
  if (closeBtn) closeBtn.addEventListener('click', e => {
    e.preventDefault();
    body.classList.remove('menu-open');
  });
  if (backdrop) backdrop.addEventListener('click', () => {
    body.classList.remove('menu-open');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && body.classList.contains('menu-open')) body.classList.remove('menu-open');
  });

  // --- 2. Mobile Submenu Logic (Fixed) ---
  const mobileNav = document.querySelector('.mobile-navigation');
  if (mobileNav) {
    // Find all parent items
    const parents = mobileNav.querySelectorAll('.menu-item-has-children');
    parents.forEach(parent => {
      // Check if toggle already exists to prevent duplicates on re-renders
      if (parent.querySelector('.submenu-toggle')) return;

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
      toggle.addEventListener('click', function (e) {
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

/***/ }),

/***/ "./src/js/modules/toc.js":
/*!*******************************!*\
  !*** ./src/js/modules/toc.js ***!
  \*******************************/
/***/ (() => {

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
  const slugify = text => {
    return text.toString().toLowerCase().trim().normalize('NFD') // Decompose combined characters (accents)
    .replace(/[\u0300-\u036f]/g, '') // Remove the accent marks
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/[^\w-]+/g, '') // Remove non-word characters (symbols)
    .replace(/--+/g, '-') // Consolidate multiple hyphens
    .replace(/^-+/, '') // Trim leading hyphen
    .replace(/-+$/, '') // Trim trailing hyphen
    || 'section'; // Absolute fallback
  };

  /**
   * Logic to prevent duplicate IDs. If 'my-heading' exists, 
   * it generates 'my-heading-2', etc.
   * @param {string} baseSlug 
   * @returns {string} Unique ID
   */
  const generateUniqueId = baseSlug => {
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
  const setActiveLink = id => {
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
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    }, observerOptions);
    headings.forEach(heading => observer.observe(heading));
  };

  /**
   * Orchestrates the smooth scroll animation with the custom offset.
   * @param {HTMLElement} element - The target heading element.
   */
  const scrollToElement = element => {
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
  const handleTocClick = event => {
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
    headings.forEach(heading => {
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
  return {
    init
  };
})();

// Bootstrapping the module
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', TOCGenerator.init);
} else {
  TOCGenerator.init();
}

/***/ }),

/***/ "./src/scss/style.scss":
/*!*****************************!*\
  !*** ./src/scss/style.scss ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"theme": 0,
/******/ 			"./style-theme": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = globalThis["webpackChunkfoxtrot"] = globalThis["webpackChunkfoxtrot"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["./style-theme"], () => (__webpack_require__("./src/js/index.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=theme.js.map