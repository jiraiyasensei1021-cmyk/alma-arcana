// ALMA ARCANA - app.js
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

let currentTarotFilter = 'todos';
let currentOraculoFilter = 'todos';
let tarotSearchQuery = '';
let isRotated = false;

// Navegación entre pestañas
$$('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.nav-btn').forEach(b => b.classList.remove('active'));
    $$('.tab-content').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    const tab = $('#tab-' + btn.dataset.tab);
    tab.classList.add('active');
    tab.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// === TAROT ===
function tarotImage(card) {
  return card.image
    ? `<img src="${card.image}" alt="Carta de tarot Rider-Waite: ${card.name}" loading="lazy" decoding="async" onerror="this.style.display='none';this.parentElement.classList.add('image-fallback')">`
    : '';
}

function renderTarot() {
  const grid = $('#tarot-grid');
  const filtered = TAROT_DATA.filter(c => {
    const matchSuit = currentTarotFilter === 'todos' || c.suit === currentTarotFilter;
    const matchSearch = !tarotSearchQuery || c.name.toLowerCase().includes(tarotSearchQuery.toLowerCase());
    return matchSuit && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty">No se encontraron cartas</div>';
    return;
  }

  grid.innerHTML = filtered.map(c => `
    <article class="mini-card" role="button" tabindex="0" onclick="openTarotModal(${c.id})" onkeydown="if(event.key==='Enter'||event.key===' ')openTarotModal(${c.id})" aria-label="Ver ${c.name}">
      <div class="mini-card-img">${tarotImage(c)}</div>
      <div class="mini-card-name">${c.name}</div>
      <div class="mini-card-suit">${c.suit === 'mayores' ? 'Arcano Mayor' : c.suit.charAt(0).toUpperCase() + c.suit.slice(1)}</div>
    </article>
  `).join('');
}

function openTarotModal(id) {
  const c = TAROT_DATA.find(card => card.id === id);
  if (!c) return;
  isRotated = false;
  $('#modal-content').innerHTML = `
    <button class="modal-close" onclick="closeModal()" aria-label="Cerrar detalle">✕</button>
    <div class="modal-img" id="modal-img">${tarotImage(c)}</div>
    <div class="modal-body">
      <div class="modal-title">${c.name}</div>
      <div class="modal-subtitle">${c.suit === 'mayores' ? 'Arcano Mayor' : 'Arcano Menor'} · ${c.number}</div>
      <div class="keywords">${c.keywords.map(k => `<span class="keyword">${k}</span>`).join('')}</div>
      <div class="info-block"><div class="info-label">Significado al Derecho</div><div class="info-text">${c.upright}</div></div>
      <div class="info-block"><div class="info-label">Significado Invertido</div><div class="info-text">${c.reversed}</div></div>
      <button class="rotate-btn" onclick="toggleRotate()">↻ Rotar carta 180°</button>
      <div class="info-block" style="margin-top:14px"><div class="info-label">Simbología Visual</div><div class="info-text">${c.symbolism}</div></div>
      <div class="info-block"><div class="info-label">Correspondencia</div><div class="astro-badge">✦ ${c.astrology} · ${c.element}</div></div>
    </div>
  `;
  $('#modal').classList.add('show');
}

function toggleRotate() {
  isRotated = !isRotated;
  const img = $('#modal-img');
  if (img) img.classList.toggle('card-rotated');
  const label = $('.rotate-btn');
  if (label) label.textContent = isRotated ? '↻ Volver a posición normal' : '↻ Rotar carta 180°';
}

$('#tarot-search').addEventListener('input', (e) => { tarotSearchQuery = e.target.value.trim(); renderTarot(); });
$$('#tarot-filters .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    $$('#tarot-filters .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    currentTarotFilter = chip.dataset.suit;
    renderTarot();
  });
});

// === ORÁCULO ===
function renderOraculo() {
  const grid = $('#oraculo-grid');
  const filtered = ORACULO_DATA.filter(c => {
    if (currentOraculoFilter === 'todos') return true;
    return c.chakra === currentOraculoFilter || c.element === currentOraculoFilter;
  });
  if (!filtered.length) { grid.innerHTML = '<div class="empty">No se encontraron piedras</div>'; return; }
  grid.innerHTML = filtered.map(c => `
    <article class="mini-card" role="button" tabindex="0" onclick="openOraculoModal(${c.id})" onkeydown="if(event.key==='Enter'||event.key===' ')openOraculoModal(${c.id})">
      ${c.image ? `<div class="mini-card-img"><img src="${c.image}" alt="${c.name}" loading="lazy" decoding="async" onerror="this.style.display='none';this.parentElement.classList.add('stone-fallback')"></div>` : '<div class="mini-card-img stone-fallback">💎</div>'}
      <div class="mini-card-name">${c.name}</div>
      <div class="mini-card-suit">${c.chakra}</div>
    </article>
  `).join('');
}

