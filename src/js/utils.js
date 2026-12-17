export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const rand = (min, max) => min + Math.random() * (max - min);

export const pad2 = (n) => String(n).padStart(2, '0');

export function prefersReducedMotion() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function rafThrottle(fn) {
  let id = 0;
  let lastArgs = null;
  return (...args) => {
    lastArgs = args;
    if (id) return;
    id = requestAnimationFrame(() => {
      id = 0;
      fn(...lastArgs);
    });
  };
}

export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
