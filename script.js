/**
 * ═══════════════════════════════════════════════════════════════
 *  VERDAD PRESENTE — Estudio Bíblico Adventista
 *  script.js — Lógica completa de interactividad
 *
 *  Módulos:
 *  1. Navegación SPA
 *  2. Menú móvil
 *  3. Modo oscuro
 *  4. Animaciones de entrada (Intersection Observer)
 *  5. Barra de progreso de lectura
 *  6. Mini-quizzes de sección
 *  7. Quiz interactivo principal (motor completo)
 *  8. Checklist del creyente
 *  9. Utilidades
 * ═══════════════════════════════════════════════════════════════
 */

'use strict';

/* ─────────────────────────────────────────────────────────────
   1. DATOS DEL QUIZ PRINCIPAL
   Banco de 7 preguntas con feedback detallado
───────────────────────────────────────────────────────────── */
const QUIZ_QUESTIONS = [
  {
    question: '¿Qué significa la palabra griega "ekklesia" (ἐκκλησία), traducida como "Iglesia"?',
    options: [
      'Un templo sagrado o lugar de culto',
      'Los llamados afuera / convocados por Dios',
      'La jerarquía religiosa organizada',
      'Una reunión de líderes espirituales'
    ],
    correct: 1,
    feedback: {
      success: '✅ ¡Correcto! Ekklesia viene del griego "ek" (afuera) + "kaleo" (llamar). La Iglesia es el pueblo convocado por Dios, no un edificio ni una institución humana. Jesús declara en Mateo 16:18 que Él mismo edificará su ekklesia.',
      error: '❌ La respuesta correcta es "Los llamados afuera / convocados". Ekklesia (ἐκκλησία) viene de "ek" (afuera) + "kaleo" (llamar). La Iglesia es el pueblo redimido convocado por Dios, no un edificio (Ef 2:19-22).'
    }
  },
  {
    question: 'Según Efesios 2:20, ¿quién es la "principal piedra del ángulo" del edificio espiritual que es la Iglesia?',
    options: [
      'El apóstol Pedro',
      'El apóstol Pablo',
      'Jesucristo mismo',
      'El Espíritu Santo'
    ],
    correct: 2,
    feedback: {
      success: '✅ ¡Excelente! Efesios 2:20 declara que la Iglesia está "edificada sobre el fundamento de los apóstoles y profetas, siendo la principal piedra del ángulo Jesucristo mismo." Cristo da coherencia, dirección y estabilidad a toda la estructura.',
      error: '❌ La respuesta es Jesucristo mismo. Ef 2:20 especifica que Cristo —no Pedro ni ningún humano— es la piedra angular sobre la que descansa todo el edificio espiritual. Pedro confesó esto y Jesús lo afirmó (Mt 16:16-18).'
    }
  },
  {
    question: 'En 1 Corintios 12, Pablo compara la Iglesia con un cuerpo humano. ¿Cuál es el propósito central de esta metáfora?',
    options: [
      'Demostrar que todos los creyentes deben tener los mismos dones',
      'Mostrar que la diversidad de dones en la unidad de Cristo edifica al cuerpo',
      'Enseñar que el pastor es el único líder válido de la congregación',
      'Explicar que la Iglesia está formada solo por los más santos'
    ],
    correct: 1,
    feedback: {
      success: '✅ ¡Correcto! La metáfora del cuerpo enseña que la DIVERSIDAD de dones —no la uniformidad— es la riqueza de la Iglesia. Cada miembro es necesario (1 Co 12:21). Cristo es la cabeza (Ef 4:15) que dirige y nutre al cuerpo entero.',
      error: '❌ La metáfora del cuerpo en 1 Co 12 enseña que la diversidad de dones en unidad edifica a la Iglesia. Nadie puede decir "no te necesito" (v.21). Cada miembro tiene una función irreemplazable bajo la cabeza, que es Cristo.'
    }
  },
  {
    question: 'Según Apocalipsis 12:17, ¿cuáles son las dos características identificadoras del "remanente" (el resto de la descendencia de la mujer)?',
    options: [
      'Fe y bautismo en nombre de Jesús',
      'Guardar los mandamientos de Dios y tener el testimonio de Jesucristo',
      'Asistencia regular al templo y pago del diezmo',
      'Predicación a todas las naciones y don de lenguas'
    ],
    correct: 1,
    feedback: {
      success: '✅ ¡Perfecto! Ap 12:17 identifica al remanente como aquellos que (1) guardan los mandamientos de Dios —incluyendo el cuarto, el sábado— y (2) tienen el testimonio de Jesucristo, identificado en Ap 19:10 como el espíritu de profecía.',
      error: '❌ Según Ap 12:17, las marcas del remanente son: guardar los mandamientos de Dios (incluyendo el sábado) Y tener el testimonio de Jesucristo (el espíritu de profecía, Ap 19:10). Estas son las señales que la IASD identifica como suyas.'
    }
  },
  {
    question: '¿Cuál es el mandato central de la "Gran Comisión" según Mateo 28:19-20?',
    options: [
      'Construir templos en todo el mundo',
      'Establecer una jerarquía religiosa global',
      'Ir y hacer discípulos a todas las naciones, bautizándolos y enseñándoles',
      'Esperar pasivamente el regreso de Cristo'
    ],
    correct: 2,
    feedback: {
      success: '✅ ¡Correcto! La Gran Comisión tiene cuatro dimensiones: IR (movilidad misionera), HACER DISCÍPULOS (objetivo central), BAUTIZAR (incorporación a la comunidad de fe), ENSEÑAR (formación continua). La promesa de la presencia de Cristo da poder para cumplirla.',
      error: '❌ La Gran Comisión (Mt 28:19-20) ordena: ir, hacer discípulos a todas las naciones, bautizarlos e instruirlos. No es pasiva ni institucional — es un mandato activo y continuo que define la razón de existencia de la Iglesia hasta el fin del mundo.'
    }
  },
  {
    question: 'Según Efesios 4:1-6, el modelo de unidad para la Iglesia se basa en el "Un Señor, una fe, un bautismo". ¿Cuántas veces aparece "un/una" en ese pasaje?',
    options: [
      'Tres veces',
      'Cinco veces',
      'Siete veces',
      'Cuatro veces'
    ],
    correct: 2,
    feedback: {
      success: '✅ ¡Excelente! Pablo repite "un/una" SIETE veces en Ef 4:4-6: un cuerpo, un Espíritu, una esperanza, un Señor, una fe, un bautismo, un Dios y Padre. Este énfasis deliberado muestra que la unidad de la Iglesia tiene fundamento trinitario — no solo institucional.',
      error: '❌ Pablo usa "un/una" SIETE veces: un cuerpo, un Espíritu, una esperanza, un Señor, una fe, un bautismo, un Dios y Padre (Ef 4:4-6). El número siete en la Biblia indica plenitud — la unidad de la Iglesia es plena, no parcial.'
    }
  },
  {
    question: '¿Qué describe 1 Pedro 2:9 sobre la identidad de los creyentes en la Iglesia?',
    options: [
      'Solo los pastores y diáconos son sacerdotes de Dios',
      'Los creyentes son un "linaje escogido, real sacerdocio, nación santa"',
      'Solo los que han recibido el don de lenguas tienen acceso directo a Dios',
      'La Iglesia es una institución con autoridad sobre los creyentes'
    ],
    correct: 1,
    feedback: {
      success: '✅ ¡Correcto! 1 Pe 2:9 aplica a TODOS los creyentes el lenguaje del pacto del Sinaí (Ex 19:5-6): linaje escogido (identidad), real sacerdocio (acceso y ministerio), nación santa (carácter separado), pueblo adquirido (redención). Todo creyente es sacerdote — esta es la doctrina del sacerdocio universal del creyente.',
      error: '❌ 1 Pe 2:9 aplica a todos los creyentes el título de "real sacerdocio" — no solo a los pastores. La Reforma protestante recuperó esta verdad: todo creyente tiene acceso directo a Dios por medio de Cristo (He 4:14-16), sin necesidad de intermediarios humanos.'
    }
  }
];

