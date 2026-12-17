import { LETTER } from './config.js';
import { qs } from './utils.js';
import { createModal } from './modal.js';

// Финальное письмо: подстановка имени, подписи и текста через textContent (без innerHTML).

function winterLabel() {
  const now = new Date();
  const year = now.getFullYear();
  const newYear = now.getMonth() >= 6 ? year + 1 : year;
  return `зима ${newYear - 1} / ${newYear}`;
}

export function createLetter({ modalEl, handlers = {} }) {
  const titleEl = qs('#letterTitle', modalEl);
  const bodyEl = qs('#letterBody', modalEl);
  const signEl = qs('#letterSign', modalEl);
  const dateEl = qs('#letterDate', modalEl);
  const dialog = qs('#letterDialog', modalEl);

  if (dateEl) dateEl.textContent = winterLabel();

  const modal = createModal(modalEl, {
    onClose: () => handlers.onClose?.(),
  });

  function render(personal) {
    const { to, from, msg } = personal || { to: '', from: '', msg: '' };
    titleEl.textContent = to ? LETTER.titleWithName(to) : LETTER.title;
    bodyEl.textContent = msg || LETTER.defaultBody;
    const sign = from ? LETTER.signWithName(from) : LETTER.defaultSign;
    signEl.textContent = `— ${sign}`;
  }

  qs('#letterShare', modalEl)?.addEventListener('click', () => handlers.onShare?.());
  qs('#letterReset', modalEl)?.addEventListener('click', () => handlers.onReset?.());
  qs('#letterEdit', modalEl)?.addEventListener('click', () => handlers.onEdit?.());

  return {
    open(personal) {
      render(personal);
      modal.open({ focus: dialog });
    },
    close(options) {
      modal.close(options);
    },
    isOpen: () => modal.isOpen,
    render,
  };
}
