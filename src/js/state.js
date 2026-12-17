// Единственный источник истины: фаза сцены, зажжённые окна, звук и сохранение прогресса.

const VALID = new Set(Array.from({ length: 12 }, (_, i) => i + 1));

export function createState({ storage, saved }) {
  const lit = new Set((saved?.lit || []).filter((id) => VALID.has(id)));
  let soundOn = Boolean(saved?.soundOn);
  let letterSeen = Boolean(saved?.letterSeen);
  let phase = lit.size === 12 ? 'finale' : lit.size > 0 ? 'playing' : 'intro';

  const listeners = new Map();

  function emit(type, detail) {
    const set = listeners.get(type);
    if (!set) return;
    set.forEach((fn) => fn(detail));
  }

  function persist() {
    storage.save({
      lit: Array.from(lit).sort((a, b) => a - b),
      soundOn,
      letterSeen,
    });
  }

  return {
    on(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
      return () => listeners.get(type)?.delete(fn);
    },

    get phase() {
      return phase;
    },
    get lit() {
      return lit;
    },
    get count() {
      return lit.size;
    },
    get soundOn() {
      return soundOn;
    },

    has(id) {
      return lit.has(id);
    },

    lightWindow(id) {
      if (!VALID.has(id)) return 'invalid';
      if (lit.has(id)) {
        emit('replay', { id });
        return 'replay';
      }
      lit.add(id);
      phase = 'playing';
      persist();
      emit('lit', { id });
      if (lit.size === 12) {
        phase = 'finale';
        emit('all');
        return 'all';
      }
      return 'lit';
    },

    markLetterSeen() {
      letterSeen = true;
      persist();
    },

    setSound(on) {
      soundOn = Boolean(on);
      persist();
      emit('sound', { on: soundOn });
    },

    reset() {
      lit.clear();
      phase = 'intro';
      persist();
      emit('reset');
    },
  };
}
