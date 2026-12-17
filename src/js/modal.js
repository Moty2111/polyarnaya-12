import { FOCUSABLE, qsa, prefersReducedMotion } from './utils.js';

// Общий каркас диалога: фокус-ловушка, Escape, возврат фокуса, плавное появление.

export function createModal(modal, { onClose, onOpen } = {}) {
  const panel = modal.querySelector('[role="dialog"]') || modal;
  let lastFocus = null;
  let isOpen = false;

  function focusables() {
    return qsa(FOCUSABLE, panel).filter((el) => el.offsetParent !== null || el === document.activeElement);
  }

  function onKeydown(event) {
    if (!isOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = focusables();
    if (!items.length) {
      event.preventDefault();
      panel.focus();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !panel.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  }

  modal.addEventListener('keydown', onKeydown);
  modal.addEventListener('click', (event) => {
    if (event.target.closest('[data-close]')) close();
  });

  function open({ focus } = {}) {
    if (isOpen) return;
    isOpen = true;
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modal.hidden = false;
    document.body.classList.add('is-modal-open');
    onOpen?.();
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      const target = focus || focusables()[0] || panel;
      target.focus({ preventScroll: true });
    });
  }

  function close({ silent = false } = {}) {
    if (!isOpen) return;
    isOpen = false;
    modal.classList.remove('is-open');
    const finish = () => {
      modal.hidden = true;
      document.body.classList.toggle('is-modal-open', !!document.querySelector('.modal.is-open'));
      if (!silent) onClose?.();
      if (lastFocus && document.contains(lastFocus)) {
        lastFocus.focus({ preventScroll: true });
      }
    };
    if (prefersReducedMotion()) finish();
    else window.setTimeout(finish, 320);
  }

  return {
    open,
    close,
    get isOpen() {
      return isOpen;
    },
    panel,
  };
}
