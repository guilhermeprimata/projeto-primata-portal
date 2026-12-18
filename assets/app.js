import { ALL_GAMES, gameDesc, gameUrl } from './games.js?v=4.5';
import { locales, translations, localized, tagLabel, gameTags, themes } from './editorial.js?v=4.8';
import { frames } from './frames.js?v=4.5';

const arcade = document.body.dataset.site === 'arcade';
const byId = (id) => document.getElementById(id);
const search = byId('search');
const dialog = byId('player');
const frame = byId('player-frame');
const origins = [
  { id: 'colecao2', color: 'c2', hash: 'colecao-dois', name: 'c2', label: 'early', description: 'localDesc' },
  { id: 'quickplay', color: 'qp', hash: 'quickplay', title: 'Quickplay', label: 'browser', description: 'quickDesc' },
  { id: 'steam', color: 'cc', title: 'Capital Criminal', label: 'steamDemo', description: 'capitalDesc' },
];
const capital = { id: 'capital_criminal', name: 'Capital Criminal', emoji: '💼', source: 'steam', category: 'estrategia' };
const catalog = [...ALL_GAMES, capital].map((game) => ({ ...game, tags: gameTags(game) }));
const bySource = new Map(origins.map((origin) => [origin.id, origin]));
const originName = (origin) => origin.title || t(origin.name);
const normalize = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
const defaultOrigin = arcade ? 'colecao2' : 'all';
const batchSize = 12;
const tagCounts = new Map();
for (const game of catalog) {
  for (const tag of game.tags) tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
}
const maxTagCount = Math.max(...tagCounts.values());
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const hoverEffects = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
const tagCloud = byId('tag-cloud');
const cloudStage = tagCloud.closest('.tag-cloud-stage') ?? tagCloud;
const radar = tagCloud.closest('.radar') ?? cloudStage;
const cloudHover = matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)');
const cardsOnScreen = new Set();
const decodedAtlases = new Map();
const cardObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) cardsOnScreen.add(entry.target);
    else cardsOnScreen.delete(entry.target);
  }
});

function storedLanguage() {
  try {
    return localStorage.getItem('ppg_lang_v1');
  } catch {
    return null;
  }
}

function initialLanguage() {
  const urlLanguage = new URL(location.href).searchParams.get('lang');
  for (const value of [urlLanguage, storedLanguage(), ...navigator.languages, 'pt-BR']) {
    if (locales.includes(value)) return value;
    if (value) {
      const match = locales.find((locale) => locale.split('-')[0] === value.split('-')[0].toLowerCase());
      if (match) return match;
    }
  }
}

const state = { lang: initialLanguage(), origin: defaultOrigin, tag: '', theme: '', limit: batchSize };
let t = translations(state.lang);
let activeGame;
let opener;

function node(tag, options = {}) {
  const element = document.createElement(tag);
  if (options.className) element.className = options.className;
  if (options.text) element.textContent = options.text;
  return element;
}

function button(className, text, listener) {
  const control = node('button', { className, text });
  control.type = 'button';
  control.addEventListener('click', listener);
  return control;
}

function selectOrigin(id) {
  state.origin = id;
  state.tag = '';
  state.theme = '';
  search.value = '';
  refresh();
}

function renderOrigins() {
  byId('origins').replaceChildren(...origins.map((origin) => {
    const link = node('a', { className: `origin ${origin.color}` });
    if (origin.hash) link.id = origin.hash;
    link.href = origin.hash ? '#browse' : '#capital-criminal';
    link.dataset.origin = origin.id;
    link.append(
      node('p', { className: 'label', text: t(origin.label) }),
      node('h3', { text: originName(origin) }),
      node('p', { text: t(origin.description) })
    );
    if (origin.hash) link.addEventListener('click', () => selectOrigin(origin.id));
    return link;
  }));
  const options = [{ id: 'all', title: t('all') }, ...origins];
  byId('filters').replaceChildren(...options.map((origin) => {
    const filter = button('filter', originName(origin), () => selectOrigin(origin.id));
    filter.dataset.origin = origin.id;
    return filter;
  }));
}

function applyDiscovery(key, id) {
  state.origin = 'all';
  state[key] = state[key] === id ? '' : id;
  state[key === 'tag' ? 'theme' : 'tag'] = '';
  search.value = '';
  refresh();
  byId('browse').scrollIntoView({ block: 'start', behavior: 'instant' });
}