function openOraculoModal(id) {
  const c = ORACULO_DATA.find(card => card.id === id);
  if (!c) return;
  $('#modal-content').innerHTML = `
    <button class="modal-close" onclick="closeModal()" aria-label="Cerrar detalle">✕</button>
    <div class="modal-img">${c.image ? `<img src="${c.image}" alt="${c.name}" onerror="this.style.display='none';this.parentElement.classList.add('stone-fallback')">` : '💎'}</div>
    <div class="modal-body">
      <div class="modal-title">${c.name}</div>
      <div class="modal-subtitle">Chakra: ${c.chakra} · Elemento: ${c.element}</div>
      <div class="keywords">${c.keywords.map(k => `<span class="keyword">${k}</span>`).join('')}</div>
      <div class="info-block"><div class="info-label">Mensaje Guía</div><div class="info-text">${c.message}</div></div>
      <div class="info-block"><div class="info-label">Energía Bloqueada</div><div class="shadow-block"><div class="info-text">${c.shadow}</div></div></div>
      <div class="info-block"><div class="info-label">Consejo Práctico</div><div class="info-text">${c.advice}</div></div>
    </div>
  `;
  $('#modal').classList.add('show');
}

$$('#oraculo-filters .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    $$('#oraculo-filters .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    currentOraculoFilter = chip.dataset.filter;
    renderOraculo();
  });
});

// === MODAL ===
function closeModal() { $('#modal').classList.remove('show'); }
$('#modal').addEventListener('click', (e) => { if (e.target === $('#modal')) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// === PRÁCTICA ===
$$('.deck-btn').forEach(btn => btn.addEventListener('click', () => drawCardOfDay(btn.dataset.deck)));

function drawCardOfDay(deck) {
  let card, isTarot, isReversed = false;
  if (deck === 'tarot') {
    card = TAROT_DATA[Math.floor(Math.random() * TAROT_DATA.length)]; isTarot = true; isReversed = Math.random() < 0.5;
  } else if (deck === 'oraculo') {
    card = ORACULO_DATA[Math.floor(Math.random() * ORACULO_DATA.length)]; isTarot = false;
  } else if (Math.random() < 0.5) {
    card = TAROT_DATA[Math.floor(Math.random() * TAROT_DATA.length)]; isTarot = true; isReversed = Math.random() < 0.5;
  } else {
    card = ORACULO_DATA[Math.floor(Math.random() * ORACULO_DATA.length)]; isTarot = false;
  }

  const result = $('#card-of-day');
  result.classList.add('has-card');
  result.innerHTML = `
    <div class="result-card" onclick="${isTarot ? 'openTarotModal(' + card.id + ')' : 'openOraculoModal(' + card.id + ')'}">
      <div class="result-card-img" style="${isReversed ? 'transform:rotate(180deg)' : ''}">${isTarot ? tarotImage(card) : '💎'}</div>
      <div class="result-card-name">${card.name}</div>
      <div class="result-card-info">${isTarot ? 'Tarot' : 'Oráculo'} ${isReversed ? '· Invertida' : '· Derecho'}</div>
      <div class="result-card-info">${new Date().toLocaleDateString('es-AR', {weekday:'long',day:'numeric',month:'long'})}</div>
    </div>
  `;

  saveToDiary({ date: new Date().toISOString(), cardName: card.name, deck: isTarot ? 'Tarot' : 'Oráculo', reversed: isReversed, type: isTarot ? 'tarot' : 'oraculo', id: card.id });
}

// === DIARIO ===
function getDiary() { try { return JSON.parse(localStorage.getItem('alma-arcana-diary') || '[]'); } catch { return []; } }
function saveToDiary(entry) {
  const diary = getDiary(); diary.unshift(entry);
  if (diary.length > 50) diary.pop();
  localStorage.setItem('alma-arcana-diary', JSON.stringify(diary));
  renderDiary();
}
function renderDiary() {
  const diary = getDiary();
  const list = $('#diary-list');
  if (!diary.length) { list.innerHTML = '<div class="empty">Aún no hay tiradas guardadas</div>'; return; }
  list.innerHTML = diary.map(e => `
    <div class="diary-entry" role="button" tabindex="0" onclick="${e.type === 'tarot' ? 'openTarotModal(' + e.id + ')' : 'openOraculoModal(' + e.id + ')'}" onkeydown="if(event.key==='Enter'||event.key===' ')${e.type === 'tarot' ? 'openTarotModal(' + e.id + ')' : 'openOraculoModal(' + e.id + ')'}">
      <div class="diary-date">${new Date(e.date).toLocaleString('es-AR', {day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</div>
      <div class="diary-card-name">${e.cardName} ${e.reversed ? '↺' : ''}</div>
      <div class="diary-note">${e.deck} ${e.reversed ? '· Invertida' : '· Derecho'}</div>
    </div>
  `).join('');
}

$('#clear-diary').addEventListener('click', () => {
  if (confirm('¿Borrar todas las tiradas del diario?')) { localStorage.removeItem('alma-arcana-diary'); renderDiary(); }
});

renderTarot();
renderOraculo();
renderDiary();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