/* ─────────────────────────────────────────────────────────────
   2. ESTADO GLOBAL DE LA APLICACIÓN
───────────────────────────────────────────────────────────── */
const AppState = {
  currentSection: 'inicio',
  sectionsVisited: new Set(['inicio']),
  quizState: {
    active: false,
    currentQuestion: 0,
    score: 0,
    answers: [], // { questionIndex, selectedIndex, correct }
  },
  totalSections: 7, // Secciones de contenido (excluye quiz y recursos)
  theme: localStorage.getItem('verdad-theme') || 'light',
};

/* ─────────────────────────────────────────────────────────────
   3. REFERENCIAS DOM — Selección única al inicio
───────────────────────────────────────────────────────────── */
const DOM = {
  body:              document.body,
  html:              document.documentElement,
  progressFill:      document.getElementById('progress-fill'),
  themeToggle:       document.getElementById('theme-toggle'),
  themeIcon:         document.querySelector('.theme-icon'),
  menuToggle:        document.getElementById('menu-toggle'),
  mobileMenu:        document.getElementById('mobile-menu'),
  mobileOverlay:     document.getElementById('mobile-overlay'),
  closeMenu:         document.getElementById('close-menu'),
  sectionNameDisplay:document.getElementById('section-name-display'),
  progressText:      document.getElementById('progress-text'),
  allNavLinks:       document.querySelectorAll('.nav-link'),
  allSections:       document.querySelectorAll('.page-section'),
  allFadeUpEls:      document.querySelectorAll('.fade-up'),
  // Quiz principal
  quizStartScreen:   document.getElementById('quiz-start-screen'),
  quizActiveArea:    document.getElementById('quiz-active-area'),
  quizResultsScreen: document.getElementById('quiz-results-screen'),
  startQuizBtn:      document.getElementById('start-quiz-btn'),
  retryQuizBtn:      document.getElementById('retry-quiz-btn'),
  quizProgressInner: document.getElementById('quiz-progress-inner'),
  quizCounter:       document.getElementById('quiz-counter'),
  quizQuestionText:  document.getElementById('quiz-question-text'),
  quizOptionsArea:   document.getElementById('quiz-options-area'),
  quizFeedbackArea:  document.getElementById('quiz-feedback-area'),
  nextQuestionBtn:   document.getElementById('next-question-btn'),
  scoreDisplay:      document.getElementById('score-display'),
  scorePercent:      document.getElementById('score-percent'),
  resultsTitle:      document.getElementById('results-title'),
  resultsMessage:    document.getElementById('results-message'),
  resultsBreakdown:  document.getElementById('results-breakdown'),
  resultsIcon:       document.getElementById('results-icon'),
};

