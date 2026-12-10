const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

let currentTarotFilter = 'todos';
let currentOraculoFilter = 'todos';
let tarotSearchQuery = '';
let isRotated = false;

// === NAVEGACIÓN ===
$$('.nav-btn').forEach(button => {
  button.addEventListener('click', () => {
    $$('.nav-btn').forEach(item => item.classList.remove('active'));
    $$('.tab-content').forEach(tab => tab.classList.remove('active'));
    button.classList.add('active');
    $('#tab-' + button.dataset.tab)?.classList.add('active');
  });
});

// === TAROT ===
function renderTarot() {
  const grid = $('#tarot-grid');
  if (!grid || !Array.isArray(TAROT_DATA)) return;
  const filtered = TAROT_DATA.filter(card => {
    const suitMatch = currentTarotFilter === 'todos' || card.suit === currentTarotFilter;
    const searchMatch = !tarotSearchQuery || card.name.toLowerCase().includes(tarotSearchQuery);
    return suitMatch && searchMatch;
  });
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty">No se encontraron cartas</div>';
    return;
  }
  grid.innerHTML = filtered.map(card => `<article class="mini-card" role="button" tabindex="0" onclick="openTarotModal(${card.id})" onkeydown="if(event.key==='Enter'||event.key===' ')openTarotModal(${card.id})"><div class="mini-card-img">${card.image ? `<img src="${card.image}" alt="${card.name}" loading="lazy" onerror="this.parentElement.textContent='🃏'">` : '🃏'}</div><div class="mini-card-name">${card.name}</div><div class="mini-card-suit">${card.suit === 'mayores' ? 'Arcano Mayor' : card.suit}</div></article>`).join('');
}

function openTarotModal(id) {
  const card = TAROT_DATA.find(item => item.id === id);
  if (!card) return;
  isRotated = false;
  $('#modal-content').innerHTML = `<button class="modal-close" onclick="closeModal()" aria-label="Cerrar">✕</button><div class="modal-img" id="modal-img">${card.image ? `<img src="${card.image}" alt="${card.name}" onerror="this.parentElement.textContent='🃏'">` : '🃏'}</div><div class="modal-body"><div class="modal-title">${card.name}</div><div class="modal-subtitle">${card.suit === 'mayores' ? 'Arcano Mayor' : 'Arcano Menor'} · ${card.number}</div><div class="keywords">${card.keywords.map(keyword => `<span class="keyword">${keyword}</span>`).join('')}</div><div class="info-block"><div class="info-label">Significado al Derecho</div><div class="info-text">${card.upright}</div></div><div class="info-block"><div class="info-label">Significado Invertido</div><div class="info-text">${card.reversed}</div></div><button class="rotate-btn" onclick="toggleRotate()">↻ Rotar carta 180°</button><div class="info-block"><div class="info-label">Simbología Visual</div><div class="info-text">${card.symbolism}</div></div><div class="info-block"><div class="info-label">Correspondencia</div><div class="astro-badge">✦ ${card.astrology} · ${card.element}</div></div></div>`;
  $('#modal')?.classList.add('show');
}

function toggleRotate() {
  isRotated = !isRotated;
  $('#modal-img')?.classList.toggle('card-rotated');
  const label = $('.rotate-btn');
  if (label) label.textContent = isRotated ? '↻ Volver a posición normal' : '↻ Rotar carta 180°';
}

$('#tarot-search')?.addEventListener('input', event => {
  tarotSearchQuery = event.target.value.trim().toLowerCase();
  renderTarot();
});

$$('#tarot-filters .chip').forEach(chip => chip.addEventListener('click', () => {
  $$('#tarot-filters .chip').forEach(item => item.classList.remove('active'));
  chip.classList.add('active');
  currentTarotFilter = chip.dataset.suit;
  renderTarot();
}));

