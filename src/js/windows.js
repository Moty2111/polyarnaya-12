import { HOUSE } from './config.js';
import { getScene } from './scenes.js';

// Окна дома: настоящие <button> с aria-label, состояниями is-lit / is-replay / is-just-lit.

export function createWindows({ container, onActivate }) {
  const { w: vw, h: vh } = HOUSE.viewBox;
  const { windows } = HOUSE;
  const map = new Map();

  windows.forEach((w) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'window';
    btn.dataset.window = String(w.id);
    btn.dataset.scene = w.scene;
    btn.style.left = `${((w.x / vw) * 100).toFixed(3)}%`;
    btn.style.top = `${((w.y / vh) * 100).toFixed(3)}%`;
    btn.style.width = `${((w.w / vw) * 100).toFixed(3)}%`;
    btn.style.height = `${((w.h / vh) * 100).toFixed(3)}%`;
    btn.style.setProperty('--i', String(w.id));
    btn.setAttribute('aria-label', `Окно ${w.id} из 12: ${w.title}`);
    btn.innerHTML = `
      <span class="window__glass" aria-hidden="true">
        ${getScene(w.scene)}
        <span class="window__frost"></span>
      </span>
      <span class="window__bars" aria-hidden="true"></span>`;
    btn.addEventListener('click', () => onActivate(w.id, btn));
    container.appendChild(btn);
    map.set(w.id, { el: btn, data: w });
  });

  function light(id, { instant = false } = {}) {
    const item = map.get(id);
    if (!item) return;
    const { el, data } = item;
    if (!instant) {
      el.classList.remove('is-just-lit');
      // перезапуск анимации вспышки
      void el.offsetWidth;
    }
    el.classList.add('is-lit');
    if (!instant) el.classList.add('is-just-lit');
    el.setAttribute('aria-label', `Окно ${id} из 12, горит: ${data.title}`);
  }

  function replay(id) {
    const item = map.get(id);
    if (!item) return;
    const { el } = item;
    el.classList.remove('is-replay');
    void el.offsetWidth;
    el.classList.add('is-replay');
    window.setTimeout(() => el.classList.remove('is-replay'), 650);
  }

  function reset() {
    map.forEach(({ el, data }) => {
      el.classList.remove('is-lit', 'is-just-lit', 'is-replay');
      el.setAttribute('aria-label', `Окно ${data.id} из 12: ${data.title}`);
    });
  }

  return {
    light,
    replay,
    reset,
    getButton: (id) => map.get(id)?.el || null,
    getData: (id) => map.get(id)?.data || null,
    all: () => Array.from(map.values()).map((item) => item.el),
  };
}