function renderDiscovery() {
  byId('theme-grid').replaceChildren(...themes.map((theme) => {
    const control = button('theme', '', () => applyDiscovery('theme', theme.id));
    control.dataset.theme = theme.id;
    control.append(
      node('strong', { text: localized(theme.name, state.lang) }),
      node('span', { text: localized(theme.note, state.lang) })
    );
    return control;
  }));
  const weightedTags = [...tagCounts].sort(([a], [b]) =>
    tagLabel(a, state.lang).localeCompare(tagLabel(b, state.lang), state.lang)
  );
  resetCloud();
  cloudTags = weightedTags.map(([tag, count], index) => {
    const control = button('tag', '', () => applyDiscovery('tag', tag));
    const label = node('span', { className: 'tag-label', text: tagLabel(tag, state.lang) });
    control.append(label);
    control.dataset.tag = tag;
    control.style.setProperty('--tag-size', `${1 + 1.8 * count / maxTagCount}rem`);
    control.style.setProperty('--drift-x', `${7 + index % 4}px`);
    control.style.setProperty('--drift-y', `${8 + index % 5}px`);
    control.style.setProperty('--period', `${5.5 + index % 6 * .55}s`);
    control.style.setProperty('--phase', `${-index * .79}s`);
    control.title = t('results').replace('{n}', count);
    return { tag: control, label, depth: .72 + index % 7 * .09,
      x: 0, y: 0, speedX: 0, speedY: 0, targetX: 0, targetY: 0, lift: 0, targetLift: 0 };
  });
  tagCloud.replaceChildren(...cloudTags.map(({ tag }) => tag));
}

function matchGames() {
  const words = normalize(search.value).split(/\s+/).filter(Boolean);
  const theme = themes.find((item) => item.id === state.theme);
  return catalog.filter((game) => {
    if (state.origin !== 'all' && game.source !== state.origin) return false;
    if (state.tag && !game.tags.includes(state.tag)) return false;
    if (theme && !theme.ids.split(' ').includes(game.id)) return false;
    const origin = bySource.get(game.source);
    const description = game.source === 'steam' ? t('capitalText') : gameDesc(game, state.lang);
    const tags = game.tags.map((tag) => tagLabel(tag, state.lang)).join(' ');
    const themed = themes.filter((item) => item.ids.split(' ').includes(game.id))
      .map((item) => localized(item.name, state.lang)).join(' ');
    const searchable = normalize(`${game.name} ${description} ${originName(origin)} ${tags} ${themed}`);
    return words.every((word) => searchable.includes(word));
  });
}

function gameCard(game) {
  const origin = bySource.get(game.source);
  const steam = game.source === 'steam';
  const card = steam ? node('a') : button('', '', (event) => openGame(game, event.currentTarget));
  if (steam) card.href = '#capital-criminal';
  card.className = `game ${origin.color}`;
  card.dataset.game = game.id;
  const reel = frames[game.id];
  if (reel?.length) {
    card.classList.add('has-gameplay');
    const gallery = node('span', { className: 'game-reel' });
    gallery.setAttribute('aria-hidden', 'true');
    for (const [index, [atlas, slot, rows]] of reel.entries()) {
      const scene = node('span', { className: index === 0 ? 'game-scene is-current' : 'game-scene' });
      const url = `./assets/gallery/${atlas}`;
      scene.dataset.atlas = url;
      scene.style.setProperty('--rows', String(rows));
      scene.style.setProperty('--position', `${rows > 1 ? 100 * slot / (rows - 1) : 0}%`);
      if (index === 0) scene.style.backgroundImage = `url("${url}")`;
      gallery.append(scene);
    }
    card.append(gallery);
    if (reel.length > 1) cardObserver.observe(card);
  }
  const meta = node('span', { className: 'game-meta' });
  const icon = node('span', { className: 'game-icon', text: game.emoji });
  icon.setAttribute('aria-hidden', 'true');
  meta.append(icon, node('span', { text: `${originName(origin)} · ${tagLabel(game.category, state.lang)}` }));
  card.append(
    meta,
    node('strong', { text: game.name }),
    node('span', { className: 'description', text: steam ? t('capitalDesc') : gameDesc(game, state.lang) }),
    node('span', { className: 'game-cta', text: steam ? t('ctaSteam') : t('play') })
  );
  return card;
}