// === ORÁCULO ===
function renderOraculo() {
  const grid = $('#oraculo-grid');
  if (!grid || !Array.isArray(ORACULO_DATA)) return;
  const filtered = ORACULO_DATA.filter(card => currentOraculoFilter === 'todos' || card.chakra === currentOraculoFilter || card.element === currentOraculoFilter);
  grid.innerHTML = filtered.map(card => `<article class="mini-card" role="button" tabindex="0" onclick="openOraculoModal(${card.id})" onkeydown="if(event.key==='Enter'||event.key===' ')openOraculoModal(${card.id})"><div class="mini-card-img">${card.image ? `<img src="${card.image}" alt="${card.name}" loading="lazy" onerror="this.parentElement.textContent='💎'">` : '💎'}</div><div class="mini-card-name">${card.name}</div><div class="mini-card-suit">${card.chakra}</div></article>`).join('');
}

function openOraculoModal(id) {
  const card = ORACULO_DATA.find(item => item.id === id);
  if (!card) return;
  $('#modal-content').innerHTML = `<button class="modal-close" onclick="closeModal()" aria-label="Cerrar">✕</button><div class="modal-img">${card.image ? `<img src="${card.image}" alt="${card.name}" onerror="this.parentElement.textContent='💎'">` : '💎'}</div><div class="modal-body"><div class="modal-title">${card.name}</div><div class="modal-subtitle">Chakra: ${card.chakra} · Elemento: ${card.element}</div><div class="keywords">${card.keywords.map(keyword => `<span class="keyword">${keyword}</span>`).join('')}</div><div class="info-block"><div class="info-label">Mensaje Guía</div><div class="info-text">${card.message}</div></div><div class="info-block"><div class="info-label">Energía Bloqueada</div><div class="shadow-block"><div class="info-text">${card.shadow}</div></div></div><div class="info-block"><div class="info-label">Consejo Práctico</div><div class="info-text">${card.advice}</div></div></div>`;
  $('#modal')?.classList.add('show');
}

$$('#oraculo-filters .chip').forEach(chip => chip.addEventListener('click', () => {
  $$('#oraculo-filters .chip').forEach(item => item.classList.remove('active'));
  chip.classList.add('active');
  currentOraculoFilter = chip.dataset.filter;
  renderOraculo();
}));

