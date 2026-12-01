import { createPet } from './pet.js';

const clothes = [
  { id: 'socks', name: 'Лавандовые чулки', detail: 'Мягкие, с полосками и сердечками', slot: 'feet', price: 20, hue: '#9063d0', bg: '#f0e5fd',
    art: '<path d="M10 6h9v17c0 3-2 5-5 5h-3c-3 0-5-2-5-4s2-4 4-4V6Zm13 6h9v17c0 3-2 5-5 5h-3c-3 0-5-2-5-4s2-4 4-4V12Z" fill="currentColor"/><path d="M10 10h9m-9 4h9m4 2h9m-9 4h9" stroke="#f8ecff" stroke-width="1.7"/>' },
  { id: 'bow', name: 'Розовый бантик', detail: 'Завязывается на шее', slot: 'neck', price: 45, hue: '#db5e9d', bg: '#ffe6f4',
    art: '<path d="m18 16-9-5c-2-1-4 0-4 3v12c0 2 2 3 4 2l9-5 13 5c2 1 4 0 4-3V14c0-3-2-4-4-3l-13 5Z" fill="currentColor"/><path d="m10 17 7 3-7 3m20-6-7 3 7 3" fill="none" stroke="#ffc2de" stroke-width="1.7" stroke-linecap="round"/><rect x="16" y="15" width="8" height="10" rx="3" fill="#f589bc"/>' },
  { id: 'hoodie', name: 'Мятный худи', detail: 'Уютный худи с карманом', slot: 'body', price: 90, hue: '#50aa91', bg: '#dff7ee',
    art: '<path d="M13 11c0-4 3-7 7-7s7 3 7 7l7 5 2 12-6 2-2-7v10H12V23l-2 7-6-2 2-12 7-5Z" fill="currentColor"/><path d="M14 11c2 4 10 4 12 0m-8 5-1 6m5-6 1 6" fill="none" stroke="#ddfff3" stroke-width="1.6" stroke-linecap="round"/><path d="M17 25h6l2 5H15Z" fill="#85d2bf"/>' },
  { id: 'star', name: 'Заколка «Звёздочка»', detail: 'Золотистая звезда на ушке', slot: 'head', price: 140, hue: '#e5a331', bg: '#fff2d6',
    art: '<path d="M20 5c.6 0 1 .4 1.3 1l4 8.3 9.2 1.3c1.2.2 1.6 1.6.7 2.5L28.6 25l1.5 9c.2 1.2-1 2-2 1.5L20 31l-8.1 4.5c-1 .6-2.2-.3-2-1.5l1.5-9-6.6-6.9c-.9-.9-.5-2.3.7-2.5l9.2-1.3 4-8.3c.3-.6.7-1 1.3-1Z" fill="currentColor"/><path d="m18 14 2-4 2 4m-7 4-5 .7" fill="none" stroke="#ffedb9" stroke-width="1.8" stroke-linecap="round"/>' },
  { id: 'glasses', name: 'Круглые очки', detail: 'Лёгкая золотистая оправа', slot: 'face', price: 220, hue: '#ad5dba', bg: '#f7e5f8',
    art: '<path d="M16 19c2-3 6-3 8 0M3 16l2 2m32-2-2 2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="10.5" cy="21" r="6.3" fill="#eac5fa" stroke="currentColor" stroke-width="2.2"/><circle cx="29.5" cy="21" r="6.3" fill="#eac5fa" stroke="currentColor" stroke-width="2.2"/><path d="m8 20 3-3m16 3 3-3" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>' },
  { id: 'scarf', name: 'Малиновый шарф', detail: 'Светлая кайма и вышитое сердце', slot: 'neck', price: 115, hue: '#a53b74', bg: '#fbe3ef', glyph: '♡' },
  { id: 'flower', name: 'Заколка «Цветок»', detail: 'Пять лепестков и золотая серединка', slot: 'head', price: 180, hue: '#b04c7d', bg: '#ffe6ed', glyph: '✿' },
];