/* ─────────────────────────────────────────────────────────────
   4. MAPAS DE NOMBRES Y ORDEN DE SECCIONES
───────────────────────────────────────────────────────────── */
const SECTION_NAMES = {
  'inicio':       'Inicio',
  'que-es':       '¿Qué es la Iglesia?',
  'cuerpo':       'Cuerpo de Cristo',
  'remanente':    'Iglesia Remanente',
  'mision':       'Misión de la Iglesia',
  'unidad':       'Unidad y Comunidad',
  'creyente':     'El Creyente en la Iglesia',
  'quiz':         'Quiz Interactivo',
  'recursos':     'Recursos Adicionales',
};

// Secciones que cuentan para el progreso de contenido (sin quiz ni recursos)
const CONTENT_SECTIONS = ['que-es', 'cuerpo', 'remanente', 'mision', 'unidad', 'creyente'];

/* ─────────────────────────────────────────────────────────────
   5. MÓDULO DE NAVEGACIÓN SPA
───────────────────────────────────────────────────────────── */
const Navigation = {

  /**
   * Activa una sección y desactiva las demás.
   * @param {string} targetId - ID de la sección a mostrar
   */
  goTo(targetId) {
    if (!targetId || targetId === AppState.currentSection) return;

    // Desactivar sección actual
    const currentEl = document.getElementById(AppState.currentSection);
    if (currentEl) {
      currentEl.classList.remove('active');
      currentEl.hidden = true;
    }

    // Activar nueva sección
    const targetEl = document.getElementById(targetId);
    if (!targetEl) {
      console.warn(`Sección no encontrada: ${targetId}`);
      return;
    }

    targetEl.hidden = false;
    // Pequeño delay para que el display se aplique antes de la animación
    requestAnimationFrame(() => {
      targetEl.classList.add('active');
    });

    // Scroll suave al inicio del contenido
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Actualizar estado
    AppState.currentSection = targetId;
    AppState.sectionsVisited.add(targetId);

    // Actualizar navegación
    this.updateNavLinks(targetId);
    this.updateSectionIndicator(targetId);
    this.updateProgressBar();

    // Disparar animaciones de entrada en la nueva sección
    FadeAnimations.triggerInSection(targetEl);

    // Cerrar menú móvil si está abierto
    MobileMenu.close();
  },

  /**
   * Actualiza el estado activo de los botones de navegación
   */
  updateNavLinks(activeId) {
    DOM.allNavLinks.forEach(link => {
      const isActive = link.dataset.target === activeId;
      link.classList.toggle('active', isActive);
    });
  },

  /**
   * Actualiza el indicador de sección en el header
   */
  updateSectionIndicator(sectionId) {
    const name = SECTION_NAMES[sectionId] || sectionId;
    if (DOM.sectionNameDisplay) DOM.sectionNameDisplay.textContent = name;

    // Contar secciones de contenido visitadas
    const visitedContent = CONTENT_SECTIONS.filter(s => AppState.sectionsVisited.has(s));
    if (DOM.progressText) {
      DOM.progressText.textContent = `${visitedContent.length} / ${CONTENT_SECTIONS.length} secciones`;
    }
  },

  /**
   * Actualiza la barra de progreso superior
   */
  updateProgressBar() {
    const visitedContent = CONTENT_SECTIONS.filter(s => AppState.sectionsVisited.has(s));
    const percent = (visitedContent.length / CONTENT_SECTIONS.length) * 100;
    if (DOM.progressFill) {
      DOM.progressFill.style.width = `${percent}%`;
    }
  },

  /**
   * Inicializa los listeners de todos los botones de navegación
   */
  init() {
    // Delegación de eventos en todo el documento para .nav-link y data-target
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-target]');
      if (btn) {
        e.preventDefault();
        Navigation.goTo(btn.dataset.target);
      }
    });

    // También para .btn-next y .btn-prev (ya tienen data-target)
    // (cubiertas por el delegado anterior)

    // Inicializar indicador
    this.updateSectionIndicator('inicio');
    this.updateProgressBar();
  }
};