function renderGames() {
  const matches = matchGames();
  const grid = byId('games');
  cardObserver.disconnect();
  cardsOnScreen.clear();
  grid.replaceChildren(...matches.slice(0, state.limit).map(gameCard));
  if (!matches.length) grid.append(node('p', { text: t('empty') }));
  const theme = themes.find((item) => item.id === state.theme);
  const selected = state.tag ? tagLabel(state.tag, state.lang) : theme && localized(theme.name, state.lang);
  byId('results').textContent = [t('results').replace('{n}', matches.length), selected].filter(Boolean).join(' · ');
  byId('more').hidden = matches.length <= state.limit;
  byId('clear').hidden = !(search.value || state.tag || state.theme || state.origin !== defaultOrigin);
  for (const item of document.querySelectorAll('.filter, .theme, .tag')) {
    const active = item.dataset.origin === state.origin || item.dataset.theme === state.theme || item.dataset.tag === state.tag;
    item.setAttribute('aria-pressed', String(active));
  }
  for (const item of document.querySelectorAll('.origin')) {
    item.classList.toggle('active', item.dataset.origin === state.origin);
  }
}

function refresh() {
  state.limit = batchSize;
  renderGames();
}

function renderLanguage() {
  t = translations(state.lang);
  document.documentElement.lang = state.lang;
  byId('locale').value = state.lang;
  byId('locale').setAttribute('aria-label', t('language'));
  byId('filters').setAttribute('aria-label', t('categoria'));
  for (const item of document.querySelectorAll('[data-copy]')) item.textContent = t(item.dataset.copy);
  for (const item of document.querySelectorAll('[data-placeholder]')) item.placeholder = t(item.dataset.placeholder);
  byId('close').setAttribute('aria-label', t('close'));
  renderOrigins();
  renderDiscovery();
  renderGames();
}

function addressFor(game) {
  const url = new URL(location.href);
  url.searchParams.delete('game');
  if (game) url.searchParams.set('jogo', game.id);
  else url.searchParams.delete('jogo');
  return url;
}

function openGame(game, trigger, push = true) {
  if (activeGame?.id === game.id) return;
  activeGame = game;
  opener = trigger;
  const url = arcade && game.source === 'colecao2' ? `./games/${encodeURIComponent(game.slug)}/` : gameUrl(game);
  byId('player-title').textContent = game.name;
  byId('share').textContent = t('share');
  byId('player-link').href = url;
  frame.title = game.name;
  frame.src = url;
  if (!dialog.open) dialog.showModal();
  byId('close').focus();
  if (push) history.pushState({ primataPlayer: true }, '', addressFor(game));
  document.title = `${game.name} — Projeto Primata Games`;
}

function closeGame(fromHistory = false) {
  if (!activeGame) return;
  activeGame = null;
  frame.removeAttribute('src');
  dialog.close();
  document.title = siteTitle;
  if (!fromHistory) {
    if (history.state?.primataPlayer) history.back();
    else history.replaceState(null, '', addressFor());
  }
  if (opener?.isConnected) opener.focus();
  opener = null;
}

function syncPlayer() {
  const params = new URLSearchParams(location.search);
  const identifier = params.get('jogo') || params.get('game');
  const game = catalog.find((item) => item.source !== 'steam' && (item.id === identifier || item.slug === identifier || item.file === identifier));
  if (game) openGame(game, null, false);
  else closeGame(true);
}

function syncOrigin() {
  const origin = origins.find((item) => item.hash && location.hash === `#${item.hash}`);
  if (origin) selectOrigin(origin.id);
}