function closeModal() { $('#modal')?.classList.remove('show'); }
$('#modal')?.addEventListener('click', event => { if (event.target === $('#modal')) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

// === CARTA DEL DÍA ===
$$('.deck-btn').forEach(button => button.addEventListener('click', () => drawCardOfDay(button.dataset.deck)));

function drawCardOfDay(deck) {
  let card, isTarot = false, reversed = false;
  if (deck === 'tarot') {
    card = TAROT_DATA[Math.floor(Math.random() * TAROT_DATA.length)]; isTarot = true; reversed = Math.random() < 0.5;
  } else if (deck === 'oraculo') {
    card = ORACULO_DATA[Math.floor(Math.random() * ORACULO_DATA.length)];
  } else if (Math.random() < 0.5) {
    card = TAROT_DATA[Math.floor(Math.random() * TAROT_DATA.length)]; isTarot = true; reversed = Math.random() < 0.5;
  } else {
    card = ORACULO_DATA[Math.floor(Math.random() * ORACULO_DATA.length)];
  }
  const result = $('#card-of-day');
  if (!result) return;
  result.classList.add('has-card');
  result.innerHTML = `<div class="result-card" onclick="${isTarot ? `openTarotModal(${card.id})` : `openOraculoModal(${card.id})`}"><div class="result-card-img" style="${reversed ? 'transform:rotate(180deg)' : ''}">${isTarot && card.image ? `<img src="${card.image}" alt="${card.name}">` : (isTarot ? '🃏' : '💎')}</div><div class="result-card-name">${card.name}</div><div class="result-card-info">${isTarot ? 'Tarot' : 'Oráculo'} ${reversed ? '· Invertida' : '· Derecho'}</div></div>`;
  saveToDiary({ date: new Date().toISOString(), cardName: card.name, deck: isTarot ? 'Tarot' : 'Oráculo', reversed, type: isTarot ? 'tarot' : 'oraculo', id: card.id });
}

// === DIARIO ===
function getDiary() { try { return JSON.parse(localStorage.getItem('alma-arcana-diary') || '[]'); } catch { return []; } }
function saveToDiary(entry) { const diary = getDiary(); diary.unshift(entry); localStorage.setItem('alma-arcana-diary', JSON.stringify(diary.slice(0,50))); renderDiary(); }
function renderDiary() {
  const list = $('#diary-list');
  if (!list) return;
  const diary = getDiary();
  if (!diary.length) { list.innerHTML = '<div class="empty">Aún no hay tiradas guardadas</div>'; return; }
  list.innerHTML = diary.map(entry => `<div class="diary-entry" onclick="${entry.type === 'tarot' ? `openTarotModal(${entry.id})` : `openOraculoModal(${entry.id})`}"><div class="diary-date">${new Date(entry.date).toLocaleString('es-AR')}</div><div class="diary-card-name">${entry.cardName} ${entry.reversed ? '↺' : ''}</div></div>`).join('');
}
$('#clear-diary')?.addEventListener('click', () => { if (confirm('¿Borrar todas las tiradas?')) { localStorage.removeItem('alma-arcana-diary'); renderDiary(); } });

// === ACADEMIA ===
const LESSON_PROGRESS_KEY = 'alma-arcana-learning-progress';
function getLearningProgress() { try { return JSON.parse(localStorage.getItem(LESSON_PROGRESS_KEY) || '{}'); } catch { return {}; } }
function completeLesson(name) { const progress = getLearningProgress(); progress[name] = true; localStorage.setItem(LESSON_PROGRESS_KEY, JSON.stringify(progress)); updateLearningProgress(); }
function updateLearningProgress() { const progress = getLearningProgress(); const count = ['fundamentos','observacion','tirada','quiz'].filter(name => progress[name]).length; const percent = count * 25; const bar = $('#learning-progress'); const label = $('#progress-label'); if (bar) bar.style.width = percent + '%'; if (label) label.textContent = (percent === 100 ? 'Ruta completa' : percent >= 75 ? 'Nivel explorador' : percent >= 50 ? 'Nivel practicante' : percent >= 25 ? 'Nivel iniciado' : 'Nivel inicial') + ' · ' + percent + '% completado'; }

function openLesson(name) {
  const workspace = $('#lesson-workspace');
  if (!workspace) return;
  if (name === 'fundamentos') workspace.innerHTML = `<h2>1. Los fundamentos del Tarot</h2><div class="lesson-content"><div class="lesson-step"><span>1</span><div><h3>Arcanos Mayores</h3><p>Son 22 cartas del 0 al 21 que representan aprendizajes y procesos importantes.</p></div></div><div class="lesson-step"><span>2</span><div><h3>Cuatro palos</h3><p>Bastos: acción. Copas: emociones. Espadas: pensamiento. Oros: trabajo y recursos.</p></div></div><div class="lesson-step"><span>3</span><div><h3>Posición e intención</h3><p>Una carta cambia según la pregunta y su posición dentro de la tirada.</p></div></div></div><div class="reflection-box"><strong>Pregunta de reflexión:</strong><p>¿Qué palo asociarías con una decisión difícil que debés tomar ahora?</p></div><button class="lesson-complete" onclick="completeLesson('fundamentos')">✓ Completar fundamentos</button>`;
  if (name === 'observacion') { const card = TAROT_DATA[Math.floor(Math.random() * 22)]; workspace.innerHTML = `<h2>2. Observación consciente</h2><p class="lesson-intro">Primero describí lo que ves, antes de interpretar.</p><div class="observation-card">${card.image ? `<img src="${card.image}" alt="${card.name}">` : '🃏'}<div><h3>${card.name}</h3><p>Mirá la figura principal, postura, dirección, cielo y tierra.</p></div></div><div class="observation-prompts"><label>¿Qué figura llama tu atención?<textarea data-observation="figure"></textarea></label><label>¿Qué emoción transmite?<textarea data-observation="emotion"></textarea></label><button class="lesson-complete" onclick="saveObservation('${card.name}')">Guardar observación</button></div>`; }
  if (name === 'tirada') startThreeCardSpread();
  if (name === 'quiz') startQuiz();
  workspace.scrollIntoView({ behavior:'smooth', block:'start' });
}

function saveObservation(cardName) { const fields = $$('[data-observation]'); const observation = { cardName, figure: fields[0]?.value.trim(), emotion: fields[1]?.value.trim(), date: new Date().toISOString() }; if (!observation.figure || !observation.emotion) { alert('Completá las dos preguntas.'); return; } const saved = JSON.parse(localStorage.getItem('alma-arcana-observations') || '[]'); saved.unshift(observation); localStorage.setItem('alma-arcana-observations', JSON.stringify(saved.slice(0,30))); completeLesson('observacion'); $('#lesson-workspace').innerHTML = `<div class="success-panel"><span>✦</span><h2>Observación guardada</h2><p>Describir antes de interpretar es una habilidad esencial.</p></div>`; }

function startThreeCardSpread() { const cards = []; const pool = [...TAROT_DATA]; for (let i=0;i<3;i++) cards.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]); const positions=['Situación actual','Lo que podés aprender','Tendencia próxima']; $('#lesson-workspace').innerHTML = `<h2>3. Tirada guiada de tres cartas</h2><p class="lesson-intro">Practica con una pregunta abierta, sin afirmar eventos inevitables.</p><div class="spread-grid">${cards.map((card,i)=>`<article class="spread-card">${card.image ? `<img src="${card.image}" alt="${card.name}">` : '🃏'}<b>${positions[i]}</b><strong>${card.name}</strong></article>`).join('')}</div><button class="lesson-complete" onclick="completeLesson('tirada')">Completar práctica</button>`; }