/* ─────────────────────────────────────────────────────────────
   6. MÓDULO DE MENÚ MÓVIL
───────────────────────────────────────────────────────────── */
const MobileMenu = {

  open() {
    if (!DOM.mobileMenu || !DOM.mobileOverlay) return;
    DOM.mobileMenu.classList.add('open');
    DOM.mobileMenu.hidden = false;
    DOM.mobileMenu.removeAttribute('aria-hidden');
    DOM.mobileOverlay.classList.add('visible');
    DOM.mobileOverlay.removeAttribute('aria-hidden');
    DOM.menuToggle.classList.add('open');
    DOM.menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  },

  close() {
    if (!DOM.mobileMenu || !DOM.mobileOverlay) return;
    DOM.mobileMenu.classList.remove('open');
    DOM.mobileMenu.setAttribute('aria-hidden', 'true');
    DOM.mobileOverlay.classList.remove('visible');
    DOM.mobileOverlay.setAttribute('aria-hidden', 'true');
    DOM.menuToggle.classList.remove('open');
    DOM.menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  },

  toggle() {
    const isOpen = DOM.mobileMenu.classList.contains('open');
    isOpen ? this.close() : this.open();
  },

  init() {
    DOM.menuToggle?.addEventListener('click', () => this.toggle());
    DOM.closeMenu?.addEventListener('click', () => this.close());
    DOM.mobileOverlay?.addEventListener('click', () => this.close());

    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
    });
  }
};

