const gamesData = [
  { id: 1, name: "Black Ops 1 Zombies", category: "Shooter", group: "Shooter", url: "https://vel.gg/bo1z", host: "vel.gg", img: "images/1.jpg" },
  { id: 2, name: "Black Ops 2", category: "Shooter", group: "Shooter", url: "https://vibeslops.luckeysystems.com", host: "vibeslops.luckeysystems.com", img: "images/2.jpg" },
  { id: 3, name: "Black Ops 3 Cheese Cube", category: "Shooter", group: "Shooter", url: "https://cheese-cube.pages.dev", host: "cheese-cube.pages.dev", img: "images/3.jpg" },
  { id: 4, name: "Call of Duty: World at War Zombies (Nacht der Untoten)", category: "Shooter", group: "Shooter", url: "https://zombies.bitcoinsapi.com", host: "zombies.bitcoinsapi.com", img: "images/4.jpg" },
  { id: 5, name: "Command & Conquer: Generals Zero Hour", category: "Strategy / RTS", group: "Strategy", url: "https://generals.wasm.ltd", host: "generals.wasm.ltd", img: "images/5.jpg" },
  { id: 6, name: "Command & Conquer: Red Alert 2", category: "Strategy / RTS", group: "Strategy", url: "https://chronodivide.com", host: "chronodivide.com", img: "images/6.jpg" },
  { id: 7, name: "Counter-Strike 1.6", category: "Tactical Shooter", group: "Shooter", url: "https://csjs.live", host: "csjs.live", img: "images/7.jpg" },
  { id: 8, name: "CS Surf", category: "Movement / Skill", group: "Shooter", url: "https://surfd.net", host: "surfd.net", img: "images/8.jpg" },
  { id: 9, name: "Crash Bash Online", category: "Party / Arcade", group: "Sports & Arcade", url: "https://crashbash.app", host: "crashbash.app", img: "images/9.jpg" },
  { id: 10, name: "Diablo", category: "Action RPG", group: "Action / RPG", url: "https://johnmilril.github.io/diablo_web/", host: "johnmilril.github.io", img: "images/10.jpg" },
  { id: 11, name: "GTA 5", category: "Open World", group: "Open World", url: "https://fiveplay.lol", host: "fiveplay.lol", img: "images/11.jpg" },
  { id: 12, name: "GTA Chinatown Wars", category: "Open World", group: "Open World", url: "https://gta-chinatown-wars.pages.dev", host: "gta-chinatown-wars.pages.dev", img: "images/12.jpg" },
  { id: 13, name: "GTA III", category: "Open World", group: "Open World", url: "https://wasmarcade.com/gta3", host: "wasmarcade.com", img: "images/13.jpg" },
  { id: 14, name: "GTA Vice City", category: "Open World", group: "Open World", url: "https://joncodeofficial.github.io/gta-vice-city-wasm/", host: "joncodeofficial.github.io", img: "images/14.jpg" },
  { id: 15, name: "Half-Life", category: "Sci-Fi Shooter", group: "Shooter", url: "https://pixelsuft.github.io/hl/", host: "pixelsuft.github.io", img: "images/15.jpg" },
  { id: 16, name: "Halo: Combat Evolved", category: "Sci-Fi Shooter", group: "Shooter", url: "https://mitchellhynes.com/halo/", host: "mitchellhynes.com", img: "images/16.jpg" },
  { id: 17, name: "Halo CE Mobile", category: "Sci-Fi Shooter", group: "Shooter", url: "https://hcemobile.com", host: "hcemobile.com", img: "images/17.jpg" },
  { id: 18, name: "Hedgewars", category: "Turn-Based Strategy", group: "Strategy", url: "https://webwars.link", host: "webwars.link", img: "images/18.jpg" },
  { id: 19, name: "Kino der Toten", category: "Shooter", group: "Shooter", url: "https://kino-der-toten.pages.dev", host: "kino-der-toten.pages.dev", img: "images/19.jpg" },
  { id: 20, name: "LEGO Island", category: "Adventure", group: "Action / RPG", url: "https://isle.pizza", host: "isle.pizza", img: "images/20.jpg" },
  { id: 21, name: "Minecraft 1.8.8", category: "Sandbox / Survival", group: "Action / RPG", url: "https://wasmarcade.com/minecraft", host: "wasmarcade.com", img: "images/21.jpg" },
  { id: 22, name: "Modern Warfare 2", category: "Shooter", group: "Shooter", url: "https://ovz-game-production.up.railway.app", host: "railway.app", img: "images/22.jpg" },
  { id: 23, name: "Moon (Black Ops Zombies)", category: "Shooter", group: "Shooter", url: "https://moon-zombies.pages.dev", host: "moon-zombies.pages.dev", img: "images/23.jpg" },
  { id: 24, name: "Pepsiman", category: "Action Runner", group: "Action / RPG", url: "https://pepsiman.ol.mr", host: "pepsiman.ol.mr", img: "images/24.jpg" },
  { id: 25, name: "PES 6", category: "Sports / Football", group: "Sports & Arcade", url: "https://pes6.optijuegos.net", host: "pes6.optijuegos.net", img: "images/25.jpg" },
  { id: 26, name: "Quake 1 / QuakeWorld", category: "Arena Shooter", group: "Shooter", url: "https://q1.pieter.com", host: "q1.pieter.com", img: "images/26.jpg" },
  { id: 27, name: "Quake 2", category: "Arena Shooter", group: "Shooter", url: "https://q2.pieter.com", host: "q2.pieter.com", img: "images/27.jpg" },
  { id: 28, name: "Quake 3", category: "Arena Shooter", group: "Shooter", url: "https://q3.pieter.com", host: "q3.pieter.com", img: "images/28.jpg" },
  { id: 29, name: "Return to Castle Wolfenstein", category: "Shooter", group: "Shooter", url: "https://rtcw.pieter.com", host: "rtcw.pieter.com", img: "images/29.jpg" },
  { id: 30, name: "Skate 3", category: "Extreme Sports", group: "Sports & Arcade", url: "https://skate.aaddpp.lol", host: "skate.aaddpp.lol", img: "images/30.jpg" },
  { id: 31, name: "Skate Rust", category: "Extreme Sports", group: "Sports & Arcade", url: "https://global-terror.net", host: "global-terror.net", img: "images/31.jpg" },
  { id: 32, name: "The Binding of Isaac: Repentance+", category: "Roguelike", group: "Action / RPG", url: "https://tboi.online", host: "tboi.online", img: "images/32.jpg" },
  { id: 33, name: "The Simpsons: Hit & Run", category: "Action / Adventure", group: "Action / RPG", url: "https://shar-wasm.cjoseph.workers.dev/?skipmovie", host: "cjoseph.workers.dev", img: "images/33.jpg" },
  { id: 34, name: "Urban Terror", category: "Tactical Shooter", group: "Shooter", url: "https://ut.pieter.com", host: "ut.pieter.com", img: "images/34.jpg" }
];

