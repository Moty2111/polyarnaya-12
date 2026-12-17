import { APP } from './config.js';
import { qs } from './utils.js';
import { createModal } from './modal.js';
import { buildShareUrl, cleanText } from './personalize.js';
import { copyText } from './share.js';

// Диалог «Подарить открытку»: имена и текст → ссылка с параметрами ?to&from&msg.

export function createGift({ modalEl, getPersonal, onApply, toast }) {
  const form = qs('#giftForm', modalEl);
  const toEl = qs('#giftTo', modalEl);
  const fromEl = qs('#giftFrom', modalEl);
  const msgEl = qs('#giftMsg', modalEl);
  const linkEl = qs('#giftLink', modalEl);
  const previewEl = qs('#giftPreview', modalEl);
  const dialog = qs('#giftDialog', modalEl);

  const modal = createModal(modalEl, {
    onClose: () => {
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    },
  });

  function collect() {
    return {
      to: cleanText(toEl.value, APP.limits.name),
      from: cleanText(fromEl.value, APP.limits.name),
      msg: cleanText(msgEl.value, APP.limits.msg, true),
    };
  }

  function update() {
    const personal = collect();
    const url = buildShareUrl(window.location.href, personal);
    linkEl.value = url;
    previewEl.href = url;
    return personal;
  }

  function open() {
    const personal = getPersonal();
    toEl.value = personal.to || '';
    fromEl.value = personal.from || '';
    msgEl.value = personal.msg || '';
    update();
    modal.open({ focus: toEl });
  }

  [toEl, fromEl, msgEl].forEach((el) => el.addEventListener('input', update));

  previewEl.addEventListener('click', () => {
    onApply?.(update());
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const personal = update();
    onApply?.(personal);
    const copied = await copyText(linkEl.value);
    if (copied) {
      toast('Ссылка-подарок скопирована — отправьте её близким');
    } else {
      linkEl.focus();
      linkEl.select();
      toast('Ссылка готова — скопируйте её из поля');
    }
  });

  return {
    open,
    close: (options) => modal.close(options),
    isOpen: () => modal.isOpen,
  };
}