/* ─────────────────────────────────────────────────────────────
   7. MÓDULO DE MODO OSCURO
───────────────────────────────────────────────────────────── */
const ThemeManager = {

  apply(theme) {
    DOM.html.setAttribute('data-theme', theme);
    AppState.theme = theme;
    localStorage.setItem('verdad-theme', theme);
    if (DOM.themeIcon) {
      DOM.themeIcon.textContent = theme === 'dark' ? '☀' : '◐';
    }
  },

  toggle() {
    const newTheme = AppState.theme === 'dark' ? 'light' : 'dark';
    this.apply(newTheme);
  },

  init() {
    // Aplicar tema guardado o detectado desde sistema
    const savedTheme = localStorage.getItem('verdad-theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.apply(savedTheme || (systemDark ? 'dark' : 'light'));

    DOM.themeToggle?.addEventListener('click', () => this.toggle());

    // Detectar cambios del sistema operativo
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('verdad-theme')) {
        this.apply(e.matches ? 'dark' : 'light');
      }
    });
  }
};

/* ─────────────────────────────────────────────────────────────
   8. ANIMACIONES DE ENTRADA (Intersection Observer)
───────────────────────────────────────────────────────────── */
const FadeAnimations = {

  observer: null,

  /**
   * Activa las animaciones de los elementos fade-up en una sección específica
   */
  triggerInSection(sectionEl) {
    if (!sectionEl) return;
    const fadeEls = sectionEl.querySelectorAll('.fade-up');
    fadeEls.forEach(el => {
      this.observer?.observe(el);
    });
  },

  init() {
    // Intersection Observer para animar elementos al entrar en viewport
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Dejar de observar después de animar
            this.observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    // Observar elementos en la sección inicial (inicio)
    const initSection = document.getElementById('inicio');
    if (initSection) this.triggerInSection(initSection);
  }
};

/* ─────────────────────────────────────────────────────────────
   9. MINI-QUIZZES DE SECCIÓN
   Preguntas únicas al final de cada sección de estudio
───────────────────────────────────────────────────────────── */
const SectionQuizzes = {

  /**
   * Inicializa todos los mini-quizzes de sección
   */
  init() {
    // Delegación de eventos para los botones de respuesta
    document.addEventListener('click', (e) => {
      const optBtn = e.target.closest('.q-opt');
      if (optBtn) {
        this.handleAnswer(optBtn);
      }
    });
  },

  /**
   * Procesa la respuesta seleccionada en un mini-quiz
   */
  handleAnswer(selectedBtn) {
    const container = selectedBtn.closest('.quiz-question-mini');
    if (!container) return;

    // Evitar responder dos veces
    if (container.dataset.answered) return;
    container.dataset.answered = 'true';

    const isCorrect = selectedBtn.dataset.correct === 'true';
    const feedbackEl = container.querySelector('.q-feedback');
    const allOpts = container.querySelectorAll('.q-opt');

    // Deshabilitar todos los botones
    allOpts.forEach(opt => {
      opt.disabled = true;
      // Marcar la respuesta correcta siempre
      if (opt.dataset.correct === 'true') {
        opt.classList.add('correct');
      }
    });

    // Marcar la respuesta seleccionada si es incorrecta
    if (!isCorrect) {
      selectedBtn.classList.add('incorrect');
    }

    // Mostrar feedback
    if (feedbackEl) {
      feedbackEl.textContent = isCorrect
        ? '✅ ¡Correcto! Buen trabajo, has entendido bien este concepto.'
        : '❌ No exactamente. El botón resaltado en verde muestra la respuesta correcta. ¡Sigue estudiando!';
      feedbackEl.className = `q-feedback ${isCorrect ? 'success' : 'error'}`;
      feedbackEl.hidden = false;
    }
  }
};