const gameById = new Map(gamesData.map(game => [game.id, game]));
const featuredGames = [15, 14, 16, 6].map(id => gameById.get(id));
const libraryLeads = [7, 14, 6, 16];
const libraryGames = [
  ...libraryLeads.map(id => gameById.get(id)),
  ...gamesData.filter(game => !libraryLeads.includes(game.id)),
];
const portraitArt = new Set([9, 10, 12, 20, 21, 24, 25, 30, 33, 34]);
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const byId = id => document.getElementById(id);

const feature = byId('featured');
const featureArt = byId('feature-art');
const featureLabel = byId('feature-label');
const featureTitle = byId('feature-title');
const featureCategory = byId('feature-category');
const featurePlay = byId('feature-play');
const featureCopy = byId('feature-copy');
const featureSteps = byId('feature-steps');
const featureStatus = byId('feature-status');
const rotationButton = byId('feature-toggle');
const rotationIcon = byId('feature-toggle-icon');
const search = byId('search');
const filters = byId('filters');
const gridView = byId('grid-view');
const tableView = byId('table-view');
const gamesGrid = byId('games-grid');
const tableContainer = byId('table-container');
const gamesTableBody = byId('games-table-body');
const resultsCount = byId('results-count');
const emptyState = byId('empty-state');
const toast = byId('toast');

let activeGenre = 'all';
let layout = 'grid';
let currentFeature = featuredGames[0];
let rotationEnabled = !motionPreference.matches;
let pointerOverFeature = false;
let featureInView = true;
let rotationTimer;
let artAnimation;
let titleAnimation;
let toastTimer;

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
}

function copyButton(game, className = '') {
  return `<button class="icon-button ${className}" type="button" data-copy-game="${game.id}"
    aria-label="Copy link to ${escapeHtml(game.name)}" title="Copy link">${icon('copy')}</button>`;
}

