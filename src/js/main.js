import { APP, HOUSE, LETTER } from './config.js';
import { qs, clamp, prefersReducedMotion } from './utils.js';
import { createStorage } from './storage.js';
import { readParams, buildShareUrl, syncUrl } from './personalize.js';
import { createState } from './state.js';
import { createWindows } from './windows.js';
import { createProgress } from './progress.js';
import { createFinale } from './finale.js';
import { createLetter } from './letter.js';
import { createGift } from './gift.js';
import { createAudio } from './audio.js';
import { createSnow } from './snow.js';
import { createScene } from './scene.js';
import { shareLink } from './share.js';

const card = document.body;
const reduced = prefersReducedMotion();

/* ---------- Звёзды на небе ---------- */
function buildStars() {
  const wrap = qs('#stars');
  if (!wrap) return;
  const frag = document.createDocumentFragment();
  const total = window.innerWidth < 700 ? 46 : 78;
  for (let i = 0; i < total; i += 1) {
    const star = document.createElement('i');
    star.className = i % 9 === 0 ? 'star star--big' : 'star';
    star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.top = `${(Math.pow(Math.random(), 1.25) * 66).toFixed(2)}%`;
    star.style.setProperty('--s', `${(i % 9 === 0 ? 2.6 + Math.random() * 1.8 : 1 + Math.random() * 1.7).toFixed(2)}px`);
    star.style.setProperty('--d', `${(-Math.random() * 8).toFixed(2)}s`);
    star.style.setProperty('--dur', `${(2.8 + Math.random() * 4.2).toFixed(2)}s`);
    star.style.setProperty('--tw', (0.3 + Math.random() * 0.55).toFixed(2));
    frag.appendChild(star);
  }
  wrap.appendChild(frag);
}

/* ---------- Пазы и подоконники в SVG дома ---------- */
function buildRecesses() {
  const group = qs('#recesses');
  if (!group) return;
  const NS = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs) => {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  };
  HOUSE.windows.forEach((w) => {
    const g = make('g', {});
    g.appendChild(make('rect', { x: w.x - 6, y: w.y - 6, width: w.w + 12, height: w.h + 12, rx: 4, fill: '#0A1222' }));
    g.appendChild(make('rect', { x: w.x - 10, y: w.y + w.h + 3, width: w.w + 20, height: 9, rx: 3.5, fill: '#E6EFF8' }));
    g.appendChild(make('rect', { x: w.x - 5, y: w.y + w.h - 1, width: w.w * 0.46, height: 5.5, rx: 2.75, fill: '#FBF6EC' }));
    g.appendChild(make('rect', { x: w.x + w.w * 0.58, y: w.y + w.h + 1, width: w.w * 0.32, height: 4, rx: 2, fill: '#FBF6EC' }));
    group.appendChild(g);
  });
}

/* ---------- Параметры и хранилище ---------- */
const storage = createStorage(APP.storageKey, APP.storageVersion);
const params = readParams();

if (params.reset) {
  storage.clear();
  try {
    const url = new URL(window.location.href);
    url.searchParams.delete('reset');
    window.history.replaceState(null, '', url);
  } catch {
    /* noop */
  }
}

const saved = params.reset ? null : storage.load();
let personal = { to: params.to, from: params.from, msg: params.msg };

/* ---------- Тост ---------- */
const toastEl = qs('#toast');
let toastTimer = 0;
function toast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 3000);
}

/* ---------- Базовая сцена ---------- */
buildStars();
buildRecesses();

const audio = createAudio();
const sceneLight = createScene(card);
const snowBack = createSnow(qs('#snowBack'), {
  count: 54,
  radius: [0.7, 1.8],
  speed: [9, 22],
  alpha: [0.28, 0.7],
  flakeRatio: 0.12,
  drift: 9,
});
const snowFront = createSnow(qs('#snowFront'), {
  count: 20,
  radius: [1.8, 3.8],
  speed: [30, 62],
  alpha: [0.45, 0.9],
  flakeRatio: 0.45,
  drift: 16,
});

/* ---------- Записка с пожеланием ---------- */
const note = qs('#note');
const noteTag = qs('#noteTag');
const noteWish = qs('#noteWish');
const noteMeta = qs('#noteMeta');
let noteHideTimer = 0;
let noteAutoTimer = 0;
let activeNoteBtn = null;

function positionNote(btn) {
  if (!note || !btn) return;
  if (window.matchMedia('(max-width: 760px)').matches) {
    note.style.removeProperty('left');
    note.style.removeProperty('top');
    return;
  }
  const rect = btn.getBoundingClientRect();
  const houseRect = qs('#houseWrap')?.getBoundingClientRect();
  const nw = note.offsetWidth || 292;
  const nh = note.offsetHeight || 160;
  let left = rect.right + 20;
  if (houseRect && houseRect.right + 20 + nw <= window.innerWidth - 14) {
    left = houseRect.right + 20;
  } else if (houseRect && houseRect.left - 20 - nw >= 14) {
    left = houseRect.left - 20 - nw;
  } else {
    if (left + nw > window.innerWidth - 16) left = rect.left - nw - 20;
    if (left < 16) left = clamp(rect.left + rect.width / 2 - nw / 2, 16, window.innerWidth - nw - 16);
  }
  const top = clamp(rect.top + rect.height / 2 - nh / 2, 86, window.innerHeight - nh - 100);
  note.style.left = `${Math.round(left)}px`;
  note.style.top = `${Math.round(top)}px`;
}

function hideNote() {
  if (!note) return;
  window.clearTimeout(noteHideTimer);
  window.clearTimeout(noteAutoTimer);
  note.classList.remove('is-open');
  card.classList.remove('note-open');
  activeNoteBtn = null;
  noteHideTimer = window.setTimeout(() => {
    note.hidden = true;
  }, reduced ? 0 : 240);
}