const siteTitle = document.title;
byId('count-c2').textContent = catalog.filter((game) => game.source === 'colecao2').length;
byId('count-qp').textContent = catalog.filter((game) => game.source === 'quickplay').length;
byId('fullscreen').hidden = !document.fullscreenEnabled;
byId('share').hidden = !navigator.clipboard?.writeText;
byId('locale').addEventListener('change', (event) => {
  state.lang = event.target.value;
  try { localStorage.setItem('ppg_lang_v1', state.lang); } catch { /* Private browsing. */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', state.lang);
  history.replaceState(history.state, '', url);
  renderLanguage();
});
search.addEventListener('input', refresh);
byId('clear').addEventListener('click', () => {
  selectOrigin(defaultOrigin);
  search.focus();
});
byId('more').addEventListener('click', () => {
  const index = state.limit;
  state.limit += batchSize;
  renderGames();
  byId('games').children[index]?.focus({ preventScroll: true });
});
byId('random').addEventListener('click', (event) => {
  const playable = matchGames().filter((game) => game.source !== 'steam');
  const fallback = catalog.filter((game) => game.source !== 'steam');
  const list = playable.length ? playable : fallback;
  openGame(list[Math.floor(Math.random() * list.length)], event.currentTarget);
});
byId('close').addEventListener('click', () => closeGame());
byId('share').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(addressFor(activeGame).href);
    byId('share').textContent = t('copied');
  } catch {
    byId('player-link').focus();
  }
});
byId('fullscreen').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await frame.requestFullscreen();
  } catch {
    byId('player-link').focus();
  }
});
dialog.addEventListener('cancel', (event) => { event.preventDefault(); closeGame(); });
window.addEventListener('popstate', syncPlayer);
window.addEventListener('hashchange', syncOrigin);

const hero = byId('topo');
hero.addEventListener('pointermove', (event) => {
  if (!hoverEffects.matches) return;
  const rect = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  hero.style.setProperty('--my', `${event.clientY - rect.top}px`);
});

let cloudTags = [];
let pointer = null;
let frameId = 0;
let lastFrame = 0;
let needsTargets = false;

function updateTargets() {
  needsTargets = false;
  const panel = radar.getBoundingClientRect();
  const cloud = cloudStage.getBoundingClientRect();
  if (!panel.width || !panel.height || !cloud.width || !cloud.height) return;

  const cursorX = pointer.x - cloud.left;
  const cursorY = pointer.y - cloud.top;
  const directionX = Math.max(-1, Math.min(1, 2 * (pointer.x - panel.left) / panel.width - 1));
  const directionY = Math.max(-1, Math.min(1, 2 * (pointer.y - panel.top) / panel.height - 1));
  const radius = Math.min(240, Math.max(110, cloud.width * .45));
  const swayX = Math.min(32, cloud.width * .075);
  const swayY = Math.min(24, cloud.height * .09);
  const gustX = Math.max(-36, Math.min(36, pointer.travelX)) * 10;
  const gustY = Math.max(-36, Math.min(36, pointer.travelY)) * 10;
  pointer.travelX = pointer.travelY = 0;

  for (const item of cloudTags) {
    const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = item.tag;
    const dx = cursorX - (offsetLeft + offsetWidth / 2);
    const dy = cursorY - (offsetTop + offsetHeight / 2);
    const influence = Math.max(0, 1 - Math.hypot(dx, dy) / radius) ** 2;
    item.targetX = (swayX * directionX + dx * influence) * item.depth;
    item.targetY = (swayY * directionY + dy * influence) * item.depth;
    item.speedX += gustX * influence * item.depth;
    item.speedY += gustY * influence * item.depth;
    item.targetLift = .14 * influence;
  }

  tagCloud.style.setProperty('--cloud-yaw', (directionX * 15).toFixed(2) + 'deg');
  tagCloud.style.setProperty('--cloud-pitch', (-directionY * 12).toFixed(2) + 'deg');
  tagCloud.style.setProperty('--cursor-x', cursorX + 'px');
  tagCloud.style.setProperty('--cursor-y', cursorY + 'px');
  tagCloud.classList.add('is-tracking');
}

function scheduleCloudFrame() {
  if (!frameId) frameId = requestAnimationFrame(animateCloud);
}