function gameCard(game, index) {
  const name = escapeHtml(game.name);
  return `
    <article class="game-card">
      <div class="card-media">
        <img src="${game.img}" alt="" loading="${index < 4 ? 'eager' : 'lazy'}" decoding="async">
        <span class="card-genre">${escapeHtml(game.category)}</span>
      </div>
      <div class="card-content">
        <h3 class="card-title">
          <a href="${escapeHtml(game.url)}" target="_blank" rel="noopener noreferrer"
            aria-label="Play ${name} in a new tab">${name}</a>
        </h3>
        <div class="card-bottom">
          <span class="card-host" title="${escapeHtml(game.host)}">${escapeHtml(game.host)}</span>
          ${copyButton(game, 'card-copy')}
          <span class="card-open" aria-hidden="true">${icon('external')}</span>
        </div>
      </div>
    </article>`;
}

function gameRow(game) {
  const name = escapeHtml(game.name);
  const url = escapeHtml(game.url);
  return `
    <tr>
      <th scope="row">
        <span class="table-game">
          <img src="${game.img}" alt="" loading="lazy" decoding="async">
          ${name}
        </span>
      </th>
      <td>${escapeHtml(game.category)}</td>
      <td><a href="${url}" target="_blank" rel="noopener noreferrer">${escapeHtml(game.host)}</a></td>
      <td>
        ${copyButton(game, 'card-copy')}
        <a class="button button--quiet" href="${url}" target="_blank" rel="noopener noreferrer"
          aria-label="Play ${name} in a new tab">Play ${icon('external')}</a>
      </td>
    </tr>`;
}

function renderLibrary() {
  const query = search.value.trim().toLowerCase();
  const matches = libraryGames.filter(game =>
    (activeGenre === 'all' || game.group === activeGenre) &&
    [game.name, game.category, game.group, game.host, game.url]
      .some(value => value.toLowerCase().includes(query))
  );

  const count = matches.length;
  const countLabel = count === gamesData.length
    ? `${count} games`
    : `${count} of ${gamesData.length} games`;
  if (resultsCount.textContent !== countLabel) resultsCount.textContent = countLabel;

  const showGrid = count > 0 && layout === 'grid';
  const showTable = count > 0 && layout === 'table';
  gamesGrid.hidden = !showGrid;
  tableContainer.hidden = !showTable;
  emptyState.hidden = count !== 0;

  gamesGrid.innerHTML = showGrid ? matches.map(gameCard).join('') : '';
  gamesTableBody.innerHTML = showTable ? matches.map(gameRow).join('') : '';
}

function setGenre(genre) {
  activeGenre = genre;
  for (const button of filters.querySelectorAll('[data-genre]')) {
    button.setAttribute('aria-pressed', button.dataset.genre === genre);
  }
  renderLibrary();
}

function setLayout(nextLayout) {
  if (layout === nextLayout) return;
  layout = nextLayout;
  gridView.setAttribute('aria-pressed', layout === 'grid');
  tableView.setAttribute('aria-pressed', layout === 'table');
  renderLibrary();
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    toast.textContent = '';
  }, 2600);
}

function copyWithSelection(url) {
  const originalFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = url;
  field.readOnly = true;
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    originalFocus?.focus({ preventScroll: true });
  }
}

async function copyGame(game) {
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(game.url);
  } catch {
    try {
      if (!copyWithSelection(game.url)) throw new Error('Copy failed');
    } catch {
      showToast('Could not copy the game link.');
      return;
    }
  }
  showToast('Game link copied');
}

function updateRotation() {
  clearTimeout(rotationTimer);
  const action = rotationEnabled ? 'Pause' : 'Resume';
  rotationButton.setAttribute('aria-label', `${action} featured games`);
  rotationButton.title = `${action} rotation`;
  rotationIcon.setAttribute('href', rotationEnabled ? '#icon-pause' : '#icon-play');

  if (rotationEnabled && !pointerOverFeature && featureInView && !document.hidden) {
    rotationTimer = setTimeout(() => stepFeature(1), 8500);
  }
}

