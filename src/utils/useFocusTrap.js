import { useEffect } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  'input:not([disabled]):not([type="hidden"])',
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) => {
      if (el.hasAttribute("disabled") || el.getAttribute("aria-hidden") === "true") {
        return false;
      }
      const style = window.getComputedStyle(el);
      return style.display !== "none" && style.visibility !== "hidden";
    }
  );
}

/**
 * Traps keyboard focus inside `containerRef` while `isOpen` is true,
 * handles Escape key closing, locks body scroll, marks external landmarks
 * inert, and restores focus to `triggerRef` (or prior activeElement) on close.
 */
export function useFocusTrap(isOpen, containerRef, triggerRef, onClose) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const container = containerRef?.current;
    const triggerNode =
      triggerRef?.current instanceof HTMLElement ? triggerRef.current : null;
    const previousFocused =
      triggerNode ||
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Mark top-level landmarks inert only if they do not contain the active trap
    const landmarkNodes = Array.from(
      document.querySelectorAll("header, main, footer")
    ).filter((el) => !container || !el.contains(container));

    const previousInertStates = landmarkNodes.map((el) => ({
      el,
      wasInert: Boolean(el.inert),
    }));
    landmarkNodes.forEach((el) => {
      el.inert = true;
    });

    const focusTimer = window.requestAnimationFrame(() => {
      if (!container) return;
      const focusables = getFocusableElements(container);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        if (!container.hasAttribute("tabindex")) {
          container.setAttribute("tabindex", "-1");
        }
        container.focus();
      }
    });

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose?.();
        return;
      }

      if (event.key !== "Tab" || !container) return;

      const focusables = getFocusableElements(container);
      if (focusables.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !container.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !container.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;

      previousInertStates.forEach(({ el, wasInert }) => {
        el.inert = wasInert;
      });

      const returnTarget =
        triggerNode && document.contains(triggerNode)
          ? triggerNode
          : previousFocused && document.contains(previousFocused)
            ? previousFocused
            : null;

      if (returnTarget) {
        window.requestAnimationFrame(() => {
          returnTarget.focus();
        });
      }
    };
  }, [isOpen, containerRef, triggerRef, onClose]);
}