const upgrades = [
  { id: 'paw', name: 'Мягкая лапка', detail: '+1 монета за тап', price: 15, effect: 1, type: 'tap', hue: '#c24489', bg: '#ffe6f4', glyph: '♥' },
  { id: 'bell', name: 'Колокольчик', detail: '+1 монета в секунду', price: 35, effect: 1, type: 'passive', hue: '#a76b17', bg: '#fff0d4', glyph: '♩' },
  { id: 'bounce', name: 'Прыгучие лапки', detail: '+4 монеты за тап', price: 85, effect: 4, type: 'tap', hue: '#8551ba', bg: '#efe3ff', glyph: 'ϟ' },
  { id: 'cushion', name: 'Мятная подушка', detail: '+5 монет в секунду', price: 160, effect: 5, type: 'passive', hue: '#287f68', bg: '#dff7ee', glyph: '✦' },
  { id: 'glove', name: 'Плюшевая перчатка', detail: '+10 монет за тап', price: 340, effect: 10, type: 'tap', hue: '#ac356b', bg: '#ffe5ee', glyph: '♡' },
  { id: 'toys', name: 'Коробка с игрушками', detail: '+12 монет в секунду', price: 580, effect: 12, type: 'passive', hue: '#8f5720', bg: '#ffeadb', glyph: '✧' },
];

const characters = {
  boykisser: { name: 'Бойкиссер', tapLabel: 'Тапнуть по Бойкиссеру', credit: 'Твой питомец', fallback: '🐱' },
  mimi: { name: 'Мими', tapLabel: 'Тапнуть по Мими', credit: 'Персонаж Typh', fallback: '🐶' },
};
const nodes = Object.fromEntries([...document.querySelectorAll('[id]')].map((node) => [node.id, node]));
const defaults = { coins: 0, taps: 0, owned: [], equipped: {}, mimiEquipped: {}, upgrades: {}, sound: false, character: 'boykisser' };
const saveKey = 'kiss-club-v1';
const number = new Intl.NumberFormat('ru-RU');
const tabs = [...document.querySelectorAll('[data-tab]')];
const characterButtons = [...document.querySelectorAll('.pet-switcher button')];
const count = (value) => Number.isSafeInteger(value) && value >= 0 ? value : 0;
const cap = (value) => Math.min(value, Number.MAX_SAFE_INTEGER);
let selected = 'clothes';
let saveAvailable = true;
let toastTimer;
let audio;
let pet;

function readSave() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(saveKey));
  } catch {
    return { ...defaults };
  }
  if (!saved || typeof saved !== 'object') return { ...defaults };
  const savedOwned = Array.isArray(saved.owned) ? saved.owned : [];
  const owned = clothes.filter((item) => savedOwned.includes(item.id)).map((item) => item.id);
  const readOutfit = (outfit) => Object.fromEntries(clothes.filter((item) => (
    owned.includes(item.id) && outfit?.[item.slot] === item.id
  )).map((item) => [item.slot, item.id]));
  const levels = Object.fromEntries(upgrades.map((item) => [item.id, Math.min(60, count(saved.upgrades?.[item.id]))]));
  return {
    coins: count(saved.coins), taps: count(saved.taps), owned, equipped: readOutfit(saved.equipped),
    mimiEquipped: readOutfit(saved.mimiEquipped), upgrades: levels, sound: saved.sound === true,
    character: saved.character === 'mimi' ? 'mimi' : 'boykisser',
  };
}
const state = readSave();

function outfit() {
  return state.character === 'mimi' ? state.mimiEquipped : state.equipped;
}

function renderCharacter() {
  const character = characters[state.character];
  nodes['game-scene'].dataset.character = state.character;
  nodes['pet-name'].textContent = character.name;
  nodes['pet-credit'].textContent = character.credit;
  nodes['pet-fallback'].textContent = character.fallback;
  nodes.pet.setAttribute('aria-label', character.tapLabel);
  for (const button of characterButtons) button.setAttribute('aria-pressed', button.dataset.character === state.character);
  pet?.select(state.character);
  pet?.dress(Object.values(outfit()));
}

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch {
    if (saveAvailable) nodes['save-status'].innerHTML = '<span class="save-dot failed"></span> Сохранение недоступно';
    saveAvailable = false;
  }
}

function income(type) {
  return upgrades.filter((item) => item.type === type).reduce(
    (total, item) => total + (state.upgrades[item.id] || 0) * item.effect, type === 'tap' ? 1 : 0
  );
}

function levelInfo() {
  const completed = Math.floor((Math.sqrt(100 + 60 * state.taps) - 10) / 30);
  const previous = completed * (15 * completed + 10);
  return { level: completed + 1, xp: state.taps - previous, goal: 25 + completed * 30 };
}

function cost(item) {
  return cap(Math.ceil(item.price * 1.65 ** (state.upgrades[item.id] || 0)));
}

