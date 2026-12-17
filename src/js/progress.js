import { HINTS, PROGRESS_TEXT, plural } from './config.js';

// Индикатор из двенадцати окошек, счётчик и подсказка.

export function createProgress({ dotsEl, textEl, hintEl, letterBtn }) {
  const dots = [];
  for (let i = 1; i <= 12; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'progress__dot';
    dot.dataset.window = String(i);
    dot.setAttribute('aria-hidden', 'true');
    dotsEl.appendChild(dot);
    dots.push(dot);
  }

  let lastCount = -1;
  let lastFinale = null;

  function update(count, { finale = false } = {}) {
    dots.forEach((dot, index) => {
      dot.classList.toggle('is-lit', index < count);
    });
    if (count !== lastCount || finale !== Boolean(lastFinale)) {
      textEl.textContent = finale ? HINTS.done : PROGRESS_TEXT(count);
      lastCount = count;
    }
    if (count === 0) {
      hintEl.textContent = HINTS.start;
      hintEl.hidden = false;
    } else if (count < 12) {
      const left = 12 - count;
      hintEl.textContent = HINTS.left(left);
      hintEl.hidden = false;
    } else {
      hintEl.hidden = true;
    }
    document.body.classList.toggle('has-progress', count > 0);
    document.body.classList.toggle('has-letter', finale);
    document.body.style.setProperty('--lit', (count / 12).toFixed(3));
    if (finale !== lastFinale || finale) {
      letterBtn.hidden = !finale;
      lastFinale = finale;
    }
    dotsEl.setAttribute('aria-label', `Зажжено ${count} из 12 окон`);
  }

  // Начальное состояние
  update(0);

  return { update, dots };
}
