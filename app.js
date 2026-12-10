// === ACADEMIA ===
const LESSON_PROGRESS_KEY = 'alma-arcana-learning-progress';

function getLearningProgress() {
  try { return JSON.parse(localStorage.getItem(LESSON_PROGRESS_KEY) || '{}'); }
  catch { return {}; }
}

function completeLesson(name) {
  const progress = getLearningProgress();
  progress[name] = true;
  localStorage.setItem(LESSON_PROGRESS_KEY, JSON.stringify(progress));
  updateLearningProgress();
}

function updateLearningProgress() {
  const progress = getLearningProgress();
  const count = ['fundamentos','observacion','tirada','quiz'].filter(name => progress[name]).length;
  const percent = count * 25;
  const bar = $('#learning-progress');
  const label = $('#progress-label');
  if (bar) bar.style.width = percent + '%';
  if (label) {
    const level = percent === 100 ? 'Ruta completa' : percent >= 75 ? 'Nivel explorador' : percent >= 50 ? 'Nivel practicante' : percent >= 25 ? 'Nivel iniciado' : 'Nivel inicial';
    label.textContent = level + ' · ' + percent + '% completado';
  }
}

function openLesson(name) {
  const workspace = $('#lesson-workspace');
  if (!workspace) return;

  if (name === 'fundamentos') {
    workspace.innerHTML = `<h2>1. Los fundamentos del Tarot</h2>
      <div class="lesson-content">
        <div class="lesson-step"><span>1</span><div><h3>Arcanos Mayores</h3><p>Son 22 cartas numeradas del 0 al 21. Representan aprendizajes, etapas y temas profundos.</p></div></div>
        <div class="lesson-step"><span>2</span><div><h3>Cuatro palos</h3><p>Bastos: acción y creatividad. Copas: emociones y vínculos. Espadas: pensamiento y verdad. Oros: cuerpo, trabajo y recursos.</p></div></div>
        <div class="lesson-step"><span>3</span><div><h3>Posición e intención</h3><p>Una carta no significa lo mismo según su lugar en una tirada o la pregunta que la acompañe.</p></div></div>
      </div>
      <div class="reflection-box"><strong>Pregunta de reflexión:</strong><p>¿Qué palo asociarías con una decisión difícil que debés tomar ahora?</p></div>
      <button class="lesson-complete" onclick="completeLesson('fundamentos');openLesson('fundamentos')">✓ Completar fundamentos</button>`;
  }

  if (name === 'observacion') {
    const card = TAROT_DATA[Math.floor(Math.random() * 22)];
    workspace.innerHTML = `<h2>2. Observación consciente</h2>
      <p class="lesson-intro">No busques primero el significado. Primero describí lo que aparece delante de tus ojos.</p>
      <div class="observation-card">${card.image ? `<img src="${card.image}" alt="${card.name}">` : '<span>🃏</span>'}<div><h3>${card.name}</h3><p>Mirá: sujeto principal, dirección, color, postura, cielo, tierra y elementos.</p></div></div>
      <div class="observation-prompts">
        <label>¿Qué figura llama primero tu atención?<textarea data-observation="figure" placeholder="Escribí lo que observás..."></textarea></label>
        <label>¿Qué emoción transmite la escena?<textarea data-observation="emotion" placeholder="Ej.: calma, movimiento, tensión..."></textarea></label>
        <button class="lesson-complete" onclick="saveObservation('${card.name}')">Guardar observación</button>
      </div>`;
  }

  if (name === 'tirada') {
    startThreeCardSpread();
  }

  if (name === 'quiz') {
    startQuiz();
  }

  workspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function saveObservation(cardName) {
  const fields = [...document.querySelectorAll('[data-observation]')];
  const observation = { cardName, figure: fields[0]?.value.trim(), emotion: fields[1]?.value.trim(), date: new Date().toISOString() };
  if (!observation.figure || !observation.emotion) {
    alert('Completá las dos preguntas para guardar tu observación.');
    return;
  }
  const saved = JSON.parse(localStorage.getItem('alma-arcana-observations') || '[]');
  saved.unshift(observation);
  localStorage.setItem('alma-arcana-observations', JSON.stringify(saved.slice(0, 30)));
  completeLesson('observacion');
  $('#lesson-workspace').innerHTML = `<div class="success-panel"><span>✦</span><h2>Observación guardada</h2><p>Tu descripción pertenece a tu experiencia. Esa es una habilidad clave para leer con criterio propio.</p><button class="lesson-complete" onclick="openLesson('tirada')">Continuar con una tirada</button></div>`;
}

function startThreeCardSpread() {
  const cards = [];
  const pool = [...TAROT_DATA];
  for (let i = 0; i < 3; i++) cards.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  const positions = ['Situación actual','Lo que podés aprender','Tendencia próxima'];
  $('#lesson-workspace').innerHTML = `<h2>3. Tirada guiada de tres cartas</h2>
    <p class="lesson-intro">Usá esta tirada para practicar, no para predecir hechos inevitables. Formulá una pregunta abierta.</p>
    <div class="spread-grid">${cards.map((card,i) => `<article class="spread-card">${card.image ? `<img src="${card.image}" alt="${card.name}">` : '<span>🃏</span>'}<b>${positions[i]}</b><strong>${card.name}</strong></article>`).join('')}</div>
    <label class="spread-question">Tu pregunta<textarea id="spread-question" placeholder="¿Qué necesito comprender para avanzar con más claridad?"></textarea></label>
    <button class="lesson-complete" onclick="completeLesson('tirada');this.textContent='✓ Práctica completada'">Completar práctica</button>`;
}

const QUIZZES = [
  { question:'¿Qué representan principalmente los Arcanos Mayores?', options:['Solo números','Aprendizajes y etapas importantes','Cartas sin significado'], answer:1, explanation:'Los Arcanos Mayores suelen describir temas amplios, etapas del camino y procesos profundos.' },
  { question:'¿Qué palo se relaciona con emociones y vínculos?', options:['Copas','Espadas','Oros'], answer:0, explanation:'Copas se asocia tradicionalmente con emociones, afectos, relaciones e intuición.' },
  { question:'¿Cuál es el primer paso para interpretar una carta?', options:['Memorizar todo','Observar la imagen','Invertirla siempre'], answer:1, explanation:'Observar primero ayuda a construir una interpretación basada en escenas, símbolos y contexto.' }
];
let quizIndex = 0;

function startQuiz() {
  quizIndex = 0;
  renderQuiz();
}

function renderQuiz() {
  const quiz = QUIZZES[quizIndex];
  $('#lesson-workspace').innerHTML = `<h2>4. Desafío de comprensión</h2>
    <div class="quiz-card"><span>Pregunta ${quizIndex + 1} de ${QUIZZES.length}</span><h3>${quiz.question}</h3>
      ${quiz.options.map((option,i) => `<button class="quiz-option" onclick="answerQuiz(${i})">${option}</button>`).join('')}
      <div id="quiz-feedback"></div>
    </div>`;
}

function answerQuiz(choice) {
  const quiz = QUIZZES[quizIndex];
  const correct = choice === quiz.answer;
  $$('.quiz-option').forEach((button,i) => {
    button.disabled = true;
    if (i === quiz.answer) button.classList.add('correct');
    if (i === choice && !correct) button.classList.add('incorrect');
  });
  $('#quiz-feedback').innerHTML = `<p class="${correct ? 'correct-text' : 'incorrect-text'}">${correct ? '¡Correcto!' : 'No exactamente.'} ${quiz.explanation}</p>
    <button class="lesson-complete" onclick="${quizIndex < QUIZZES.length-1 ? 'nextQuiz()' : 'finishQuiz()'}">${quizIndex < QUIZZES.length-1 ? 'Siguiente pregunta' : 'Finalizar desafío'}</button>`;
}

function nextQuiz() { quizIndex++; renderQuiz(); }
function finishQuiz() {
  completeLesson('quiz');
  $('#lesson-workspace').innerHTML = `<div class="success-panel"><span>✦</span><h2>Desafío completado</h2><p>Ya recorriste los fundamentos, la observación, una tirada y una evaluación. Ahora podés profundizar carta por carta.</p><button class="lesson-complete" onclick="document.querySelector('[data-tab=tarot]').click()">Explorar las cartas</button></div>`;
}

// Se añade al final del sistema de navegación existente
$$('.lesson-btn').forEach(button => button.addEventListener('click', () => openLesson(button.dataset.lesson)));
updateLearningProgress();
