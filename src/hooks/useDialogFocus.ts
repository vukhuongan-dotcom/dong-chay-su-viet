'use client';

import { type RefObject, useEffect } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface UseDialogFocusOptions {
  initialFocusSelector?: string;
  lockMainInert?: boolean;
}

export function useDialogFocus(
  open: boolean,
  dialogRef: RefObject<HTMLElement | null>,
  options: UseDialogFocusOptions = {}
): void {
  const { initialFocusSelector, lockMainInert = true } = options;

  useEffect(() => {
    if (!open || typeof document === 'undefined') return;

    const prevFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const mainEl = lockMainInert ? document.getElementById('main-content') : null;
    const hadInert = mainEl ? mainEl.hasAttribute('inert') : false;

    if (mainEl && !hadInert) {
      mainEl.setAttribute('inert', '');
    }

    const rafId = window.requestAnimationFrame(() => {
      const container = dialogRef.current;
      if (!container) return;
      let target: HTMLElement | null = null;
      if (initialFocusSelector) {
        const q = container.querySelector<HTMLElement>(initialFocusSelector);
        if (q && q.offsetParent !== null) target = q;
      }
      if (!target) {
        const list = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
          (el) => el.offsetParent !== null
        );
        target = list[0] ?? container;
      }
      if (target && !target.hasAttribute('tabindex') && target === container) {
        target.setAttribute('tabindex', '-1');
      }
      target?.focus({ preventScroll: true });
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const container = dialogRef.current;
      if (!container) return;
      const focusables = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => {
        const style = window.getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden' && el.offsetParent !== null;
      });

      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (e.shiftKey) {
        if (!container.contains(active) || active === first) {
          e.preventDefault();
          last.focus({ preventScroll: true });
        }
      } else if (!container.contains(active) || active === last) {
        e.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    document.addEventListener('keydown', onKeyDown, true);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', onKeyDown, true);
      if (mainEl && !hadInert) {
        mainEl.removeAttribute('inert');
      }
      if (prevFocused && document.contains(prevFocused)) {
        prevFocused.focus({ preventScroll: true });
      }
    };
  }, [open, dialogRef, initialFocusSelector, lockMainInert]);
}