/* ─────────────────────────────────────────────────────────────
   10. MOTOR DEL QUIZ PRINCIPAL (7 preguntas)
───────────────────────────────────────────────────────────── */
const QuizEngine = {

  /**
   * Inicia el quiz desde el principio
   */
  start() {
    // Resetear estado del quiz
    AppState.quizState = {
      active: true,
      currentQuestion: 0,
      score: 0,
      answers: [],
    };

    // Mostrar pantalla activa
    DOM.quizStartScreen.hidden = true;
    DOM.quizResultsScreen.hidden = true;
    DOM.quizActiveArea.hidden = false;

    // Mostrar primera pregunta
    this.renderQuestion(0);
  },

  /**
   * Renderiza la pregunta en el índice dado
   */
  renderQuestion(index) {
    const q = QUIZ_QUESTIONS[index];
    if (!q) return;

    const total = QUIZ_QUESTIONS.length;
    const percent = (index / total) * 100;

    // Actualizar barra de progreso del quiz
    if (DOM.quizProgressInner) DOM.quizProgressInner.style.width = `${percent}%`;
    if (DOM.quizCounter) DOM.quizCounter.textContent = `Pregunta ${index + 1} de ${total}`;

    // Renderizar pregunta
    if (DOM.quizQuestionText) DOM.quizQuestionText.textContent = q.question;

    // Renderizar opciones
    if (DOM.quizOptionsArea) {
      DOM.quizOptionsArea.innerHTML = '';
      q.options.forEach((option, i) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-opt-btn';
        btn.textContent = option;
        btn.dataset.index = i;
        btn.addEventListener('click', () => this.handleAnswer(index, i));
        DOM.quizOptionsArea.appendChild(btn);
      });
    }

    // Ocultar feedback y botón siguiente
    if (DOM.quizFeedbackArea) {
      DOM.quizFeedbackArea.hidden = true;
      DOM.quizFeedbackArea.textContent = '';
      DOM.quizFeedbackArea.className = 'quiz-feedback-box';
    }
    if (DOM.nextQuestionBtn) DOM.nextQuestionBtn.hidden = true;

    // Animación de entrada de la tarjeta
    if (DOM.quizQuestionText?.closest('.quiz-card')) {
      const card = DOM.quizQuestionText.closest('.quiz-card');
      card.style.animation = 'none';
      card.offsetHeight; // Reflow
      card.style.animation = 'fadeSection 0.4s ease-out';
    }
  },

  /**
   * Procesa la respuesta del usuario
   */
  handleAnswer(questionIndex, selectedOptionIndex) {
    const q = QUIZ_QUESTIONS[questionIndex];
    const isCorrect = selectedOptionIndex === q.correct;

    // Registrar respuesta
    AppState.quizState.answers.push({
      questionIndex,
      selectedIndex: selectedOptionIndex,
      correct: isCorrect
    });

    if (isCorrect) AppState.quizState.score++;

    // Marcar opciones visualmente
    const optBtns = DOM.quizOptionsArea?.querySelectorAll('.quiz-opt-btn');
    if (optBtns) {
      optBtns.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correct) btn.classList.add('correct');
        else if (i === selectedOptionIndex && !isCorrect) btn.classList.add('incorrect');
      });
    }

    // Mostrar feedback
    if (DOM.quizFeedbackArea) {
      DOM.quizFeedbackArea.textContent = isCorrect ? q.feedback.success : q.feedback.error;
      DOM.quizFeedbackArea.className = `quiz-feedback-box ${isCorrect ? 'success' : 'error'}`;
      DOM.quizFeedbackArea.hidden = false;
    }

    // Mostrar botón siguiente o finalizar
    if (DOM.nextQuestionBtn) {
      const isLast = questionIndex === QUIZ_QUESTIONS.length - 1;
      DOM.nextQuestionBtn.textContent = isLast ? 'Ver resultados →' : 'Siguiente pregunta →';
      DOM.nextQuestionBtn.hidden = false;
    }
  },

  /**
   * Avanza a la siguiente pregunta o muestra resultados
   */
  next() {
    const nextIndex = AppState.quizState.currentQuestion + 1;

    if (nextIndex < QUIZ_QUESTIONS.length) {
      AppState.quizState.currentQuestion = nextIndex;
      this.renderQuestion(nextIndex);
    } else {
      this.showResults();
    }
  },

  /**
   * Muestra la pantalla de resultados con análisis detallado
   */
  showResults() {
    const score = AppState.quizState.score;
    const total = QUIZ_QUESTIONS.length;
    const percent = Math.round((score / total) * 100);

    // Ocultar área activa y mostrar resultados
    DOM.quizActiveArea.hidden = true;
    DOM.quizResultsScreen.hidden = false;

    // Actualizar barra de progreso al 100%
    if (DOM.quizProgressInner) DOM.quizProgressInner.style.width = '100%';

    // Actualizar puntuación
    if (DOM.scoreDisplay) DOM.scoreDisplay.textContent = `${score}/${total}`;
    if (DOM.scorePercent) DOM.scorePercent.textContent = `${percent}%`;

    // Mensaje y emoji según puntuación
    let emoji = '🏆';
    let title = '¡Estudio completado!';
    let message = '';

    if (percent === 100) {
      emoji = '🌟';
      title = '¡Perfecto! ¡Excelente comprensión!';
      message = 'Has respondido todo correctamente. Tienes una comprensión sólida de la doctrina adventista sobre la Iglesia. ¡Que este conocimiento se traduzca en una vida de fe activa y compromiso con la comunidad!';
    } else if (percent >= 80) {
      emoji = '🏆';
      title = '¡Muy bien! Gran desempeño';
      message = 'Tienes una buena comprensión de los temas estudiados. Repasa las preguntas incorrectas y profundiza en los versículos relacionados. ¡Estás en el camino correcto!';
    } else if (percent >= 60) {
      emoji = '📖';
      title = 'Buen intento. Sigue estudiando';
      message = 'Tienes una base, pero hay conceptos importantes para reforzar. Te animamos a releer las secciones donde fallaste y a memorizar los versículos clave. ¡La Palabra de Dios es tu mejor maestro!';
    } else {
      emoji = '🌱';
      title = 'Comienzo de un gran estudio';
      message = 'Este estudio es el comienzo, no el final. Te invitamos a volver a las secciones del estudio, orar pidiendo comprensión (Stg 1:5) y compartir lo aprendido con otros. ¡Dios bendice la perseverancia!';
    }

    if (DOM.resultsIcon) DOM.resultsIcon.textContent = emoji;
    if (DOM.resultsTitle) DOM.resultsTitle.textContent = title;
    if (DOM.resultsMessage) DOM.resultsMessage.textContent = message;

    // Desglose de respuestas
    this.renderBreakdown();

    // Marcar quiz como completado en el progreso
    AppState.sectionsVisited.add('quiz-completed');
  },

  /**
   * Renderiza el desglose de respuestas correctas/incorrectas
   */
  renderBreakdown() {
    if (!DOM.resultsBreakdown) return;
    DOM.resultsBreakdown.innerHTML = '';

    AppState.quizState.answers.forEach((answer) => {
      const q = QUIZ_QUESTIONS[answer.questionIndex];
      const item = document.createElement('div');
      item.className = 'rb-item';
      item.innerHTML = `
        <span class="rb-icon">${answer.correct ? '✅' : '❌'}</span>
        <span>${answer.correct ? 'Correcta' : 'Incorrecta'}: ${q.question.substring(0, 60)}...</span>
      `;
      DOM.resultsBreakdown.appendChild(item);
    });
  },

  /**
   * Reinicia el quiz al estado inicial
   */
  reset() {
    AppState.quizState = {
      active: false,
      currentQuestion: 0,
      score: 0,
      answers: [],
    };

    DOM.quizActiveArea.hidden = true;
    DOM.quizResultsScreen.hidden = true;
    DOM.quizStartScreen.hidden = false;

    // Resetear barra de progreso
    if (DOM.quizProgressInner) DOM.quizProgressInner.style.width = '0%';
  },

  /**
   * Inicializa todos los listeners del quiz
   */
  init() {
    DOM.startQuizBtn?.addEventListener('click', () => this.start());
    DOM.retryQuizBtn?.addEventListener('click', () => this.reset());
    DOM.nextQuestionBtn?.addEventListener('click', () => this.next());
  }
};