function showFeature(game, { surprise = false, announce = false } = {}) {
  currentFeature = game;
  featureArt.src = game.img;
  featureArt.classList.toggle('is-portrait', portraitArt.has(game.id));
  featureLabel.textContent = surprise ? 'Random pick' : 'Featured game';
  featureTitle.textContent = game.name;
  featureTitle.classList.toggle('is-long', game.name.length > 19);
  featureCategory.textContent = game.category;
  featurePlay.href = game.url;
  featurePlay.setAttribute('aria-label', `Play ${game.name} in a new tab`);
  featureCopy.dataset.copyGame = game.id;
  featureCopy.setAttribute('aria-label', `Copy link to ${game.name}`);
  if (announce) featureStatus.textContent = `Featured game: ${game.name}`;

  for (const step of featureSteps.children) {
    if (Number(step.dataset.featureGame) === game.id && !surprise) {
      step.setAttribute('aria-current', 'true');
    } else {
      step.removeAttribute('aria-current');
    }
  }

  artAnimation?.cancel();
  titleAnimation?.cancel();
  if (!motionPreference.matches && featureInView) {
    const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
    artAnimation = featureArt.animate(
      [{ opacity: 0.52, transform: 'scale(1.035)' }, { opacity: 1, transform: 'none' }],
      { duration: 630, easing }
    );
    titleAnimation = featureTitle.animate(
      [{ opacity: 0.55, transform: 'translateY(9px)' }, { opacity: 1, transform: 'none' }],
      { duration: 410, easing }
    );
  }

  updateRotation();
}

function stepFeature(direction, announce = false) {
  const currentIndex = featuredGames.indexOf(currentFeature);
  const nextIndex = currentIndex === -1
    ? (direction > 0 ? 0 : featuredGames.length - 1)
    : (currentIndex + direction + featuredGames.length) % featuredGames.length;
  showFeature(featuredGames[nextIndex], { announce });
}

for (const game of featuredGames) {
  const step = document.createElement('button');
  step.className = 'feature-step';
  step.type = 'button';
  step.dataset.featureGame = game.id;
  step.setAttribute('aria-label', `Show ${game.name}`);
  if (game === currentFeature) step.setAttribute('aria-current', 'true');
  step.addEventListener('click', () => showFeature(game, { announce: true }));
  featureSteps.append(step);

  if (game !== currentFeature) {
    const preload = new Image();
    preload.src = game.img;
  }
}

byId('surprise').addEventListener('click', () => {
  const otherGames = gamesData.filter(game => game !== currentFeature);
  const game = otherGames[Math.floor(Math.random() * otherGames.length)];
  rotationEnabled = false;
  showFeature(game, { surprise: true });
  featureTitle.focus({ preventScroll: true });
  feature.scrollIntoView({ block: 'nearest' });
});

byId('feature-previous').addEventListener('click', () => stepFeature(-1, true));
byId('feature-next').addEventListener('click', () => stepFeature(1, true));
rotationButton.addEventListener('click', () => {
  rotationEnabled = !rotationEnabled;
  updateRotation();
});

feature.addEventListener('pointerenter', event => {
  if (event.pointerType === 'touch') return;
  pointerOverFeature = true;
  updateRotation();
});

feature.addEventListener('pointerleave', () => {
  pointerOverFeature = false;
  updateRotation();
});

feature.addEventListener('focusin', event => {
  if (feature.contains(event.relatedTarget) || !event.target.matches(':focus-visible')) return;
  rotationEnabled = false;
  updateRotation();
});

document.addEventListener('visibilitychange', updateRotation);
motionPreference.addEventListener('change', () => {
  if (!motionPreference.matches) return;
  rotationEnabled = false;
  artAnimation?.cancel();
  titleAnimation?.cancel();
  updateRotation();
});

if ('IntersectionObserver' in window) {
  const featureObserver = new IntersectionObserver(([entry]) => {
    featureInView = entry.isIntersecting;
    updateRotation();
  });
  featureObserver.observe(feature);
}

filters.addEventListener('click', event => {
  const button = event.target.closest('[data-genre]');
  if (button) setGenre(button.dataset.genre);
});

search.addEventListener('input', renderLibrary);
gridView.addEventListener('click', () => setLayout('grid'));
tableView.addEventListener('click', () => setLayout('table'));
byId('clear-filters').addEventListener('click', () => {
  search.value = '';
  setGenre('all');
  search.focus();
});

document.addEventListener('click', event => {
  const button = event.target.closest('[data-copy-game]');
  const game = button && gameById.get(Number(button.dataset.copyGame));
  if (game) copyGame(game);
});

document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey ||
      event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
  event.preventDefault();
  search.focus();
});

for (const id of ['surprise', 'feature-copy', 'feature-controls', 'results-count', 'library-controls']) {
  byId(id).hidden = false;
}

renderLibrary();
updateRotation();

if (!motionPreference.matches) {
  const opening = document.querySelectorAll('.masthead h1, .masthead p, .feature-content, .library-heading, .game-card:nth-child(-n+8)');
  opening.forEach((element, index) => {
    element.animate(
      [{ transform: 'translateY(9px)' }, { transform: 'none' }],
      { duration: 520, delay: Math.min(index, 7) * 45, easing: 'ease-out', fill: 'backwards' }
    );
  });
}
