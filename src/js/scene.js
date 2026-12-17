import { rafThrottle, clamp, prefersReducedMotion } from './utils.js';

// Тёплое пятно света за курсором/пальцем и лёгкий параллакс дальнего плана.

export function createScene(card) {
  const reduced = prefersReducedMotion();
  let active = true;

  const apply = rafThrottle((x, y) => {
    card.style.setProperty('--mx', `${x.toFixed(1)}px`);
    card.style.setProperty('--my', `${y.toFixed(1)}px`);
    if (!reduced) {
      const nx = clamp((x / window.innerWidth - 0.5) * 2, -1, 1);
      const ny = clamp((y / window.innerHeight - 0.5) * 2, -1, 1);
      card.style.setProperty('--par-x', `${(-nx * 8).toFixed(2)}px`);
      card.style.setProperty('--par-y', `${(-ny * 5).toFixed(2)}px`);
    }
  });

  function onMove(event) {
    if (!active) return;
    apply(event.clientX, event.clientY);
  }

  function onLeave() {
    card.style.setProperty('--mx', '50vw');
    card.style.setProperty('--my', '42vh');
    card.style.setProperty('--par-x', '0px');
    card.style.setProperty('--par-y', '0px');
  }

  window.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);

  return {
    start() {
      active = true;
    },
    stop() {
      active = false;
    },
  };
}