function renderStats() {
  const { level, xp, goal } = levelInfo();
  nodes.balance.textContent = number.format(state.coins);
  nodes['expanded-balance'].textContent = nodes.balance.textContent;
  nodes.taps.textContent = number.format(state.taps);
  nodes.level.textContent = level;
  nodes.xp.textContent = number.format(xp) + ' / ' + number.format(goal) + ' XP';
  nodes.progress.setAttribute('aria-valuenow', xp);
  nodes.progress.setAttribute('aria-valuemax', goal);
  nodes.fill.style.width = (xp / goal * 100) + '%';
  nodes.power.textContent = '+' + number.format(income('tap'));
  nodes.passive.textContent = '+' + number.format(income('passive'));
  updatePrices();
}

function priceMarkup(value) {
  return '<span class="price-coin" aria-hidden="true">♥</span>' + number.format(value);
}

function renderShop() {
  const items = selected === 'clothes' ? clothes : upgrades;
  const equipped = outfit();
  nodes.items.innerHTML = items.map((item) => {
    const worn = item.slot && equipped[item.slot] === item.id;
    const owned = item.slot && state.owned.includes(item.id);
    const rank = item.slot ? 0 : (state.upgrades[item.id] || 0);
    const label = worn ? 'Снять' : owned ? 'Надеть' : rank >= 60 ? 'Макс.' : priceMarkup(item.slot ? item.price : cost(item));
    const picture = item.art ? '<svg viewBox="0 0 40 40">' + item.art + '</svg>' : '<span class="glyph">' + item.glyph + '</span>';
    return '<article class="item' + (worn ? ' worn' : '') + '">' +
      '<div class="item-art" aria-hidden="true" style="--art-bg:' + item.bg + ';--art-color:' + item.hue + '">' + picture + '</div>' +
      '<div><h3>' + item.name + '</h3><p>' + (worn ? 'Надето' : rank ? item.detail + ' · ур. ' + rank : item.detail) + '</p></div>' +
      '<button type="button" data-item="' + item.id + '"' + (worn ? ' class="equipped"' : '') + '>' + label + '</button></article>';
  }).join('');
  updatePrices();
}

function updatePrices() {
  const equipped = outfit();
  for (const button of nodes.items.querySelectorAll('[data-item]')) {
    const id = button.dataset.item;
    const item = (selected === 'clothes' ? clothes : upgrades).find((entry) => entry.id === id);
    const price = item.slot ? item.price : cost(item);
    const owned = state.owned.includes(id);
    const worn = item.slot && equipped[item.slot] === id;
    const capped = !item.slot && state.upgrades[id] >= 60;
    button.disabled = capped || (!owned && state.coins < price);
    button.setAttribute('aria-label', (worn ? 'Снять ' : owned ? 'Надеть ' : capped ? 'Максимальный уровень ' : 'Купить за ' + number.format(price) + ' монет — ') + item.name);
  }
}

function report(message) {
  nodes.toast.textContent = message;
  nodes.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => nodes.toast.classList.remove('show'), 2200);
}

function playSound(frequency = 540) {
  if (!state.sound) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') void audio.resume().catch(() => {});
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    const time = audio.currentTime;
    oscillator.frequency.setValueAtTime(frequency, time);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.24, time + .09);
    volume.gain.setValueAtTime(.052, time);
    volume.gain.exponentialRampToValueAtTime(.001, time + .13);
    oscillator.connect(volume).connect(audio.destination);
    oscillator.start(time);
    oscillator.stop(time + .14);
  } catch {
    // Sound is optional on devices without Web Audio.
  }
}

function renderSound() {
  const icon = state.sound
    ? '<path d="M15.5 9a4 4 0 0 1 0 6m2.8-8.5a7 7 0 0 1 0 11"/>'
    : '<path d="m16 10 5 5m0-5-5 5"/>';
  nodes.sound.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3 10v4h4l5 4V6l-5 4H3Z"/>' + icon + '</svg>';
  nodes.sound.setAttribute('aria-pressed', state.sound);
  nodes.sound.setAttribute('aria-label', state.sound ? 'Выключить звук' : 'Включить звук');
}

function tap(event) {
  const reward = income('tap');
  const currentLevel = levelInfo().level;
  state.taps = cap(state.taps + 1);
  state.coins = cap(state.coins + reward);
  const nextLevel = levelInfo().level;
  if (nextLevel > currentLevel) {
    const bonus = nextLevel * 5;
    state.coins = cap(state.coins + bonus);
    report('Уровень ' + nextLevel + '! Бонус +' + number.format(bonus) + ' ♥');
  }
  pet?.tap(nextLevel > currentLevel);
  playSound(nextLevel > currentLevel ? 740 : 530 + Math.random() * 100);
  const effect = document.createElement('span');
  const bounds = nodes.effects.getBoundingClientRect();
  effect.className = 'float';
  effect.textContent = '+' + number.format(reward) + ' ♥';
  effect.style.left = (event.detail ? Math.min(bounds.width - 30, Math.max(30, event.clientX - bounds.left)) : bounds.width / 2) + 'px';
  effect.style.top = (event.detail ? Math.max(70, event.clientY - bounds.top) : bounds.height * .48) + 'px';
  nodes.effects.append(effect);
  effect.addEventListener('animationend', () => effect.remove(), { once: true });
  renderStats();
  save();
}

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    selected = tab.dataset.tab;
    for (const button of tabs) button.setAttribute('aria-pressed', button === tab);
    renderShop();
  });
}