const QUIZZES=[{question:'¿Qué representan principalmente los Arcanos Mayores?',options:['Solo números','Aprendizajes y etapas importantes','Cartas sin significado'],answer:1,explanation:'Los Arcanos Mayores representan temas amplios y aprendizajes profundos.'},{question:'¿Qué palo se relaciona con emociones y vínculos?',options:['Copas','Espadas','Oros'],answer:0,explanation:'Copas se relaciona tradicionalmente con emociones y relaciones.'},{question:'¿Cuál es el primer paso para interpretar una carta?',options:['Memorizar todo','Observar la imagen','Invertirla siempre'],answer:1,explanation:'Observar primero permite interpretar con criterio propio.'}];
let quizIndex=0;
function startQuiz(){quizIndex=0;renderQuiz();}
function renderQuiz(){const quiz=QUIZZES[quizIndex];$('#lesson-workspace').innerHTML=`<h2>4. Desafío de comprensión</h2><div class="quiz-card"><span>Pregunta ${quizIndex+1} de ${QUIZZES.length}</span><h3>${quiz.question}</h3>${quiz.options.map((option,i)=>`<button class="quiz-option" onclick="answerQuiz(${i})">${option}</button>`).join('')}<div id="quiz-feedback"></div></div>`;}
function answerQuiz(choice){const quiz=QUIZZES[quizIndex];const correct=choice===quiz.answer;$$('.quiz-option').forEach((button,i)=>{button.disabled=true;if(i===quiz.answer)button.classList.add('correct');if(i===choice&&!correct)button.classList.add('incorrect');});$('#quiz-feedback').innerHTML=`<p class="${correct?'correct-text':'incorrect-text'}">${correct?'¡Correcto!':'No exactamente.'} ${quiz.explanation}</p><button class="lesson-complete" onclick="${quizIndex<QUIZZES.length-1?'nextQuiz()':'finishQuiz()'}">${quizIndex<QUIZZES.length-1?'Siguiente':'Finalizar'}</button>`;}
function nextQuiz(){quizIndex++;renderQuiz();}
function finishQuiz(){completeLesson('quiz');$('#lesson-workspace').innerHTML=`<div class="success-panel"><span>✦</span><h2>Desafío completado</h2><p>Recorriste los fundamentos, observación, tirada y evaluación.</p></div>`;}

$$('.lesson-btn').forEach(button => button.addEventListener('click',()=>openLesson(button.dataset.lesson)));

renderTarot();
renderOraculo();
renderDiary();
updateLearningProgress();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
