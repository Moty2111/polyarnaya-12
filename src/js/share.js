// Поделиться: Web Share API на телефоне → буфер обмена → запасной вариант через textarea.

export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* переходим к запасному способу */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

export async function shareLink({ url, title, text }) {
  const touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (touch && navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return { method: 'share' };
    } catch (error) {
      if (error && error.name === 'AbortError') return { method: 'cancelled' };
      /* иначе пробуем скопировать */
    }
  }
  const copied = await copyText(url);
  return { method: copied ? 'copy' : 'failed' };
}
