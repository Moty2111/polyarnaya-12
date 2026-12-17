// Контроллер нативного <dialog>: showModal() даёт top-layer, инертный фон
// и закрытие по Escape; здесь — классы, фокус, обёртка Tab внутри панели и колбэки.

import { FOCUSABLE, qsa } from './utils.js';

export function createModal(modal, { onClose, onOpen } = {}) {
  if (!modal) return { open() {}, close() {}, isOpen: false, panel: null };
  const panel = modal.querySelector('.paper') || modal.querySelector('[role="dialog"]') || modal;
  let lastFocus = null;
  let silentClose = false;

  modal.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || !modal.open) return;
    const items = qsa(FOCUSABLE, panel).filter((el) => el.offsetParent !== null);
    if (!items.length) {
      event.preventDefault();
      panel.focus({ preventScroll: true });
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    const inside = panel.contains(active);
    if (event.shiftKey && (active === first || !inside)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !inside)) {
      event.preventDefault();
      first.focus();
    }
  });

  function focusTarget(focus) {
    if (focus && typeof focus.focus === 'function') return focus;
    return panel;
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal || event.target.closest('[data-close]')) close();
  });

  modal.addEventListener('close', () => {
    document.body.classList.toggle('is-modal-open', Boolean(document.querySelector('dialog[open]')));
    const wasSilent = silentClose;
    silentClose = false;
    if (lastFocus && document.contains(lastFocus) && !document.querySelector('dialog[open]')) {
      // нативный <dialog> обычно возвращает фокус сам; страхуемся для вложенных сценариев
      if (!wasSilent) lastFocus.focus({ preventScroll: true });
    }
    lastFocus = null;
    if (!wasSilent) onClose?.();
  });

  function open({ focus } = {}) {
    if (modal.open) return;
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
    document.body.classList.add('is-modal-open');
    onOpen?.();
    focusTarget(focus).focus({ preventScroll: true });
  }

  function close({ silent = false } = {}) {
    if (!modal.open) return;
    if (silent) silentClose = true;
    if (typeof modal.close === 'function') modal.close();
    else {
      modal.removeAttribute('open');
      modal.dispatchEvent(new Event('close'));
    }
  }

  return {
    open,
    close,
    get isOpen() {
      return modal.open;
    },
    panel,
  };
}
