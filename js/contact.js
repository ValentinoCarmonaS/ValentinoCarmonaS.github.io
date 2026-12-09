/**
 * contact.js
 * Progressive quick-copy email control for Section 08 (#contact).
 *
 * - Reveals #contact-copy-btn on init (zero dead buttons when JS is disabled).
 * - Copies email via navigator.clipboard.writeText with monotonic sequence guard,
 *   immediate visual + aria-live="polite" feedback, and clean ~2.5s auto-reset.
 * - Restarts reset timer cleanly on rapid repeated activations without stacking notices.
 * - Falls back to persistent manual-copy guidance + visible email selection
 *   on missing API, insecure context, or denied permission (zero deprecated APIs).
 */
(function () {
  "use strict";

  var COPY_RESET_MS = 2500;
  var DEFAULT_LABEL = "Copy email";
  var COPIED_LABEL = "Email copied";
  var FALLBACK_LABEL = "Copy manually";

  function initContactCopy() {
    var button = document.getElementById("contact-copy-btn");
    var emailEl = document.getElementById("contact-email-value");
    var statusEl = document.getElementById("contact-copy-status");

    if (!button || !statusEl) {
      return;
    }

    var labelEl = button.querySelector(".contact__copy-label");
    var resetTimerId = null;
    var announceRafId = null;
    var copySeq = 0;

    function clearResetTimer() {
      if (resetTimerId !== null) {
        window.clearTimeout(resetTimerId);
        resetTimerId = null;
      }
    }

    function clearAnnounceRaf() {
      if (announceRafId !== null && typeof window.cancelAnimationFrame === "function") {
        window.cancelAnimationFrame(announceRafId);
        announceRafId = null;
      }
    }

    function setLabel(text) {
      if (labelEl) {
        labelEl.textContent = text;
      } else {
        button.textContent = text;
      }
    }

    function resetCopyState() {
      clearResetTimer();
      clearAnnounceRaf();
      button.setAttribute("data-copy-state", "idle");
      setLabel(DEFAULT_LABEL);
      statusEl.textContent = "";
      statusEl.removeAttribute("data-status-type");
    }

    function announceStatus(type, message) {
      clearAnnounceRaf();
      statusEl.setAttribute("data-status-type", type);
      statusEl.textContent = "";

      if (typeof window.requestAnimationFrame === "function") {
        announceRafId = window.requestAnimationFrame(function () {
          statusEl.textContent = message;
          announceRafId = null;
        });
      } else {
        statusEl.textContent = message;
      }
    }

    function selectVisibleEmail(targetEl) {
      if (!targetEl) {
        return;
      }

      try {
        var selection = window.getSelection();
        if (!selection || typeof document.createRange !== "function") {
          return;
        }
        var range = document.createRange();
        range.selectNodeContents(targetEl);
        selection.removeAllRanges();
        selection.addRange(range);
      } catch (_err) {
        // Ignore selection errors in restricted environments
      }
    }

    function activateManualFallback(email) {
      clearResetTimer();
      selectVisibleEmail(emailEl);
      button.setAttribute("data-copy-state", "fallback");
      setLabel(FALLBACK_LABEL);
      announceStatus(
        "fallback",
        "Automatic copy unavailable. Select and copy " + email + " above, or use Send Email."
      );
    }

    function handleCopyClick() {
      var email =
        button.getAttribute("data-email") ||
        (emailEl ? emailEl.textContent.trim() : "");

      if (!email) {
        return;
      }

      var currentSeq = ++copySeq;
      clearResetTimer();
      clearAnnounceRaf();

      var canUseClipboard = Boolean(
        navigator.clipboard &&
          typeof navigator.clipboard.writeText === "function" &&
          window.isSecureContext !== false
      );

      if (!canUseClipboard) {
        activateManualFallback(email);
        return;
      }

      navigator.clipboard.writeText(email).then(
        function onCopySuccess() {
          if (currentSeq !== copySeq) {
            return;
          }
          clearResetTimer();
          button.setAttribute("data-copy-state", "copied");
          setLabel(COPIED_LABEL);
          announceStatus("copied", "Email address copied to clipboard: " + email);
          resetTimerId = window.setTimeout(resetCopyState, COPY_RESET_MS);
        },
        function onCopyFallback() {
          if (currentSeq !== copySeq) {
            return;
          }
          activateManualFallback(email);
        }
      );
    }

    button.hidden = false;
    button.addEventListener("click", handleCopyClick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initContactCopy);
  } else {
    initContactCopy();
  }
})();
