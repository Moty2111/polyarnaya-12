import { prefersReducedMotion } from './utils.js';

// Финал: звезда на крыше, гирлянда, золотой дым и тёплый свет. Тайминги — в CSS, здесь только классы и письмо.

export function createFinale({ card, onLetter }) {
  let timers = [];
  const reduced = prefersReducedMotion();

  function clearTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  }

  return {
    start() {
      card.classList.remove('is-finale-instant');
      card.classList.add('is-finale');
      clearTimers();
      const delay = reduced ? 250 : 1800;
      timers.push(
        window.setTimeout(() => {
          onLetter();
        }, delay)
      );
    },

    applyInstant() {
      card.classList.add('is-finale', 'is-finale-instant');
    },

    reset() {
      clearTimers();
      card.classList.remove('is-finale', 'is-finale-instant');
    },
  };
}