for (const button of characterButtons) {
  button.addEventListener('click', () => {
    if (state.character === button.dataset.character) return;
    state.character = button.dataset.character;
    renderCharacter();
    renderShop();
    save();
  });
}

for (const button of document.querySelectorAll('[data-reaction]')) {
  button.addEventListener('click', () => {
    const wave = button.dataset.reaction === 'wave';
    if (pet) pet.react(button.dataset.reaction);
    else report(wave ? 'Питомец машет лапкой!' : 'Питомец улыбается!');
    playSound(wave ? 620 : 570);
  });
}

nodes.items.addEventListener('click', (event) => {
  const button = event.target.closest('[data-item]');
  if (!button) return;
  const id = button.dataset.item;
  const item = (selected === 'clothes' ? clothes : upgrades).find((entry) => entry.id === id);

  if (item.slot) {
    const equipped = outfit();
    if (!state.owned.includes(id)) {
      if (state.coins < item.price) return;
      state.coins -= item.price;
      state.owned.push(id);
      equipped[item.slot] = id;
      report('Покупка в гардеробе · ' + item.name);
    } else if (equipped[item.slot] === id) {
      delete equipped[item.slot];
      report('Снято · ' + item.name);
    } else {
      equipped[item.slot] = id;
      report('Надето · ' + item.name);
    }
    pet?.dress(Object.values(equipped));
  } else {
    const price = cost(item);
    const rank = state.upgrades[id] || 0;
    if (state.coins < price || rank >= 60) return;
    state.coins -= price;
    state.upgrades[id] = rank + 1;
    report('Куплено · ' + item.detail);
  }
  playSound(690);
  save();
  renderShop();
  renderStats();
  if (event.detail === 0) nodes.items.querySelector('[data-item="' + id + '"]').focus();
});

nodes.sound.addEventListener('click', () => {
  state.sound = !state.sound;
  renderSound();
  playSound();
  save();
});

try {
  pet = createPet(nodes.model);
} catch {
  nodes.pet.classList.add('no-3d');
  nodes.pet.style.cursor = 'pointer';
}

let gesture;
let dragged = false;
nodes.pet.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  dragged = false;
  gesture = { id: event.pointerId, start: event.clientX, last: event.clientX };
  nodes.pet.setPointerCapture(event.pointerId);
});
nodes.pet.addEventListener('pointermove', (event) => {
  if (!gesture || event.pointerId !== gesture.id || !pet) return;
  if (Math.abs(event.clientX - gesture.start) > 8) dragged = true;
  if (dragged) pet.rotate(event.clientX - gesture.last);
  gesture.last = event.clientX;
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  nodes.pet.addEventListener(type, (event) => {
    if (gesture?.id === event.pointerId) gesture = undefined;
  });
}
nodes.pet.addEventListener('click', (event) => {
  if (event.detail && dragged) return;
  tap(event);
});

let lastTick = Date.now();
window.setInterval(() => {
  const now = Date.now();
  const elapsed = Math.floor((now - lastTick) / 1000);
  if (elapsed < 1) return;
  lastTick += elapsed * 1000;
  const amount = income('passive');
  if (!amount) return;
  state.coins = cap(state.coins + elapsed * amount);
  renderStats();
  save();
}, 300);

renderCharacter();
renderShop();
renderSound();
renderStats();
save();

const surroundingPanels = document.querySelectorAll('.topbar, .pet-switcher, .levels, .stats, .shop, footer');

function expandScene(expanded) {
  nodes['game-scene'].classList.toggle('expanded', expanded);
  document.body.classList.toggle('scene-expanded', expanded);
  for (const panel of surroundingPanels) panel.inert = expanded;
  nodes.expand.setAttribute('aria-pressed', expanded);
  nodes.expand.setAttribute('aria-label', expanded ? 'Свернуть сцену' : 'Развернуть сцену');
}

nodes.expand.addEventListener('click', () => expandScene(nodes.expand.getAttribute('aria-pressed') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nodes.expand.getAttribute('aria-pressed') === 'true') expandScene(false);
});