/* ─────────────────────────────────────────────────────────────
   11. CHECKLIST DEL CREYENTE
   Feedback dinámico según casillas marcadas
───────────────────────────────────────────────────────────── */
const ChecklistManager = {

  init() {
    const checkboxes = document.querySelectorAll('.check-item input[type="checkbox"]');
    const resultEl   = document.getElementById('checklist-result');

    if (!checkboxes.length || !resultEl) return;

    const update = () => {
      const checked = Array.from(checkboxes).filter(c => c.checked).length;
      const total   = checkboxes.length;

      if (checked === 0) {
        resultEl.textContent = 'Marca las que practicas habitualmente.';
        resultEl.style.color = '';
      } else if (checked <= 2) {
        resultEl.textContent = `${checked}/${total} — Hay mucho espacio para crecer. ¡El Señor te guiará!`;
        resultEl.style.color = 'var(--accent-warm)';
      } else if (checked <= 4) {
        resultEl.textContent = `${checked}/${total} — Bien encaminado. Sigue siendo fiel.`;
        resultEl.style.color = 'var(--accent-gold)';
      } else {
        resultEl.textContent = `${checked}/${total} — ¡Excelente compromiso con la comunidad! 🌟`;
        resultEl.style.color = 'var(--accent-teal)';
      }
    };

    checkboxes.forEach(cb => cb.addEventListener('change', update));
  }
};

