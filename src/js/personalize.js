import { APP } from './config.js';

// Персонализация живёт только в URL: ничего не уходит на сервер.

export function cleanText(value, max, multiline = false) {
  if (typeof value !== 'string') return '';
  let text = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  if (multiline) {
    text = text.replace(/\r\n?/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  } else {
    text = text.replace(/\s+/g, ' ').trim();
  }
  return Array.from(text).slice(0, max).join('').trim();
}

export function readParams(search = window.location.search) {
  const params = new URLSearchParams(search);
  return {
    to: cleanText(params.get('to') || '', APP.limits.name),
    from: cleanText(params.get('from') || '', APP.limits.name),
    msg: cleanText(params.get('msg') || '', APP.limits.msg, true),
    reset: params.get('reset') === '1',
  };
}

export function buildShareUrl(base, { to, from, msg }) {
  const url = new URL(base);
  url.search = '';
  url.hash = '';
  const clean = {
    to: cleanText(to, APP.limits.name),
    from: cleanText(from, APP.limits.name),
    msg: cleanText(msg, APP.limits.msg, true),
  };
  if (clean.to) url.searchParams.set('to', clean.to);
  if (clean.from) url.searchParams.set('from', clean.from);
  if (clean.msg) url.searchParams.set('msg', clean.msg);
  return url.href;
}

export function syncUrl(personal) {
  try {
    const url = buildShareUrl(window.location.href, personal);
    window.history.replaceState(null, '', url);
  } catch {
    /* file:// или ограничения истории — не критично */
  }
}