function animateCloud(now) {
  frameId = 0;
  const dt = lastFrame ? Math.min((now - lastFrame) / 1000, .025) : 1 / 60;
  lastFrame = now;
  if (needsTargets && pointer) updateTargets();
  let moving = false;

  for (const item of cloudTags) {
    const stiffness = 155 / item.depth;
    item.speedX += ((item.targetX - item.x) * stiffness - item.speedX * 15) * dt;
    item.speedY += ((item.targetY - item.y) * stiffness - item.speedY * 15) * dt;
    item.x += item.speedX * dt;
    item.y += item.speedY * dt;
    item.lift += (item.targetLift - item.lift) * Math.min(1, 14 * dt);
    const active = Math.hypot(item.targetX - item.x, item.targetY - item.y) > .06 ||
      Math.hypot(item.speedX, item.speedY) > .25 || Math.abs(item.targetLift - item.lift) > .002;
    if (!active) {
      item.x = item.targetX;
      item.y = item.targetY;
      item.speedX = item.speedY = 0;
      item.lift = item.targetLift;
    }
    item.label.style.setProperty('--offset-x', item.x.toFixed(2) + 'px');
    item.label.style.setProperty('--offset-y', item.y.toFixed(2) + 'px');
    item.label.style.setProperty('--lift', (1 + item.lift).toFixed(3));
    item.label.style.setProperty('--tilt', Math.max(-6, Math.min(6, item.speedX / 34)).toFixed(2) + 'deg');
    moving ||= active;
  }

  if (moving) scheduleCloudFrame();
  else lastFrame = 0;
}

function releaseCloud() {
  if (!pointer) return;
  pointer = null;
  needsTargets = false;
  tagCloud.classList.remove('is-tracking');
  tagCloud.style.removeProperty('--cloud-yaw');
  tagCloud.style.removeProperty('--cloud-pitch');
  for (const item of cloudTags) item.targetX = item.targetY = item.targetLift = 0;
  scheduleCloudFrame();
}

radar.addEventListener('pointermove', event => {
  if (!cloudHover.matches || event.pointerType !== 'mouse') return;
  const { clientX: x, clientY: y } = event;
  pointer = {
    x, y,
    travelX: pointer ? pointer.travelX + x - pointer.x : 0,
    travelY: pointer ? pointer.travelY + y - pointer.y : 0
  };
  needsTargets = true;
  scheduleCloudFrame();
}, { passive: true });
radar.addEventListener('pointerleave', releaseCloud);
radar.addEventListener('pointercancel', releaseCloud);
window.addEventListener('blur', releaseCloud);
window.addEventListener('resize', releaseCloud);
function resetCloud() {
  releaseCloud();
  cancelAnimationFrame(frameId);
  frameId = lastFrame = 0;
  for (const item of cloudTags) {
    item.x = item.y = item.speedX = item.speedY = item.targetX = item.targetY = 0;
    item.lift = item.targetLift = 0;
    for (const property of ['--offset-x', '--offset-y', '--lift', '--tilt']) {
      item.label.style.removeProperty(property);
    }
  }
}
cloudHover.addEventListener('change', resetCloud);

byId('games').addEventListener('pointermove', (event) => {
  if (!hoverEffects.matches || event.pointerType !== 'mouse') return;
  const card = event.target.closest('.game');
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--shine-x', `${event.clientX - rect.left}px`);
  card.style.setProperty('--shine-y', `${event.clientY - rect.top}px`);
});

function prepareAtlas(url) {
  if (!decodedAtlases.has(url)) {
    const image = new Image();
    image.src = url;
    const loaded = image.decode().then(() => true, () => false);
    decodedAtlases.set(url, loaded);
  }
  return decodedAtlases.get(url);
}

function advanceReels(time) {
  if (document.hidden || !motion.matches) return;
  for (const card of cardsOnScreen) {
    if (!card.dataset.nextFrame) {
      card.dataset.nextFrame = time + 4200 + Math.random() * 1800;
      continue;
    }
    if (time < Number(card.dataset.nextFrame)) continue;
    const scenes = [...card.querySelectorAll('.game-scene')];
    const currentIndex = scenes.findIndex((scene) => scene.classList.contains('is-current'));
    const current = scenes[currentIndex];
    const next = scenes[(currentIndex + 1) % scenes.length];
    card.dataset.nextFrame = time + 5500;
    prepareAtlas(next.dataset.atlas).then((loaded) => {
      if (!loaded || !card.isConnected || !cardsOnScreen.has(card) || !motion.matches) return;
      next.style.backgroundImage = `url("${next.dataset.atlas}")`;
      current.classList.replace('is-current', 'is-outgoing');
      next.classList.add('is-current');
      setTimeout(() => current.classList.remove('is-outgoing'), 1700);
    });
  }
}
setInterval(() => advanceReels(performance.now()), 500);

renderLanguage();
syncOrigin();
syncPlayer();
