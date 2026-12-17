// Безопасная обёртка localStorage: ошибки приватного режима и повреждённые данные не ломают открытку.

export function createStorage(key, version) {
  function available() {
    try {
      const probe = '__p12_probe__';
      localStorage.setItem(probe, '1');
      localStorage.removeItem(probe);
      return true;
    } catch {
      return false;
    }
  }

  const ok = available();

  return {
    load() {
      if (!ok) return null;
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (!data || typeof data !== 'object' || data.version !== version) return null;
        const lit = Array.isArray(data.lit)
          ? Array.from(new Set(data.lit.filter((n) => Number.isInteger(n) && n >= 1 && n <= 12)))
          : [];
        return {
          lit,
          soundOn: Boolean(data.soundOn),
          letterSeen: Boolean(data.letterSeen),
        };
      } catch {
        return null;
      }
    },

    save(data) {
      if (!ok) return;
      try {
        localStorage.setItem(key, JSON.stringify({ version, ...data }));
      } catch {
        /* хранилище переполнено или недоступно — просто продолжаем без сохранения */
      }
    },

    clear() {
      if (!ok) return;
      try {
        localStorage.removeItem(key);
      } catch {
        /* noop */
      }
    },
  };
}