function showNote(id, btn, isReplay = false) {
  if (!note) return;
  const data = HOUSE.windows.find((w) => w.id === id);
  if (!data) return;
  window.clearTimeout(noteHideTimer);
  window.clearTimeout(noteAutoTimer);
  noteTag.textContent = isReplay ? `Окно ${id} из 12 · уже горит` : `Окно ${id} из 12`;
  noteWish.textContent = data.wish;
  noteMeta.textContent = data.short;
  note.hidden = false;
  activeNoteBtn = btn;
  card.classList.add('note-open');
  positionNote(btn);
  requestAnimationFrame(() => note.classList.add('is-open'));
  noteAutoTimer = window.setTimeout(hideNote, 15000);
}

qs('#noteClose')?.addEventListener('click', hideNote);

/* ---------- Прогресс и финал ---------- */
const progress = createProgress({
  dotsEl: qs('#progressDots'),
  textEl: qs('#progressText'),
  hintEl: qs('#hint'),
  letterBtn: qs('#openLetter'),
});

let letter = null;
let gift = null;
let finaleTimer = 0;

function openLetter() {
  hideNote();
  letter?.open(personal);
  state.markLetterSeen();
}

const finale = createFinale({
  card,
  onLetter: () => {
    openLetter();
  },
});

function resetAll() {
  window.clearTimeout(finaleTimer);
  state.reset();
  windows.reset();
  finale.reset();
  progress.update(0, { finale: false });
  hideNote();
  letter?.close({ silent: true });
  snowBack.setFinale(false);
  snowFront.setFinale(false);
  if (state.soundOn) audio.playReset();
  toast('Окна снова погасли — зажгите их, когда захотите');
  windows.getButton(1)?.focus({ preventScroll: true });
}

async function shareCurrent() {
  const url = buildShareUrl(window.location.href, personal);
  const result = await shareLink({ url, title: 'Полярная, 12', text: LETTER.shareText });
  if (result.method === 'copy') toast('Ссылка скопирована — отправьте её близким');
  else if (result.method === 'failed') toast('Не удалось скопировать ссылку — попробуйте ещё раз');
}

letter = createLetter({
  modalEl: qs('#letterModal'),
  handlers: {
    onShare: shareCurrent,
    onReset: resetAll,
    onEdit: () => gift?.open(),
  },
});

gift = createGift({
  modalEl: qs('#giftModal'),
  getPersonal: () => personal,
  toast,
  onApply: (next) => {
    personal = next;
    syncUrl(personal);
    letter.render(personal);
  },
});

/* ---------- Окна и состояние ---------- */
const state = createState({ storage, saved });

const windows = createWindows({
  container: qs('#windows'),
  onActivate: handleWindow,
});

function handleWindow(id, btn) {
  const result = state.lightWindow(id);
  if (result === 'replay' || result === 'invalid') {
    if (result === 'replay') {
      windows.replay(id);
      if (state.soundOn) audio.playWindow(id);
      showNote(id, btn, true);
    }
    return;
  }
  if (result === 'lit' || result === 'all') {
    windows.light(id);
    if (state.soundOn) audio.playWindow(id);
    progress.update(state.count, { finale: false });
    if (result === 'all') {
      showNote(id, btn);
      progress.update(12, { finale: true });
      hideNote();
      snowBack.setFinale(true);
      snowFront.setFinale(true);
      if (state.soundOn) audio.playFinale();
      window.clearTimeout(finaleTimer);
      finaleTimer = window.setTimeout(() => finale.start(), reduced ? 120 : 520);
    } else {
      showNote(id, btn);
    }
  }
}

/* ---------- Восстановление прогресса ---------- */
const soundToggle = qs('#soundToggle');
function syncSoundUi() {
  if (!soundToggle) return;
  soundToggle.classList.toggle('is-on', state.soundOn);
  soundToggle.setAttribute('aria-pressed', String(state.soundOn));
  soundToggle.setAttribute('aria-label', state.soundOn ? 'Звук включён. Выключить звук' : 'Звук выключен. Включить звук');
}
syncSoundUi();

soundToggle?.addEventListener('click', () => {
  const next = !state.soundOn;
  state.setSound(next);
  syncSoundUi();
  if (next) {
    audio.playToggle();
    toast('Звук включён — у каждого окна своя нота');
  } else {
    audio.suspend();
    toast('Звук выключен');
  }
});

if (saved && state.count > 0) {
  Array.from(state.lit).forEach((id) => windows.light(id, { instant: true }));
  if (state.count === 12) {
    finale.applyInstant();
    progress.update(12, { finale: true });
    snowBack.setFinale(true);
    snowFront.setFinale(true);
  } else {
    progress.update(state.count, { finale: false });
  }
}

/* ---------- Кнопки интерфейса ---------- */
qs('#giftOpen')?.addEventListener('click', () => gift.open());
qs('#openLetter')?.addEventListener('click', openLetter);

/* ---------- Снег, свет и видимость вкладки ---------- */
function startAmbient() {
  snowBack.start();
  snowFront.start();
  sceneLight.start();
}
function stopAmbient() {
  snowBack.stop();
  snowFront.stop();
  sceneLight.stop();
}

startAmbient();
card.classList.add('is-ready');

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopAmbient();
    audio.suspend();
  } else {
    startAmbient();
    if (state.soundOn) audio.resume();
  }
});

window.addEventListener('resize', () => {
  if (activeNoteBtn && note && !note.hidden) positionNote(activeNoteBtn);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (letter.isOpen() || gift.isOpen()) return;
  if (note && !note.hidden) hideNote();
});
