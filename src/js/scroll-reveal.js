/**
 * scroll-reveal.js
 * Shared IntersectionObserver reveal for sections beyond the Hero.
 *
 * Progressive enhancement:
 * - Elements stay visible by default (no-JS, print, reduced-motion, or
 *   unsupported browsers never lose content).
 * - Only when the inline <head> check adds .js-reveal on <html> do
 *   unrevealed elements below the fold start faded/translated.
 *
 * No dependencies. Vanilla JS only.
 */

(function () {
  "use strict";

  var STAGGER_STEP = 60;
  var BASE_DELAY = 0;

  function revealAll(elements) {
    elements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  function init() {
    var elements = document.querySelectorAll(
      "section:not(.hero) .reveal-up, article:not(.hero) .reveal-up"
    );

    if (!elements.length) {
      return;
    }

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealAll(elements);
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          var el = entry.target;
          var step = parseInt(el.getAttribute("data-delay") || "0", 10);
          var delay = BASE_DELAY + step * STAGGER_STEP;

          el.style.transitionDelay = delay + "ms";
          el.classList.add("is-visible");

          observer.unobserve(el);
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
