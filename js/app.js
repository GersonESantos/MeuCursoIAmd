/* ==========================================================================
   Minha IA — Motor Interativo do Curso (HTML5 + CSS3 + Vanilla JS ES6)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "minha_ia_state_v1";
  const DATA = window.COURSE_DATA;

  const PT_STOP_WORDS = new Set([
    "a", "o", "as", "os", "um", "uma", "uns", "umas",
    "de", "do", "da", "dos", "das", "em", "no", "na", "nos", "nas",
    "para", "por", "com", "sem", "e", "ou", "que", "se", "ao", "à", "às", "aos"
  ]);

  /* ---------------- Default State & Persistence ---------------- */
  function createDefaultProgress() {
    const progress = {};
    DATA.modules.forEach((m) => {
      progress[m.id] = {
        read: false,
        practiceDone: false,
        quizAnswers: {},
        simChoices: {},
        simDone: false
      };
    });
    return progress;
  }

  function loadState() {
    const fallback = {
      theme: "light",
      view: "home",
      activeTabs: { mod1: "learn", mod2: "learn", mod3: "learn", mod4: "learn" },
      progress: createDefaultProgress()
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        ...fallback,
        ...parsed,
        activeTabs: { ...fallback.activeTabs, ...(parsed.activeTabs || {}) },
        progress: { ...fallback.progress, ...(parsed.progress || {}) }
      };
    } catch {
      return fallback;
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  /* ---------------- Transient Lab State (per session) ---------------- */
  const labState = {
    mod1Order: null,
    mod4Order: null,
    convInputs: { I: 32, K: 5, P: 0, S: 1 },
    hadamardPatch: [1, 0, 0, 1, 1, 1, 0, 0, 1],
    hadamardKernel: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    nlpText: "A inteligência artificial pode ser utilizada para reconhecer emoções",
    nlpN: 3,
    quantBits: 3,
    quantSample: 6.3,
    perpP1: 0.80,
    glossaryQuery: "",
    glossaryModule: "all"
  };

  function getShuffledOrder(correctOrder, key) {
    if (!labState[key]) {
      // Deterministic educational scramble (never already solved)
      const indexed = correctOrder.map((text, idx) => ({ text, correctIdx: idx }));
      const perm = [2, 0, 4, 1, 3];
      labState[key] = perm.map((p) => indexed[p]).filter(Boolean);
    }
    return labState[key];
  }

  /* ---------------- Metrics & Progress Helpers ---------------- */
  function getModuleStats(mod) {
    const p = state.progress[mod.id] || { read: false, practiceDone: false, quizAnswers: {}, simChoices: {}, simDone: false };
    const quizAnsweredCount = Object.keys(p.quizAnswers || {}).length;
    let quizCorrect = 0;
    mod.quiz.forEach((q, idx) => {
      if (p.quizAnswers && p.quizAnswers[idx] === q.answer) quizCorrect++;
    });
    const quizDone = quizAnsweredCount === mod.quiz.length;
    const simDone = Boolean(p.simDone) || Object.keys(p.simChoices || {}).length === mod.simulation.steps.length;

    const checkpoints = [p.read, p.practiceDone, quizDone, simDone];
    const doneCount = checkpoints.filter(Boolean).length;
    const pct = Math.round((doneCount / 4) * 100);
    const xp = (p.read ? 25 : 0) + (p.practiceDone ? 35 : 0) + quizCorrect * 10 + (simDone ? 40 : 0);

    return {
      read: Boolean(p.read),
      practiceDone: Boolean(p.practiceDone),
      quizDone,
      quizCorrect,
      quizTotal: mod.quiz.length,
      simDone,
      pct,
      xp,
      isComplete: doneCount === 4
    };
  }

  function getOverallStats() {
    let totalPct = 0;
    let totalXp = 0;
    let completedModules = 0;
    let totalQuizCorrect = 0;
    let totalQuizQuestions = 0;

    DATA.modules.forEach((m) => {
      const s = getModuleStats(m);
      totalPct += s.pct;
      totalXp += s.xp;
      if (s.isComplete) completedModules++;
      totalQuizCorrect += s.quizCorrect;
      totalQuizQuestions += s.quizTotal;
    });

    return {
      pct: Math.round(totalPct / DATA.modules.length),
      xp: totalXp,
      completedModules,
      totalQuizCorrect,
      totalQuizQuestions
    };
  }

  /* ---------------- UI Utilities ---------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineCode(str) {
    return String(str).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function formatEscaped(str) {
    return formatInlineCode(escapeHtml(str));
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyToClipboard(text, message = "Copiado para a área de transferência!") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(message)).catch(() => fallbackCopy(text, message));
    } else {
      fallbackCopy(text, message);
    }
  }

  function fallbackCopy(text, message) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(message);
    } catch {
      showToast("Não foi possível copiar automaticamente.");
    }
    document.body.removeChild(ta);
  }

  function openLightbox(src, title, desc) {
    const modal = document.getElementById("lightboxModal");
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxImg").alt = title;
    document.getElementById("lightboxTitle").textContent = title;
    document.getElementById("lightboxDesc").textContent = desc || "";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    const modal = document.getElementById("lightboxModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").classList.remove("open");
  }

  /* ---------------- Navigation & Sidebar Rendering ---------------- */
  function renderSidebar() {
    const stats = getOverallStats();
    document.getElementById("sidebarProgressPct").textContent = `${stats.pct}%`;
    document.getElementById("sidebarProgressFill").style.width = `${stats.pct}%`;
    document.getElementById("sidebarProgressBar").setAttribute("aria-valuenow", String(stats.pct));
    document.getElementById("sidebarXp").textContent = `⭐ ${stats.xp} XP`;
    document.getElementById("topbarXpBadge").textContent = `⭐ ${stats.xp} XP`;
    document.getElementById("sidebarCompletedCount").textContent = `${stats.completedModules}/${DATA.modules.length} módulos`;

    const modListEl = document.getElementById("sidebarModulesList");
    modListEl.innerHTML = DATA.modules
      .map((m) => {
        const ms = getModuleStats(m);
        const activeClass = state.view === m.id ? "active" : "";
        const doneClass = ms.isComplete ? "done" : "";
        return `
          <button class="nav-item ${activeClass} ${doneClass}" data-view="${m.id}">
            <span class="nav-icon">${m.icon}</span>
            <span class="nav-label">M${m.number}. ${escapeHtml(m.shortTitle)}</span>
            <span class="nav-mod-badge">${ms.isComplete ? "✓" : ms.pct + "%"}</span>
          </button>
        `;
      })
      .join("");

    document.querySelectorAll(".sidebar .nav-item[data-view]").forEach((btn) => {
      const view = btn.getAttribute("data-view");
      if (!view.startsWith("mod")) {
        btn.classList.toggle("active", state.view === view);
      }
    });
  }

  function setBreadcrumb(text) {
    const el = document.getElementById("topbarBreadcrumb");
    if (el) el.textContent = text;
  }

  function navigateTo(view, tab) {
    state.view = view;
    if (tab && view.startsWith("mod")) {
      state.activeTabs[view] = tab;
    }
    saveState();
    closeMobileSidebar();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- Home / Course Trail View ---------------- */
  function renderHome() {
    setBreadcrumb("Trilha do Curso — Minha IA");
    const stats = getOverallStats();
    const nextMod = DATA.modules.find((m) => !getModuleStats(m).isComplete) || DATA.modules[0];

    return `
      <section class="hero-card">
        <div class="hero-eyebrow">🚀 Curso Interativo de IA em Python • 4 Módulos</div>
        <h1>Domine os Fundamentos da Inteligência Artificial na Prática</h1>
        <p>${escapeHtml(DATA.subtitle)}. Conteúdo didático em português, termos e frases essenciais em inglês, laboratórios interativos, 20 questões com gabarito comentado e simulações de mercado.</p>
        <div class="hero-actions">
          <button class="btn btn-hero-primary" data-view="${nextMod.id}">
            ${stats.pct > 0 ? `Continuar: Módulo ${nextMod.number}` : "Começar Módulo 1"} →
          </button>
          <button class="btn btn-hero-ghost" data-view="glossary">🌎 Glossário PT ↔ EN</button>
          <button class="btn btn-hero-ghost" data-view="gaps">🔍 Análise de Lacunas</button>
        </div>
      </section>

      <section class="stats-grid" aria-label="Resumo do progresso">
        <div class="stat-card">
          <span>Progresso Geral</span>
          <strong>${stats.pct}%</strong>
        </div>
        <div class="stat-card">
          <span>Experiência (XP)</span>
          <strong>⭐ ${stats.xp}</strong>
        </div>
        <div class="stat-card">
          <span>Módulos Concluídos</span>
          <strong>${stats.completedModules} / ${DATA.modules.length}</strong>
        </div>
        <div class="stat-card">
          <span>Acertos nos Quizzes</span>
          <strong>${stats.totalQuizCorrect} / ${stats.totalQuizQuestions}</strong>
        </div>
      </section>

      ${
        stats.completedModules === DATA.modules.length
          ? `<div class="callout callout-tip">
               <div class="callout-title">🏆 Parabéns! Você concluiu todos os 4 módulos do curso Minha IA!</div>
               <p>Você finalizou leitura, práticas ativas, quizzes e simulações de Visão Computacional, CNNs, PLN e Reconhecimento de Voz com ${stats.xp} XP. Aproveite a seção <strong>Análise de Lacunas</strong> para planejar seus próximos passos avançados.</p>
             </div>`
          : ""
      }

      <div class="callout callout-info">
        <div class="callout-title">🧭 Por que esta ordem de aprendizado?</div>
        <p>${escapeHtml(DATA.pedagogicalOrderNote)}</p>
      </div>

      <div class="section-header">
        <div>
          <h2>Seus 4 Módulos Interativos</h2>
          <p>Cada módulo corresponde fielmente a um dos 4 arquivos Markdown originais e suas imagens.</p>
        </div>
      </div>

      <section class="modules-grid">
        ${DATA.modules
          .map((m) => {
            const ms = getModuleStats(m);
            return `
              <article class="module-card">
                <div class="module-card-banner">
                  <img src="${m.bannerImage}" alt="${escapeHtml(m.title)}" loading="lazy" />
                  <div class="module-card-banner-overlay">
                    <span class="module-tag">Módulo ${m.number} • ${escapeHtml(m.sourceTag)}</span>
                    <span class="module-tag">${ms.pct}%</span>
                  </div>
                </div>
                <div class="module-card-body">
                  <h3>${m.icon} ${escapeHtml(m.shortTitle)}</h3>
                  <p>${escapeHtml(m.summary)}</p>
                  <div class="module-check-pills">
                    <span class="check-pill ${ms.read ? "done" : ""}">${ms.read ? "✓" : "○"} Leitura</span>
                    <span class="check-pill ${ms.practiceDone ? "done" : ""}">${ms.practiceDone ? "✓" : "○"} Prática</span>
                    <span class="check-pill ${ms.quizDone ? "done" : ""}">${ms.quizDone ? "✓" : "○"} Quiz (${ms.quizCorrect}/${ms.quizTotal})</span>
                    <span class="check-pill ${ms.simDone ? "done" : ""}">${ms.simDone ? "✓" : "○"} Simulação</span>
                  </div>
                  <div class="module-card-footer">
                    <button class="btn btn-primary btn-sm" data-view="${m.id}">
                      ${ms.pct === 0 ? "Iniciar módulo" : ms.isComplete ? "Revisar módulo" : "Continuar"} →
                    </button>
                    <span style="font-size:0.78rem; color: var(--text-muted); font-weight:600;">+${ms.xp} XP</span>
                  </div>
                </div>
              </article>
            `;
          })
          .join("")}
      </section>
    `;
  }

  /* ---------------- Module View & Tabs ---------------- */
  function renderModule(mod) {
    setBreadcrumb(`Módulo ${mod.number} — ${mod.shortTitle}`);
    const tab = state.activeTabs[mod.id] || "learn";
    const ms = getModuleStats(mod);

    const modIdx = DATA.modules.findIndex((x) => x.id === mod.id);
    const prevMod = modIdx > 0 ? DATA.modules[modIdx - 1] : null;
    const nextMod = modIdx < DATA.modules.length - 1 ? DATA.modules[modIdx + 1] : null;

    let tabHtml = "";
    if (tab === "learn") tabHtml = renderLearnTab(mod, ms);
    else if (tab === "english") tabHtml = renderEnglishTab(mod);
    else if (tab === "practice") tabHtml = renderPracticeTab(mod, ms);
    else if (tab === "quiz") tabHtml = renderQuizTab(mod, ms);
    else if (tab === "simulation") tabHtml = renderSimulationTab(mod, ms);

    return `
      <section class="module-hero">
        <div class="module-hero-top">
          <span class="source-chip">${escapeHtml(mod.sourceTag)} • ${escapeHtml(mod.sourceFile)}</span>
          <span class="badge-pill">${ms.pct}% concluído • ${ms.xp} XP</span>
        </div>
        <h1>${mod.icon} ${escapeHtml(mod.title)}</h1>
        <p>${escapeHtml(mod.summary)}</p>
      </section>

      <div class="tabs-bar" role="tablist" aria-label="Abas do módulo">
        <button class="tab-btn ${tab === "learn" ? "active" : ""}" data-tab="learn" role="tab">
          📖 Aprender ${ms.read ? '<span class="tab-done-dot" title="Concluído"></span>' : ""}
        </button>
        <button class="tab-btn ${tab === "english" ? "active" : ""}" data-tab="english" role="tab">
          🌎 Inglês Técnico (${mod.englishCards.length})
        </button>
        <button class="tab-btn ${tab === "practice" ? "active" : ""}" data-tab="practice" role="tab">
          🛠️ Prática Ativa ${ms.practiceDone ? '<span class="tab-done-dot" title="Concluído"></span>' : ""}
        </button>
        <button class="tab-btn ${tab === "quiz" ? "active" : ""}" data-tab="quiz" role="tab">
          📝 Quiz (${ms.quizCorrect}/${ms.quizTotal}) ${ms.quizDone ? '<span class="tab-done-dot" title="Concluído"></span>' : ""}
        </button>
        <button class="tab-btn ${tab === "simulation" ? "active" : ""}" data-tab="simulation" role="tab">
          🎭 Simulação & Lacunas ${ms.simDone ? '<span class="tab-done-dot" title="Concluído"></span>' : ""}
        </button>
      </div>

      <div id="moduleTabStage">${tabHtml}</div>

      <nav class="module-bottom-nav" aria-label="Navegação entre módulos">
        <div>
          ${prevMod ? `<button class="btn btn-secondary btn-sm" data-view="${prevMod.id}">← Módulo ${prevMod.number}: ${escapeHtml(prevMod.shortTitle)}</button>` : `<button class="btn btn-secondary btn-sm" data-view="home">← Voltar à Trilha</button>`}
        </div>
        <div>
          ${nextMod ? `<button class="btn btn-primary btn-sm" data-view="${nextMod.id}">Próximo: Módulo ${nextMod.number} →</button>` : `<button class="btn btn-primary btn-sm" data-view="gaps">Ver Análise Consolidada de Lacunas →</button>`}
        </div>
      </nav>
    `;
  }

  /* ---------------- Tab 1: Learn ---------------- */
  function renderLearnTab(mod, ms) {
    return `
      <div class="card">
        <h3>🎯 Objetivos de Aprendizagem</h3>
        <ul class="objectives-list">
          ${mod.objectives
            .map((obj, i) => `<li><span class="obj-num">${i + 1}</span><span>${escapeHtml(obj)}</span></li>`)
            .join("")}
        </ul>
      </div>

      <div class="lesson-grid">
        ${mod.lessons
          .map((l) => {
            const bodyHtml = l.body.map((p) => `<p>${formatInlineCode(p)}</p>`).join("");
            const formulaHtml = l.formula
              ? `<div class="formula-box"><span class="formula-label">${escapeHtml(l.formula.label)}</span>${escapeHtml(l.formula.text)}</div>`
              : "";
            const tableHtml = l.table
              ? `<div class="table-wrap">
                   <table class="data-table">
                     <thead><tr>${l.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
                     <tbody>${l.table.rows.map((r) => `<tr>${r.map((c) => `<td>${formatInlineCode(c)}</td>`).join("")}</tr>`).join("")}</tbody>
                   </table>
                 </div>`
              : "";
            const bulletsHtml = l.bullets
              ? `<ul>${l.bullets.map((b) => `<li>${formatInlineCode(b)}</li>`).join("")}</ul>`
              : "";
            const analogyHtml = l.analogy
              ? `<div class="analogy-box"><strong>💡 Analogia para fixar:</strong> ${escapeHtml(l.analogy)}</div>`
              : "";
            const codeHtml = l.code
              ? `<div class="code-block-wrap">
                   <div class="code-header">
                     <span>${escapeHtml(l.code.label)}</span>
                     <button class="copy-code-btn" data-copy-code="${l.id}">📋 Copiar código</button>
                   </div>
                   <pre><code>${escapeHtml(l.code.snippet)}</code></pre>
                 </div>`
              : "";

            return `
              <article class="lesson-block">
                <h3>${l.icon} ${escapeHtml(l.title)}</h3>
                ${bodyHtml}
                ${formulaHtml}
                ${tableHtml}
                ${bulletsHtml}
                ${analogyHtml}
                ${codeHtml}
              </article>
            `;
          })
          .join("")}
      </div>

      <div class="card" style="margin-top: 18px;">
        <h3>🖼️ Galeria Visual do Material Original (clique para ampliar)</h3>
        <p style="margin: 0; color: var(--text-secondary); font-size: 0.9rem;">Diagramas e ilustrações reais extraídas de <code>${escapeHtml(mod.sourceTag)}</code>.</p>
        <div class="gallery-grid">
          ${mod.images
            .map(
              (img, idx) => `
              <button class="gallery-item" data-lightbox-mod="${mod.id}" data-lightbox-idx="${idx}">
                <div class="gallery-thumb">
                  <img src="${img.src}" alt="${escapeHtml(img.title)}" loading="lazy" />
                </div>
                <div class="gallery-meta">
                  <strong>${escapeHtml(img.title)}</strong>
                  <span>${escapeHtml(img.desc)}</span>
                </div>
              </button>
            `
            )
            .join("")}
        </div>
      </div>

      <div class="card" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
        <div>
          <strong>${ms.read ? "✅ Leitura concluída (+25 XP)!" : "Terminou de estudar o conteúdo teórico?"}</strong>
          <p style="margin:2px 0 0; font-size:0.88rem; color: var(--text-secondary);">Marque como concluída e avance para o Inglês Técnico ou a Prática Ativa.</p>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn ${ms.read ? "btn-success" : "btn-primary"}" id="markReadBtn">
            ${ms.read ? "✓ Leitura Concluída" : "Marcar leitura como concluída (+25 XP)"}
          </button>
          <button class="btn btn-secondary" data-tab="english">Ir para Inglês Técnico →</button>
        </div>
      </div>
    `;
  }

  /* ---------------- Tab 2: English Technical Cards ---------------- */
  function renderEnglishTab(mod) {
    return `
      <div class="callout callout-info">
        <div class="callout-title">🌎 Inglês Técnico sem Medo</div>
        <p>No mercado de IA e nas documentações de Python (TensorFlow, spaCy, Hugging Face), os conceitos aparecem em inglês. Tente ler cada frase abaixo em voz alta e clique em <strong>Ver tradução e contexto</strong> para conferir!</p>
      </div>

      <div style="display:flex; justify-content:flex-end; gap:8px; margin-bottom:14px;">
        <button class="btn btn-secondary btn-sm" id="revealAllCardsBtn">👁️ Revelar todas</button>
      </div>

      <div class="flashcards-grid">
        ${mod.englishCards
          .map(
            (card, i) => `
            <article class="flashcard" data-fc-idx="${i}">
              <span class="fc-term">${escapeHtml(card.term)}</span>
              <div class="fc-english">"${escapeHtml(card.en)}"</div>
              <div class="fc-reveal">
                <div class="fc-pt">🇧🇷 ${escapeHtml(card.pt)}</div>
                <div class="fc-ctx"><strong>Contexto:</strong> ${escapeHtml(card.context)}</div>
              </div>
              <div style="display:flex; gap:8px; margin-top:auto; padding-top:6px;">
                <button class="btn btn-secondary btn-sm fc-toggle-btn">Ver tradução e contexto</button>
                <button class="btn btn-secondary btn-sm fc-copy-btn" data-copy-text="${escapeHtml(card.en)}">📋 Copiar</button>
              </div>
            </article>
          `
          )
          .join("")}
      </div>

      <div style="margin-top:20px; text-align:right;">
        <button class="btn btn-primary" data-tab="practice">Avançar para Prática Ativa →</button>
      </div>
    `;
  }

  /* ---------------- Tab 3: Interactive Active Learning Labs ---------------- */
  function renderPracticeTab(mod, ms) {
    let html = "";

    if (mod.practice.type === "mod1") {
      const orderItems = getShuffledOrder(mod.practice.orderExercise.correctOrder, "mod1Order");
      html = `
        ${renderOrderWidget("mod1Order", mod.practice.orderExercise, orderItems)}
        ${renderMatcherWidget("mod1Match", mod.practice.matchExercise)}
        <div class="lab-panel">
          <span class="lab-badge">🔬 Laboratório Visual • Matriz de Confusão (MNIST)</span>
          <h3>Atividade 3: Compare o Impacto de Remover a 3ª Camada Conv2D</h3>
          <p style="color:var(--text-secondary); font-size:0.9rem;">Inspecione as duas matrizes reais do módulo (clique nas imagens para ampliar) e responda ao desafio abaixo.</p>
          <div class="cm-compare-grid">
            <div class="cm-card highlighted">
              <strong>Modelo Original (3 camadas Conv2D)</strong>
              <p style="margin:4px 0 0; font-size:0.83rem; color:var(--success); font-weight:700;">9.914 / 10.000 acertos (99,14% • 86 erros)</p>
              <img src="MeusIAmd/t2/imagens/21_matriz_confusao_original.jpg" alt="Matriz original 3 Conv2D" data-zoom-src="MeusIAmd/t2/imagens/21_matriz_confusao_original.jpg" data-zoom-title="Matriz de Confusão Original (3 Conv2D)" data-zoom-desc="Diagonal soma 9.914 acertos (86 erros). Dígito 9 com 993 acertos." />
              <small style="color:var(--text-muted);">Destaque: Dígito 9 teve <strong>993</strong> acertos.</small>
            </div>
            <div class="cm-card">
              <strong>Modelo Modificado (2 camadas Conv2D)</strong>
              <p style="margin:4px 0 0; font-size:0.83rem; color:var(--warning); font-weight:700;">9.882 / 10.000 acertos (98,82% • 118 erros)</p>
              <img src="MeusIAmd/t2/imagens/22_matriz_confusao_modificada.jpg" alt="Matriz modificada 2 Conv2D" data-zoom-src="MeusIAmd/t2/imagens/22_matriz_confusao_modificada.jpg" data-zoom-title="Matriz de Confusão Modificada (2 Conv2D)" data-zoom-desc="Diagonal soma 9.882 acertos (118 erros). Dígito 9 caiu para 968 acertos." />
              <small style="color:var(--text-muted);">Destaque: Dígito 9 caiu para <strong>968</strong> acertos (confundido com 5, 8 e 7).</small>
            </div>
          </div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-top:12px;">
            <label for="cmDigitSelect" style="font-weight:700; font-size:0.9rem;">Qual dígito sofreu a maior queda de acertos ao comentar a 3ª camada?</label>
            <select id="cmDigitSelect" class="matcher-select" style="max-width:200px;">
              <option value="">Selecione...</option>
              <option value="0">Dígito 0</option>
              <option value="4">Dígito 4</option>
              <option value="6">Dígito 6</option>
              <option value="9">Dígito 9</option>
            </select>
            <button class="btn btn-primary btn-sm" id="checkCmBtn">Verificar análise</button>
          </div>
          <div id="cmFeedback" style="margin-top:10px;"></div>
        </div>
      `;
    } else if (mod.practice.type === "mod2") {
      const { I, K, P, S } = labState.convInputs;
      const rawOut = (I - K + 2 * P) / S + 1;
      const outMsg =
        rawOut < 1
          ? `Kernel maior que a entrada (${rawOut.toFixed(1)}) — aumente I ou P`
          : Number.isInteger(rawOut)
            ? `Saída: ${rawOut} × ${rawOut}`
            : `Valor não inteiro (${rawOut.toFixed(2)}) — ajuste P ou S`;
      const hadamardSum = labState.hadamardPatch.reduce((acc, v, idx) => acc + v * labState.hadamardKernel[idx], 0);
      const terms = labState.hadamardPatch
        .map((v, idx) => `${v}×${labState.hadamardKernel[idx]}`)
        .join(" + ");

      html = `
        <div class="lab-panel">
          <span class="lab-badge">🧮 Simulador Interativo • Fórmula de Convolução</span>
          <h3>Atividade 1A: Calculadora de Dimensões O = (I - K + 2P)/S + 1</h3>
          <p style="color:var(--text-secondary); font-size:0.9rem;">Ajuste os hiperparâmetros ou clique nos presets da <strong>LeNet-5</strong> para ver como o tamanho do mapa de características encolhe camada a camada.</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <button class="btn btn-secondary btn-sm conv-preset" data-i="32" data-k="5" data-p="0" data-s="1">LeNet Conv1 (32→28)</button>
            <button class="btn btn-secondary btn-sm conv-preset" data-i="28" data-k="2" data-p="0" data-s="2">LeNet Pool1 (28→14)</button>
            <button class="btn btn-secondary btn-sm conv-preset" data-i="14" data-k="5" data-p="0" data-s="1">LeNet Conv2 (14→10)</button>
            <button class="btn btn-secondary btn-sm conv-preset" data-i="10" data-k="2" data-p="0" data-s="2">LeNet Pool2 (10→5)</button>
            <button class="btn btn-secondary btn-sm conv-preset" data-i="4" data-k="2" data-p="1" data-s="2">Exemplo t1 (4→3)</button>
          </div>
          <div class="sim-controls-grid">
            <div class="sim-control">
              <label>Entrada (I) <span id="valI">${I}</span></label>
              <input type="range" id="rangeI" min="4" max="64" step="1" value="${I}" />
            </div>
            <div class="sim-control">
              <label>Kernel (K) <span id="valK">${K}</span></label>
              <input type="range" id="rangeK" min="1" max="11" step="1" value="${K}" />
            </div>
            <div class="sim-control">
              <label>Padding (P) <span id="valP">${P}</span></label>
              <input type="range" id="rangeP" min="0" max="4" step="1" value="${P}" />
            </div>
            <div class="sim-control">
              <label>Stride (S) <span id="valS">${S}</span></label>
              <input type="range" id="rangeS" min="1" max="4" step="1" value="${S}" />
            </div>
          </div>
          <div class="conv-result-banner" id="convResultBanner">
            <div>Fórmula: O = (${I} - ${K} + 2×${P}) / ${S} + 1</div>
            <div class="big-val">${outMsg}</div>
          </div>
        </div>

        <div class="lab-panel">
          <span class="lab-badge">🔲 Simulador Interativo • Produto de Hadamard (Convolução 3×3)</span>
          <h3>Atividade 1B: Clique nos Pixels (0 ou 1) e Calcule o Mapa de Características</h3>
          <p style="color:var(--text-secondary); font-size:0.9rem;">Recriamos o diagrama de convolução do <code>t1</code> de forma interativa! Clique nas células da submatriz de entrada (esquerda) para alternar entre <code>0</code> e <code>1</code> e observe o cálculo ao vivo (o exemplo original resulta em <strong>25</strong>).</p>
          <div class="hadamard-wrap">
            <div>
              <div style="text-align:center; font-size:0.78rem; font-weight:700; margin-bottom:6px; color:var(--text-muted);">Submatriz de Entrada (clique!)</div>
              <div class="matrix-3x3" id="hadamardInputGrid">
                ${labState.hadamardPatch
                  .map((val, idx) => `<button class="matrix-cell clickable ${val ? "on" : ""}" data-cell-idx="${idx}">${val}</button>`)
                  .join("")}
              </div>
            </div>
            <div class="matrix-op">∗</div>
            <div>
              <div style="text-align:center; font-size:0.78rem; font-weight:700; margin-bottom:6px; color:var(--text-muted);">Kernel (Filtro 3×3)</div>
              <div class="matrix-3x3">
                ${labState.hadamardKernel.map((val) => `<div class="matrix-cell kernel">${val}</div>`).join("")}
              </div>
            </div>
            <div class="matrix-op">=</div>
            <div style="text-align:center;">
              <div style="font-size:0.78rem; font-weight:700; margin-bottom:6px; color:var(--text-muted);">Resultado</div>
              <div class="matrix-cell" id="hadamardTotal" style="width:74px; height:74px; font-size:1.5rem; background:var(--success-soft); color:var(--success); border-color:var(--success);">${hadamardSum}</div>
            </div>
          </div>
          <div class="formula-box" id="hadamardFormula">${terms} = ${hadamardSum}</div>
          <div style="text-align:right;">
            <button class="btn btn-secondary btn-sm" id="resetHadamardBtn">↺ Restaurar exemplo original (= 25)</button>
          </div>
        </div>

        ${renderMatcherWidget("mod2ArchMatch", mod.practice.archMatch)}
      `;
    } else if (mod.practice.type === "mod3") {
      html = `
        <div class="lab-panel">
          <span class="lab-badge">⌨️ Complete o Código Python de PLN</span>
          <h3>Atividade 1: Preencha as Lacunas (spaCy, Gensim e Transformers)</h3>
          <p style="color:var(--text-secondary); font-size:0.9rem;">Digite o termo exato em Python/inglês para completar cada roteiro prático do Módulo 3.</p>
          ${mod.practice.codeBlanks
            .map(
              (b) => `
              <div style="margin-bottom:14px;">
                <div style="font-size:0.87rem; font-weight:700; margin-bottom:4px;">${escapeHtml(b.label)}</div>
                <div class="code-fill-line">
                  ${escapeHtml(b.before)}<input type="text" class="code-blank-input" data-blank-id="${b.id}" data-answer="${escapeHtml(b.answer)}" placeholder="digite aqui..." autocomplete="off" spellcheck="false" />${escapeHtml(b.after)}
                </div>
                <small style="color:var(--text-muted);">${escapeHtml(b.hint)}</small>
              </div>
            `
            )
            .join("")}
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
            <button class="btn btn-primary btn-sm" id="checkBlanksBtn">Verificar códigos</button>
            <button class="btn btn-secondary btn-sm" id="fillBlanksBtn">👁️ Mostrar respostas</button>
          </div>
          <div id="blanksFeedback" style="margin-top:10px;"></div>
        </div>

        ${renderMatcherWidget("mod3FrameworkMatch", mod.practice.frameworkMatch)}
      `;
    } else if (mod.practice.type === "mod4") {
      const orderItems = getShuffledOrder(mod.practice.orderExercise.correctOrder, "mod4Order");
      const levels = Math.pow(2, labState.quantBits);
      const qVal = Math.round(labState.quantSample);
      const qErr = Math.abs(qVal - labState.quantSample);
      const p1 = labState.perpP1;
      const p2 = Number((1 - p1).toFixed(2));
      const entropy = -(p1 * Math.log2(p1) + p2 * Math.log2(p2));
      const perplexity = Math.pow(2, entropy);
      const invPerp = (1 / perplexity) * 100;

      html = `
        <div class="lab-panel">
          <span class="lab-badge">✂️ Simulador Ao Vivo • Pré-processamento & N-gramas</span>
          <h3>Atividade 1: Teste Tokenização, Stop Words e N-gramas em Português</h3>
          <p style="color:var(--text-secondary); font-size:0.9rem;">Digite qualquer frase ou teste os exemplos oficiais do Módulo 4 e veja o pré-processamento acontecer em tempo real.</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <button class="btn btn-secondary btn-sm nlp-preset" data-text="A inteligência artificial pode ser utilizada para reconhecer emoções">Exemplo 1 (Emoções)</button>
            <button class="btn btn-secondary btn-sm nlp-preset" data-text="Este é um texto de exemplo">Exemplo 2 (N-gramas)</button>
            <button class="btn btn-secondary btn-sm nlp-preset" data-text="Olá isto é um teste de voz em Python">Exemplo 3 (PyCharm)</button>
          </div>
          <div class="search-bar" style="margin-bottom:12px;">
            <input type="text" id="nlpLiveInput" class="text-input" value="${escapeHtml(labState.nlpText)}" placeholder="Digite uma frase em português..." />
            <select id="nlpNSelect" class="matcher-select" style="max-width:150px;">
              <option value="1" ${labState.nlpN === 1 ? "selected" : ""}>N = 1 (Unigrama)</option>
              <option value="2" ${labState.nlpN === 2 ? "selected" : ""}>N = 2 (Bigrama)</option>
              <option value="3" ${labState.nlpN === 3 ? "selected" : ""}>N = 3 (Trigrama)</option>
            </select>
          </div>
          <div id="nlpLiveOutput">${computeNlpPreviewHtml(labState.nlpText, labState.nlpN)}</div>
        </div>

        <div class="lab-panel">
          <span class="lab-badge">🎚️ Laboratório Matemático • Quantização & Perplexidade</span>
          <h3>Atividade 2: Experimente Resolução (Bits), Erro de Quantização e Perplexidade</h3>
          <div class="cm-compare-grid">
            <div class="cm-card">
              <strong>1. Quantizador Escalar (CAD)</strong>
              <div class="sim-control" style="margin-top:10px;">
                <label>Resolução em bits (N) <span id="valBits">${labState.quantBits} bits</span></label>
                <input type="range" id="rangeBits" min="1" max="8" step="1" value="${labState.quantBits}" />
                <small style="color:var(--primary); font-weight:700;" id="levelsOut">2^${labState.quantBits} = ${levels} níveis discretos</small>
              </div>
              <div class="sim-control" style="margin-top:10px;">
                <label>Valor da Amostra(t) <span id="valSample">${labState.quantSample.toFixed(1)}</span></label>
                <input type="range" id="rangeSample" min="0" max="7" step="0.1" value="${labState.quantSample}" />
              </div>
              <div class="formula-box" id="quantErrBox">
                Quantizado = ${qVal} | erro_t = |${qVal} - ${labState.quantSample.toFixed(1)}| = <strong>${qErr.toFixed(2)}</strong>
              </div>
            </div>

            <div class="cm-card">
              <strong>2. Perplexidade do Modelo de Linguagem</strong>
              <p style="font-size:0.83rem; color:var(--text-secondary); margin:6px 0 10px;">Quanto maior a certeza (p₁ perto de 0,99), menor a perplexidade! Exemplo oficial: p₁ = 0,80 e p₂ = 0,20.</p>
              <div class="sim-control">
                <label>Probabilidade p₁ / p₂ <span id="valPerpP">${p1.toFixed(2)} / ${p2.toFixed(2)}</span></label>
                <input type="range" id="rangePerp" min="0.50" max="0.99" step="0.01" value="${p1}" />
              </div>
              <div class="formula-box" id="perpBox">
                Perplexidade = <strong>${perplexity.toFixed(4)}</strong><br/>
                Prob. média de acerto (1/perp) = <strong>${invPerp.toFixed(2)}%</strong>
              </div>
            </div>
          </div>
        </div>

        ${renderOrderWidget("mod4Order", mod.practice.orderExercise, orderItems)}
      `;
    }

    return `
      ${html}
      <div class="card" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
        <div>
          <strong>${ms.practiceDone ? "✅ Prática Ativa concluída (+35 XP)!" : "Concluiu os laboratórios práticos deste módulo?"}</strong>
          <p style="margin:2px 0 0; font-size:0.88rem; color:var(--text-secondary);">Completar as verificações marca automaticamente, ou confirme abaixo quando terminar de explorar.</p>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn ${ms.practiceDone ? "btn-success" : "btn-primary"}" id="markPracticeBtn">
            ${ms.practiceDone ? "✓ Prática Concluída" : "Concluir Prática Ativa (+35 XP)"}
          </button>
          <button class="btn btn-secondary" data-tab="quiz">Ir para o Quiz →</button>
        </div>
      </div>
    `;
  }

  function computeNlpPreviewHtml(text, n) {
    const clean = text.trim();
    const rawTokens = clean ? clean.replace(/[.,!?;:()"]/g, "").split(/\s+/).filter(Boolean) : [];
    const filteredTokens = rawTokens.filter((t) => !PT_STOP_WORDS.has(t.toLowerCase()));
    const ngrams = [];
    for (let i = 0; i <= rawTokens.length - n; i++) {
      ngrams.push(`(${rawTokens.slice(i, i + n).map((w) => `'${w}'`).join(", ")})`);
    }
    return `
      <div style="display:grid; gap:12px;">
        <div>
          <strong style="font-size:0.84rem;">1. Tokenização (${rawTokens.length} tokens):</strong>
          <div class="chips-wrap">${rawTokens.map((t) => `<span class="token-chip">"${escapeHtml(t)}"</span>`).join("") || "<small>Digite algo...</small>"}</div>
        </div>
        <div>
          <strong style="font-size:0.84rem;">2. Remoção de Stop Words (${filteredTokens.length} termos significativos):</strong>
          <div class="chips-wrap">
            ${rawTokens
              .map((t) =>
                PT_STOP_WORDS.has(t.toLowerCase())
                  ? `<span class="token-chip removed" title="Stop word removida">${escapeHtml(t)}</span>`
                  : `<span class="token-chip">${escapeHtml(t)}</span>`
              )
              .join("")}
          </div>
        </div>
        <div>
          <strong style="font-size:0.84rem;">3. N-gramas com N = ${n} (${ngrams.length} grupos):</strong>
          <div class="chips-wrap">${ngrams.map((g) => `<span class="token-chip ngram">${escapeHtml(g)}</span>`).join("") || `<small>A frase precisa de pelo menos ${n} palavras.</small>`}</div>
        </div>
      </div>
    `;
  }

  function renderOrderWidget(key, exercise, items) {
    return `
      <div class="lab-panel" data-order-key="${key}">
        <span class="lab-badge">↕️ Exercício de Ordenação</span>
        <h3>${escapeHtml(exercise.title)}</h3>
        <p style="color:var(--text-secondary); font-size:0.9rem;">${escapeHtml(exercise.instructions)}</p>
        <div class="order-list" id="orderList_${key}">
          ${items
            .map(
              (item, idx) => `
              <div class="order-item" data-idx="${idx}">
                <span class="order-index">${idx + 1}</span>
                <span class="order-text">${escapeHtml(item.text)}</span>
                <div class="order-controls">
                  <button class="order-btn" data-move-order="${key}" data-idx="${idx}" data-dir="-1" ${idx === 0 ? "disabled" : ""} aria-label="Mover para cima">↑</button>
                  <button class="order-btn" data-move-order="${key}" data-idx="${idx}" data-dir="1" ${idx === items.length - 1 ? "disabled" : ""} aria-label="Mover para baixo">↓</button>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" data-check-order="${key}">Verificar ordem</button>
          <button class="btn btn-secondary btn-sm" data-solve-order="${key}">👁️ Ver ordem correta</button>
        </div>
        <div id="orderFeedback_${key}" style="margin-top:10px;"></div>
      </div>
    `;
  }

  function renderMatcherWidget(key, exercise) {
    return `
      <div class="lab-panel" data-match-key="${key}">
        <span class="lab-badge">🔗 Exercício de Associação</span>
        <h3>${escapeHtml(exercise.title)}</h3>
        <p style="color:var(--text-secondary); font-size:0.9rem;">${escapeHtml(exercise.instructions)}</p>
        <div class="matcher-list" id="matcherList_${key}">
          ${exercise.items
            .map(
              (item, idx) => `
              <div class="matcher-row" data-row-idx="${idx}">
                <div style="font-size:0.9rem; font-weight:600;">${escapeHtml(item.prompt)}</div>
                <select class="matcher-select" data-answer="${escapeHtml(item.answer)}">
                  <option value="">Escolha uma opção...</option>
                  ${exercise.options.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join("")}
                </select>
              </div>
            `
            )
            .join("")}
        </div>
        <button class="btn btn-primary btn-sm" data-check-match="${key}">Verificar associações</button>
        <div id="matchFeedback_${key}" style="margin-top:10px;"></div>
      </div>
    `;
  }

  /* ---------------- Tab 4: Quiz ---------------- */
  function renderQuizTab(mod, ms) {
    const p = state.progress[mod.id];
    const letters = ["A", "B", "C", "D"];

    return `
      <div class="callout callout-info" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
        <div>
          <div class="callout-title">📝 Quiz de Fixação — ${mod.quiz.length} Questões</div>
          <p>Cada resposta gera feedback imediato explicando o porquê. Cada acerto vale <strong>+10 XP</strong>.</p>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <strong>Pontuação: ${ms.quizCorrect}/${ms.quizTotal}</strong>
          ${Object.keys(p.quizAnswers || {}).length > 0 ? `<button class="btn btn-secondary btn-sm" id="retryQuizBtn">↺ Refazer Quiz</button>` : ""}
        </div>
      </div>

      ${mod.quiz
        .map((q, qIdx) => {
          const chosen = p.quizAnswers ? p.quizAnswers[qIdx] : undefined;
          const answered = chosen !== undefined;
          const isCorrect = chosen === q.answer;

          return `
            <article class="quiz-question-card">
              <div class="quiz-q-header">
                <span>Questão ${qIdx + 1} de ${mod.quiz.length}</span>
                <span>${answered ? (isCorrect ? "✅ Correta (+10 XP)" : "❌ Revise o conceito") : "Aguardando resposta"}</span>
              </div>
              <p class="quiz-q-text">${formatEscaped(q.q)}</p>
              <div class="quiz-options">
                ${q.options
                  .map((opt, optIdx) => {
                    let cls = "";
                    if (answered) {
                      if (optIdx === chosen && isCorrect) cls = "selected-correct";
                      else if (optIdx === chosen && !isCorrect) cls = "selected-wrong";
                      else if (optIdx === q.answer) cls = "reveal-correct";
                    }
                    return `
                      <button class="quiz-option ${cls}" data-quiz-q="${qIdx}" data-quiz-opt="${optIdx}" ${answered ? "disabled" : ""}>
                        <span class="opt-letter">${letters[optIdx]}</span>
                        <span>${formatEscaped(opt)}</span>
                      </button>
                    `;
                  })
                  .join("")}
              </div>
              ${
                answered
                  ? `<div class="quiz-feedback ${isCorrect ? "correct" : "wrong"}">
                       <strong>${isCorrect ? "Mandou bem! " : `Resposta correta: ${letters[q.answer]}. `}</strong>
                       ${formatEscaped(q.explanation)}
                     </div>`
                  : ""
              }
            </article>
          `;
        })
        .join("")}

      <div style="margin-top:20px; text-align:right;">
        <button class="btn btn-primary" data-tab="simulation">Avançar para Simulação & Lacunas →</button>
      </div>
    `;
  }

  /* ---------------- Tab 5: Simulation & Module Gaps ---------------- */
  function renderSimulationTab(mod, ms) {
    const p = state.progress[mod.id];
    const sim = mod.simulation;
    const choicesMap = p.simChoices || {};
    const answeredSteps = Object.keys(choicesMap).length;
    const bestCount = sim.steps.reduce((acc, st, i) => {
      const cIdx = choicesMap[i];
      return acc + (cIdx !== undefined && st.choices[cIdx].quality === "best" ? 1 : 0);
    }, 0);

    return `
      <div class="sim-header-card">
        <span class="module-tag">🎭 Roleplay de Decisão • +40 XP</span>
        <h3>Papel: ${escapeHtml(sim.role)}</h3>
        <p>${escapeHtml(sim.scenario)}</p>
      </div>

      ${sim.steps
        .map((step, sIdx) => {
          const chosenIdx = choicesMap[sIdx];
          const answered = chosenIdx !== undefined;
          const chosenObj = answered ? step.choices[chosenIdx] : null;
          const qualityLabel = {
            best: "✅ Melhor decisão técnica",
            suboptimal: "⚠️ Solução parcial",
            bad: "❌ Alto risco / inadequada"
          };

          return `
            <article class="sim-step-card">
              <strong>${escapeHtml(step.prompt)}</strong>
              <div>
                ${step.choices
                  .map((ch, cIdx) => {
                    const cls = answered && cIdx === chosenIdx ? ch.quality : "";
                    return `
                      <button class="sim-choice-btn ${cls}" data-sim-step="${sIdx}" data-sim-choice="${cIdx}">
                        <strong>${String.fromCharCode(65 + cIdx)})</strong> ${formatEscaped(ch.text)}
                      </button>
                    `;
                  })
                  .join("")}
              </div>
              ${
                answered
                  ? `<div class="quiz-feedback ${chosenObj.quality === "best" ? "correct" : "wrong"}" style="margin-top:12px;">
                       <strong>${qualityLabel[chosenObj.quality]}:</strong> ${formatEscaped(chosenObj.feedback)}
                     </div>`
                  : ""
              }
            </article>
          `;
        })
        .join("")}

      ${
        answeredSteps === sim.steps.length
          ? `<div class="callout callout-tip" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
               <div>
                 <div class="callout-title">🎉 Simulação Concluída! (${bestCount}/${sim.steps.length} decisões ótimas • +40 XP)</div>
                 <p>Você pode clicar em outras opções acima para testar diferentes consequências ou revisar as lacunas abaixo.</p>
               </div>
               <button class="btn btn-secondary btn-sm" id="resetSimBtn">↺ Reiniciar simulação</button>
             </div>`
          : ""
      }

      <div class="card" style="margin-top:22px;">
        <h3>🔍 Análise de Lacunas deste Módulo (${escapeHtml(mod.sourceTag)})</h3>
        <p style="color:var(--text-secondary); font-size:0.9rem; margin-bottom:14px;">
          Pontos importantes para iniciantes que ficaram ausentes, superficiais ou inconsistentes no arquivo Markdown original (sem inventar fatos fora das fontes):
        </p>
        <div class="gap-list">
          ${mod.gaps
            .map((g) => `<div class="gap-item"><strong>${formatEscaped(g.title)}</strong><p>${formatEscaped(g.detail)}</p></div>`)
            .join("")}
        </div>
      </div>
    `;
  }

  /* ---------------- Glossary View ---------------- */
  function renderGlossary() {
    setBreadcrumb("Glossário Bilíngue PT ↔ EN");
    const allCards = [];
    DATA.modules.forEach((m) => {
      m.englishCards.forEach((c) => allCards.push({ ...c, modId: m.id, modLabel: `M${m.number}: ${m.shortTitle}` }));
    });

    const q = labState.glossaryQuery.trim().toLowerCase();
    const filtered = allCards.filter((c) => {
      const modMatch = labState.glossaryModule === "all" || c.modId === labState.glossaryModule;
      const textMatch =
        !q ||
        c.term.toLowerCase().includes(q) ||
        c.en.toLowerCase().includes(q) ||
        c.pt.toLowerCase().includes(q) ||
        c.context.toLowerCase().includes(q);
      return modMatch && textMatch;
    });

    return `
      <div class="section-header">
        <div>
          <h2>🌎 Glossário Técnico Bilíngue (PT ↔ EN)</h2>
          <p>Todos os 20 termos e frases profissionais em inglês extraídos dos 4 módulos com tradução e contexto de uso.</p>
        </div>
      </div>

      <div class="search-bar">
        <input type="search" id="glossarySearch" class="text-input" value="${escapeHtml(labState.glossaryQuery)}" placeholder="Buscar termo em inglês ou português (ex.: Dropout, Attention, Perplexity)..." />
        <select id="glossaryModFilter" class="matcher-select" style="max-width:260px;">
          <option value="all" ${labState.glossaryModule === "all" ? "selected" : ""}>Todos os módulos</option>
          ${DATA.modules
            .map((m) => `<option value="${m.id}" ${labState.glossaryModule === m.id ? "selected" : ""}>Módulo ${m.number}: ${escapeHtml(m.shortTitle)}</option>`)
            .join("")}
        </select>
      </div>

      <div class="flashcards-grid">
        ${
          filtered.length
            ? filtered
                .map(
                  (c) => `
                  <article class="flashcard revealed">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                      <span class="fc-term">${escapeHtml(c.term)}</span>
                      <small style="color:var(--text-muted); font-weight:700;">${escapeHtml(c.modLabel)}</small>
                    </div>
                    <div class="fc-english">"${escapeHtml(c.en)}"</div>
                    <div class="fc-reveal" style="display:block;">
                      <div class="fc-pt">🇧🇷 ${escapeHtml(c.pt)}</div>
                      <div class="fc-ctx"><strong>Contexto:</strong> ${escapeHtml(c.context)}</div>
                    </div>
                    <button class="btn btn-secondary btn-sm fc-copy-btn" data-copy-text="${escapeHtml(c.en)}" style="align-self:flex-start;">📋 Copiar frase em inglês</button>
                  </article>
                `
                )
                .join("")
            : `<div class="card"><p style="margin:0;">Nenhum termo encontrado para "<strong>${escapeHtml(labState.glossaryQuery)}</strong>".</p></div>`
        }
      </div>
    `;
  }

  /* ---------------- Consolidated Gaps View ---------------- */
  function renderGaps() {
    setBreadcrumb("Análise Consolidada de Lacunas");
    return `
      <div class="section-header">
        <div>
          <h2>🔍 Análise de Lacunas dos Materiais Originais</h2>
          <p>Mapeamento transparente do que ficou ausente, superficial ou inconsistente nos 4 arquivos Markdown (<code>t1</code> a <code>t4</code>), ajudando brasileiros iniciantes a planejar estudos complementares.</p>
        </div>
      </div>

      <div class="card">
        <h3>🧭 7 Lacunas Transversais (Visão Geral do Curso)</h3>
        <div class="gap-list">
          ${DATA.consolidatedGaps
            .map((g) => `<div class="gap-item"><strong>${formatEscaped(g.title)}</strong><p>${formatEscaped(g.detail)}</p></div>`)
            .join("")}
        </div>
      </div>

      ${DATA.modules
        .map(
          (m) => `
          <div class="card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
              <h3 style="margin:0;">${m.icon} Módulo ${m.number}: ${escapeHtml(m.shortTitle)} <span class="source-chip">${escapeHtml(m.sourceTag)}</span></h3>
              <button class="btn btn-secondary btn-sm" data-view="${m.id}">Abrir módulo →</button>
            </div>
            <div class="gap-list">
              ${m.gaps
                .map((g) => `<div class="gap-item"><strong>${formatEscaped(g.title)}</strong><p>${formatEscaped(g.detail)}</p></div>`)
                .join("")}
            </div>
          </div>
        `
        )
        .join("")}
    `;
  }

  /* ---------------- Main Render & Event Wiring ---------------- */
  function render() {
    applyTheme();
    renderSidebar();

    const main = document.getElementById("appMain");
    if (state.view === "home") {
      main.innerHTML = renderHome();
    } else if (state.view === "glossary") {
      main.innerHTML = renderGlossary();
    } else if (state.view === "gaps") {
      main.innerHTML = renderGaps();
    } else {
      const mod = DATA.modules.find((m) => m.id === state.view) || DATA.modules[0];
      main.innerHTML = renderModule(mod);
    }

    bindDynamicEvents();
  }

  function markPracticeComplete(modId) {
    if (!state.progress[modId].practiceDone) {
      state.progress[modId].practiceDone = true;
      saveState();
      renderSidebar();
      showToast("🎉 Prática Ativa concluída! +35 XP");
    }
  }

  function bindDynamicEvents() {
    const main = document.getElementById("appMain");

    // Navigation buttons inside main
    main.querySelectorAll("[data-view]").forEach((el) => {
      el.addEventListener("click", () => navigateTo(el.getAttribute("data-view")));
    });

    // Module tab switches
    main.querySelectorAll("[data-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        if (state.view.startsWith("mod")) {
          state.activeTabs[state.view] = el.getAttribute("data-tab");
          saveState();
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });

    // Copy code snippets
    main.querySelectorAll("[data-copy-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lessonId = btn.getAttribute("data-copy-code");
        const mod = DATA.modules.find((m) => m.id === state.view);
        const lesson = mod && mod.lessons.find((l) => l.id === lessonId);
        if (lesson && lesson.code) {
          copyToClipboard(lesson.code.snippet, "Código Python copiado!");
        }
      });
    });

    // Lightbox gallery
    main.querySelectorAll("[data-lightbox-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mod = DATA.modules.find((m) => m.id === btn.getAttribute("data-lightbox-mod"));
        const idx = Number(btn.getAttribute("data-lightbox-idx"));
        if (mod && mod.images[idx]) {
          const im = mod.images[idx];
          openLightbox(im.src, im.title, im.desc);
        }
      });
    });

    main.querySelectorAll("[data-zoom-src]").forEach((img) => {
      img.addEventListener("click", () => {
        openLightbox(
          img.getAttribute("data-zoom-src"),
          img.getAttribute("data-zoom-title"),
          img.getAttribute("data-zoom-desc")
        );
      });
    });

    // Mark Reading Complete
    const markReadBtn = document.getElementById("markReadBtn");
    if (markReadBtn) {
      markReadBtn.addEventListener("click", () => {
        state.progress[state.view].read = true;
        saveState();
        showToast("✅ Leitura marcada como concluída! +25 XP");
        render();
      });
    }

    // Mark Practice Complete
    const markPracticeBtn = document.getElementById("markPracticeBtn");
    if (markPracticeBtn) {
      markPracticeBtn.addEventListener("click", () => {
        state.progress[state.view].practiceDone = true;
        saveState();
        showToast("✅ Prática Ativa marcada como concluída! +35 XP");
        render();
      });
    }

    // English Flashcards
    main.querySelectorAll(".fc-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".flashcard");
        card.classList.toggle("revealed");
        btn.textContent = card.classList.contains("revealed") ? "Ocultar tradução" : "Ver tradução e contexto";
      });
    });

    const revealAllBtn = document.getElementById("revealAllCardsBtn");
    if (revealAllBtn) {
      revealAllBtn.addEventListener("click", () => {
        main.querySelectorAll(".flashcard").forEach((card) => {
          card.classList.add("revealed");
          const b = card.querySelector(".fc-toggle-btn");
          if (b) b.textContent = "Ocultar tradução";
        });
      });
    }

    main.querySelectorAll(".fc-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyToClipboard(btn.getAttribute("data-copy-text"), "Frase em inglês copiada!");
      });
    });

    // Order Exercise Controls
    main.querySelectorAll("[data-move-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-move-order");
        const idx = Number(btn.getAttribute("data-idx"));
        const dir = Number(btn.getAttribute("data-dir"));
        const arr = labState[key];
        const target = idx + dir;
        if (arr && target >= 0 && target < arr.length) {
          [arr[idx], arr[target]] = [arr[target], arr[idx]];
          render();
        }
      });
    });

    main.querySelectorAll("[data-check-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-check-order");
        const arr = labState[key];
        const listEl = document.getElementById(`orderList_${key}`);
        let correctCount = 0;
        listEl.querySelectorAll(".order-item").forEach((row, idx) => {
          const ok = arr[idx].correctIdx === idx;
          row.classList.toggle("correct", ok);
          row.classList.toggle("wrong", !ok);
          if (ok) correctCount++;
        });
        const fb = document.getElementById(`orderFeedback_${key}`);
        if (correctCount === arr.length) {
          fb.innerHTML = `<div class="quiz-feedback correct"><strong>Perfeito!</strong> Todas as ${arr.length} etapas estão na sequência exata.</div>`;
          markPracticeComplete(state.view);
        } else {
          fb.innerHTML = `<div class="quiz-feedback wrong"><strong>${correctCount}/${arr.length} etapas na posição correta.</strong> Ajuste os itens em vermelho usando ↑ e ↓.</div>`;
        }
      });
    });

    main.querySelectorAll("[data-solve-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-solve-order");
        labState[key].sort((a, b) => a.correctIdx - b.correctIdx);
        render();
        showToast("Ordem correta exibida!");
      });
    });

    // Matcher Exercise Controls
    main.querySelectorAll("[data-check-match]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-check-match");
        const listEl = document.getElementById(`matcherList_${key}`);
        const rows = listEl.querySelectorAll(".matcher-row");
        let correct = 0;
        rows.forEach((row) => {
          const sel = row.querySelector("select");
          const ok = sel.value === sel.getAttribute("data-answer");
          row.classList.toggle("correct", ok);
          row.classList.toggle("wrong", !ok);
          if (ok) correct++;
        });
        const fb = document.getElementById(`matchFeedback_${key}`);
        if (correct === rows.length) {
          fb.innerHTML = `<div class="quiz-feedback correct"><strong>Excelente!</strong> Você acertou todas as ${rows.length} associações.</div>`;
          markPracticeComplete(state.view);
        } else {
          fb.innerHTML = `<div class="quiz-feedback wrong"><strong>${correct}/${rows.length} corretas.</strong> Revise os itens destacados em vermelho.</div>`;
        }
      });
    });

    // Mod 1 Confusion Matrix Challenge
    const checkCmBtn = document.getElementById("checkCmBtn");
    if (checkCmBtn) {
      checkCmBtn.addEventListener("click", () => {
        const val = document.getElementById("cmDigitSelect").value;
        const fb = document.getElementById("cmFeedback");
        if (val === "9") {
          fb.innerHTML = `<div class="quiz-feedback correct"><strong>Exato!</strong> O dígito <strong>9</strong> caiu de 993 para 968 acertos (-25 acertos) quando removemos a 3ª camada Conv2D, sendo confundido principalmente com 5 (10x), 8 (9x) e 7 (8x).</div>`;
          markPracticeComplete("mod1");
        } else {
          fb.innerHTML = `<div class="quiz-feedback wrong">Olhe a última linha (Classe Verdadeira = 9) nas duas matrizes: no modelo original são 993 acertos e no modificado apenas 968!</div>`;
        }
      });
    }

    // Mod 2 Convolution Simulator
    const updateConvUI = () => {
      const { I, K, P, S } = labState.convInputs;
      document.getElementById("valI").textContent = I;
      document.getElementById("valK").textContent = K;
      document.getElementById("valP").textContent = P;
      document.getElementById("valS").textContent = S;
      const rawOut = (I - K + 2 * P) / S + 1;
      const outMsg =
        rawOut < 1
          ? `Kernel maior que a entrada (${rawOut.toFixed(1)}) — aumente I ou P`
          : Number.isInteger(rawOut)
            ? `Saída: ${rawOut} × ${rawOut}`
            : `Valor não inteiro (${rawOut.toFixed(2)}) — ajuste P ou S`;
      document.getElementById("convResultBanner").innerHTML = `
        <div>Fórmula: O = (${I} - ${K} + 2×${P}) / ${S} + 1</div>
        <div class="big-val">${outMsg}</div>
      `;
    };

    ["I", "K", "P", "S"].forEach((param) => {
      const slider = document.getElementById(`range${param}`);
      if (slider) {
        slider.addEventListener("input", () => {
          labState.convInputs[param] = Number(slider.value);
          updateConvUI();
        });
      }
    });

    main.querySelectorAll(".conv-preset").forEach((btn) => {
      btn.addEventListener("click", () => {
        labState.convInputs = {
          I: Number(btn.getAttribute("data-i")),
          K: Number(btn.getAttribute("data-k")),
          P: Number(btn.getAttribute("data-p")),
          S: Number(btn.getAttribute("data-s"))
        };
        render();
      });
    });

    // Mod 2 Hadamard 3x3 Interactive Grid
    main.querySelectorAll("[data-cell-idx]").forEach((cell) => {
      cell.addEventListener("click", () => {
        const idx = Number(cell.getAttribute("data-cell-idx"));
        labState.hadamardPatch[idx] = labState.hadamardPatch[idx] ? 0 : 1;
        cell.textContent = labState.hadamardPatch[idx];
        cell.classList.toggle("on", Boolean(labState.hadamardPatch[idx]));
        const sum = labState.hadamardPatch.reduce((a, v, i) => a + v * labState.hadamardKernel[i], 0);
        const terms = labState.hadamardPatch.map((v, i) => `${v}×${labState.hadamardKernel[i]}`).join(" + ");
        document.getElementById("hadamardTotal").textContent = sum;
        document.getElementById("hadamardFormula").textContent = `${terms} = ${sum}`;
      });
    });

    const resetHadamardBtn = document.getElementById("resetHadamardBtn");
    if (resetHadamardBtn) {
      resetHadamardBtn.addEventListener("click", () => {
        labState.hadamardPatch = [1, 0, 0, 1, 1, 1, 0, 0, 1];
        render();
      });
    }

    // Mod 3 Fill-in-the-blanks
    const checkBlanksBtn = document.getElementById("checkBlanksBtn");
    if (checkBlanksBtn) {
      checkBlanksBtn.addEventListener("click", () => {
        const inputs = main.querySelectorAll(".code-blank-input");
        let okCount = 0;
        inputs.forEach((inp) => {
          const val = inp.value.trim();
          const ans = inp.getAttribute("data-answer");
          const ok = val === ans;
          inp.classList.toggle("correct", ok);
          inp.classList.toggle("wrong", !ok);
          if (ok) okCount++;
        });
        const fb = document.getElementById("blanksFeedback");
        if (okCount === inputs.length) {
          fb.innerHTML = `<div class="quiz-feedback correct"><strong>Show de bola!</strong> Todos os ${inputs.length} trechos Python estão corretos!</div>`;
          markPracticeComplete("mod3");
        } else {
          fb.innerHTML = `<div class="quiz-feedback wrong"><strong>${okCount}/${inputs.length} corretos.</strong> Verifique a grafia exata nas dicas (maiúsculas/underline contam em Python!).</div>`;
        }
      });
    }

    const fillBlanksBtn = document.getElementById("fillBlanksBtn");
    if (fillBlanksBtn) {
      fillBlanksBtn.addEventListener("click", () => {
        main.querySelectorAll(".code-blank-input").forEach((inp) => {
          inp.value = inp.getAttribute("data-answer");
          inp.classList.add("correct");
          inp.classList.remove("wrong");
        });
      });
    }

    // Mod 4 Live NLP & N-Gram Simulator
    const nlpInput = document.getElementById("nlpLiveInput");
    const nlpNSelect = document.getElementById("nlpNSelect");
    if (nlpInput && nlpNSelect) {
      const updateNlp = () => {
        labState.nlpText = nlpInput.value;
        labState.nlpN = Number(nlpNSelect.value);
        document.getElementById("nlpLiveOutput").innerHTML = computeNlpPreviewHtml(labState.nlpText, labState.nlpN);
      };
      nlpInput.addEventListener("input", updateNlp);
      nlpNSelect.addEventListener("change", updateNlp);
      main.querySelectorAll(".nlp-preset").forEach((b) => {
        b.addEventListener("click", () => {
          nlpInput.value = b.getAttribute("data-text");
          updateNlp();
        });
      });
    }

    // Mod 4 Quantization & Perplexity Live Sliders
    const rangeBits = document.getElementById("rangeBits");
    const rangeSample = document.getElementById("rangeSample");
    if (rangeBits && rangeSample) {
      const updateQuant = () => {
        labState.quantBits = Number(rangeBits.value);
        labState.quantSample = Number(rangeSample.value);
        const lv = Math.pow(2, labState.quantBits);
        const qv = Math.round(labState.quantSample);
        const err = Math.abs(qv - labState.quantSample);
        document.getElementById("valBits").textContent = `${labState.quantBits} bits`;
        document.getElementById("levelsOut").textContent = `2^${labState.quantBits} = ${lv} níveis discretos`;
        document.getElementById("valSample").textContent = labState.quantSample.toFixed(1);
        document.getElementById("quantErrBox").innerHTML =
          `Quantizado = ${qv} | erro_t = |${qv} - ${labState.quantSample.toFixed(1)}| = <strong>${err.toFixed(2)}</strong>`;
      };
      rangeBits.addEventListener("input", updateQuant);
      rangeSample.addEventListener("input", updateQuant);
    }

    const rangePerp = document.getElementById("rangePerp");
    if (rangePerp) {
      rangePerp.addEventListener("input", () => {
        labState.perpP1 = Number(rangePerp.value);
        const p1 = labState.perpP1;
        const p2 = Number((1 - p1).toFixed(2));
        const ent = -(p1 * Math.log2(p1) + p2 * Math.log2(p2));
        const perp = Math.pow(2, ent);
        const inv = (1 / perp) * 100;
        document.getElementById("valPerpP").textContent = `${p1.toFixed(2)} / ${p2.toFixed(2)}`;
        document.getElementById("perpBox").innerHTML =
          `Perplexidade = <strong>${perp.toFixed(4)}</strong><br/>Prob. média de acerto (1/perp) = <strong>${inv.toFixed(2)}%</strong>`;
      });
    }

    // Quiz Answer Buttons
    main.querySelectorAll("[data-quiz-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.getAttribute("data-quiz-q"));
        const optIdx = Number(btn.getAttribute("data-quiz-opt"));
        const mod = DATA.modules.find((m) => m.id === state.view);
        if (!mod) return;
        state.progress[mod.id].quizAnswers[qIdx] = optIdx;
        saveState();
        if (optIdx === mod.quiz[qIdx].answer) {
          showToast("✅ Resposta correta! +10 XP");
        } else {
          showToast("❌ Leia a explicação para fixar o conceito.");
        }
        render();
      });
    });

    const retryQuizBtn = document.getElementById("retryQuizBtn");
    if (retryQuizBtn) {
      retryQuizBtn.addEventListener("click", () => {
        state.progress[state.view].quizAnswers = {};
        saveState();
        showToast("Quiz reiniciado!");
        render();
      });
    }

    // Simulation Choice Buttons
    main.querySelectorAll("[data-sim-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sIdx = Number(btn.getAttribute("data-sim-step"));
        const cIdx = Number(btn.getAttribute("data-sim-choice"));
        const mod = DATA.modules.find((m) => m.id === state.view);
        if (!mod) return;
        const wasDone = state.progress[mod.id].simDone;
        state.progress[mod.id].simChoices[sIdx] = cIdx;
        if (Object.keys(state.progress[mod.id].simChoices).length === mod.simulation.steps.length) {
          state.progress[mod.id].simDone = true;
          if (!wasDone) showToast("🎭 Simulação concluída! +40 XP");
        }
        saveState();
        render();
      });
    });

    const resetSimBtn = document.getElementById("resetSimBtn");
    if (resetSimBtn) {
      resetSimBtn.addEventListener("click", () => {
        state.progress[state.view].simChoices = {};
        state.progress[state.view].simDone = false;
        saveState();
        showToast("Simulação reiniciada!");
        render();
      });
    }

    // Glossary Search & Filter
    const glossarySearch = document.getElementById("glossarySearch");
    if (glossarySearch) {
      glossarySearch.addEventListener("input", () => {
        labState.glossaryQuery = glossarySearch.value;
        const pos = glossarySearch.selectionStart;
        render();
        const fresh = document.getElementById("glossarySearch");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      });
    }

    const glossaryModFilter = document.getElementById("glossaryModFilter");
    if (glossaryModFilter) {
      glossaryModFilter.addEventListener("change", () => {
        labState.glossaryModule = glossaryModFilter.value;
        render();
      });
    }
  }

  /* ---------------- Static Shell Listeners ---------------- */
  function initShell() {
    // Sidebar clicks (event delegation)
    document.getElementById("sidebar").addEventListener("click", (e) => {
      const target = e.target.closest("[data-view]");
      if (target) navigateTo(target.getAttribute("data-view"));
    });

    // Mobile drawer
    document.getElementById("openSidebarBtn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebarOverlay").classList.add("open");
    });
    document.getElementById("closeSidebarBtn").addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebarOverlay").addEventListener("click", closeMobileSidebar);

    // Theme toggle
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
      showToast(state.theme === "dark" ? "🌙 Modo escuro ativado" : "☀️ Modo claro ativado");
    });

    // Reset progress
    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (confirm("Deseja realmente reiniciar todo o seu progresso, XP e respostas salvas?")) {
        state.progress = createDefaultProgress();
        saveState();
        showToast("Progresso reiniciado com sucesso.");
        render();
      }
    });

    // Lightbox modal close
    document.getElementById("lightboxCloseBtn").addEventListener("click", closeLightbox);
    document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  initShell();
  render();
})();