/* ─────────────────────────────────────────────────────────────
   12. TARJETAS CLICABLES (topic-card en inicio)
───────────────────────────────────────────────────────────── */
const CardNavigation = {
  init() {
    // Las topic-cards tienen data-target pero son <article> no <button>
    // El delegado general de Navigation.init() ya cubre data-target en clicks
    // Solo necesitamos soporte de teclado (Enter/Space)
    document.querySelectorAll('.topic-card[data-target]').forEach(card => {
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          Navigation.goTo(card.dataset.target);
        }
      });
    });
  }
};

/* ─────────────────────────────────────────────────────────────
   13. ENCABEZADO: sombra al hacer scroll
───────────────────────────────────────────────────────────── */
const HeaderScroll = {
  header: document.getElementById('site-header'),

  init() {
    if (!this.header) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        this.header.style.boxShadow = 'var(--shadow-md)';
      } else {
        this.header.style.boxShadow = 'var(--shadow-sm)';
      }
    }, { passive: true });
  }
};

/* ─────────────────────────────────────────────────────────────
   14. INICIALIZACIÓN GLOBAL
   Punto de entrada — se ejecuta cuando el DOM está listo
───────────────────────────────────────────────────────────── */
function init() {
  // Aplicar tema antes de pintar (evita parpadeo)
  ThemeManager.init();

  // Inicializar módulos de UI
  Navigation.init();
  MobileMenu.init();
  FadeAnimations.init();
  SectionQuizzes.init();
  QuizEngine.init();
  ChecklistManager.init();
  CardNavigation.init();
  HeaderScroll.init();

  // Asegurar que la sección inicial sea "inicio"
  const initialSection = document.getElementById('inicio');
  if (initialSection) {
    initialSection.hidden = false;
    initialSection.classList.add('active');
  }

  // Log de inicio (solo desarrollo)
  console.log(
    '%c✦ Verdad Presente — Estudio Bíblico Adventista\n%c"Santifícalos en tu verdad; tu palabra es verdad." — Juan 17:17',
    'color: #3da88e; font-size: 14px; font-weight: bold;',
    'color: #7a7068; font-size: 11px;'
  );
}

/* ─────────────────────────────────────────────────────────────
   15. PUNTO DE ENTRADA
───────────────────────────────────────────────────────────── */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  // El DOM ya está disponible (script cargado al final)
  init();
}
