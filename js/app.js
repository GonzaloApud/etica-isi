/* =========================================================
   Ethos · Kit Ético para Videojuegos — lógica de la app
   SPA estática: rutas por hash, render por plantillas, sin dependencias.
   ========================================================= */

(() => {
  'use strict';

  const D = window.ETHOS_DATA;
  const S = window.EthosStore;
  const app = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');
  const toastEl = document.getElementById('toast');

  let project = null;
  const ui = { route: 'landing', phase: 1, openCard: null, selectedActor: null, modal: null, flip: null };

  /* ---------- Utilidades ---------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  const pad = (n) => String(n).padStart(2, '0');
  const fmtDate = (t) => new Date(t).toLocaleString('es-CL', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

  const I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
    circle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V9M7 14l5-5 5 5M5 4h14"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/></svg>',
    device: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="4" width="13" height="10" rx="1.5"/><rect x="15" y="9" width="6" height="11" rx="1.5"/><path d="M7 18h6"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h8M8 21v-7h8v7"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>'
  };
  const phaseIcons = [I.target, I.users, I.alert, I.shield];

  /* ---------- Modelo ---------- */
  function blankProject(name = '') {
    const t = Date.now();
    return {
      id: uid(), app: 'ethos', schema: 1, name, targetUser: '', createdAt: t, updatedAt: t,
      phase1: { answers: {}, revealed: [], selectedValues: null },
      phase2: { actors: [] },
      phase3: { tensions: [], focusValue: null },
      phase4: { items: [], responses: {} }
    };
  }

  function normalize(p) {
    const b = blankProject();
    p.phase1 = Object.assign(b.phase1, p.phase1 || {});
    p.phase2 = Object.assign(b.phase2, p.phase2 || {});
    p.phase3 = Object.assign(b.phase3, p.phase3 || {});
    p.phase4 = Object.assign(b.phase4, p.phase4 || {});
    p.name = p.name || '';
    p.targetUser = p.targetUser || '';
    return p;
  }

  const answer = (cid) => project.phase1.answers[cid] || null;
  const answeredCount = () => D.cards.filter((c) => (answer(c.id)?.options || []).length > 0).length;
  const actors = () => project.phase2.actors;
  const actorById = (id) => actors().find((a) => a.id === id);
  const actorIndex = (id) => actors().findIndex((a) => a.id === id);
  const actorCode = (id) => 'A' + (actorIndex(id) + 1);
  const tensions = () => project.phase3.tensions.filter((t) => actorById(t.actorId) && D.values[t.valueId]);
  const vName = (id) => D.values[id]?.name || id;
  const dimName = (id) => D.dimensions.find((d) => d.id === id)?.name || 'Otra';

  function valueScores() {
    const map = {};
    for (const card of D.cards) {
      const a = answer(card.id);
      if (!a) continue;
      for (const i of a.options) {
        for (const v of card.options[i]?.values || []) {
          map[v] = map[v] || { id: v, score: 0 };
          map[v].score++;
        }
      }
    }
    return Object.values(map).sort((a, b) => b.score - a.score || vName(a.id).localeCompare(vName(b.id)));
  }

  function activeValues() {
    const sel = project.phase1.selectedValues;
    if (Array.isArray(sel)) return sel.filter((id) => D.values[id]);
    return valueScores().slice(0, 5).map((s) => s.id);
  }

  function bubbleValues() {
    const set = new Set(activeValues());
    tensions().forEach((t) => set.add(t.valueId));
    return [...set];
  }

  const priority = (t) => (t.freq || 1) * (t.intensity || 1) * (actorById(t.actorId)?.vuln || 1);
  function prioLevel(score) {
    if (score >= 18) return { n: 4, label: 'Crítica' };
    if (score >= 12) return { n: 3, label: 'Alta' };
    if (score >= 6) return { n: 2, label: 'Media' };
    return { n: 1, label: 'Baja' };
  }

  function valueTensionStats() {
    const stats = {};
    tensions().forEach((t) => {
      stats[t.valueId] = stats[t.valueId] || { count: 0, sum: 0 };
      stats[t.valueId].count++;
      stats[t.valueId].sum += priority(t);
    });
    return stats;
  }

  function focusValue() {
    const stats = valueTensionStats();
    const f = project.phase3.focusValue;
    if (f && stats[f]) return f;
    const best = Object.entries(stats).sort((a, b) => b[1].count - a[1].count || b[1].sum - a[1].sum)[0];
    return best ? best[0] : null;
  }

  function response(tid) {
    const r = project.phase4.responses;
    r[tid] = r[tid] || { itemId: '', strategies: [], solution: '', benefit: '', checks: {} };
    return r[tid];
  }
  const peekResponse = (tid) => project.phase4.responses[tid] || null;
  const responseDone = (tid) => {
    const r = peekResponse(tid);
    return !!(r && r.solution && r.solution.trim());
  };
  const checkpointOk = (tid) => {
    const r = peekResponse(tid);
    return !!(r && D.checkpoint.every((c) => r.checks[c.id]));
  };

  /* ---------- Avance y desbloqueo ---------- */
  const req = {
    2: () => answeredCount() >= 4,
    3: () => actors().length >= 2 && activeValues().length > 0,
    4: () => tensions().length >= 1
  };
  function canEnter(n) {
    for (let i = 2; i <= n; i++) if (!req[i]()) return false;
    return true;
  }
  function maxPhase() {
    let n = 1;
    while (n < 4 && canEnter(n + 1)) n++;
    return n;
  }
  function phaseDone(n) {
    if (n === 1) return req[2]();
    if (n === 2) return actors().length >= 2;
    if (n === 3) return tensions().length >= 1 && !!focusValue();
    if (n === 4) {
      const f = focusValue();
      const ts = tensions().filter((t) => t.valueId === f);
      return ts.length > 0 && ts.every((t) => responseDone(t.id));
    }
    return false;
  }
  function progress() {
    const p1 = Math.min(answeredCount() / 4, 1);
    const p2 = Math.min(actors().length / 2, 1);
    const p3 = Math.min(tensions().length / 3, 1);
    const f = focusValue();
    const ft = tensions().filter((t) => t.valueId === f);
    const p4 = ft.length ? ft.filter((t) => responseDone(t.id)).length / ft.length : 0;
    return Math.round((p1 + p2 + p3 + p4) * 25);
  }

  /* ---------- Guardado ---------- */
  let saveTimer = null;
  function persist() {
    clearTimeout(saveTimer);
    saveTimer = null;
    if (!project) return;
    project.updatedAt = Date.now();
    const ok = S.put(project);
    S.setCurrentId(project.id);
    setSaveState(ok ? 'saved' : 'error');
  }
  function persistSoon() {
    setSaveState('saving');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, 400);
  }
  function commit() { persist(); render(); }
  function setSaveState(s) {
    document.querySelectorAll('[data-save-state]').forEach((el) => {
      el.classList.toggle('saving', s === 'saving');
      el.querySelector('span').textContent = s === 'saving' ? 'Guardando…' : s === 'error' ? 'Sin almacenamiento' : 'Guardado';
    });
  }
  window.addEventListener('beforeunload', () => { if (saveTimer) persist(); });

  function ensureProject() {
    if (!project) {
      project = blankProject();
      persist();
    }
  }

  function loadCurrent() {
    const id = S.getCurrentId();
    const p = id ? S.get(id) : null;
    project = p ? normalize(p) : null;
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ---------- Router ---------- */
  function parseRoute() {
    const h = location.hash.replace(/^#/, '');
    const share = h.match(/^\/(?:a|abrir)\/([A-Za-z0-9_-]+)/);
    if (share) return { name: 'open', code: share[1] };
    const m = h.match(/^\/fase\/([1-4])$/);
    if (m) return { name: 'phase', n: +m[1] };
    if (h === '/resultado') return { name: 'result' };
    if (h === '/proyectos') return { name: 'projects' };
    return { name: 'landing', anchor: h && !h.startsWith('/') ? h : null };
  }

  function go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  function route() {
    const r = parseRoute();
    if (ui.modal && r.name !== 'projects') closeModal();
    if (r.name === 'open') { openShared(r.code); return; }
    if (r.name === 'phase') {
      ensureProject();
      if (!canEnter(r.n)) {
        const allowed = maxPhase();
        toast('Completa la fase ' + pad(allowed) + ' para desbloquear la siguiente.');
        history.replaceState(null, '', '#/fase/' + allowed);
        ui.phase = allowed;
      } else ui.phase = r.n;
      ui.route = 'phase';
      ui.openCard = null;
    } else if (r.name === 'result') {
      ensureProject();
      ui.route = 'result';
    } else if (r.name === 'projects') {
      ui.route = 'landing';
      render();
      openProjectsModal();
      return;
    } else {
      ui.route = 'landing';
    }
    render();
    if (r.anchor) document.getElementById(r.anchor)?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* =========================================================
     VISTAS
     ========================================================= */
  function render() {
    if (ui.route === 'landing') {
      app.innerHTML = landingView();
      document.title = 'Ethos · Kit ético para videojuegos';
      onScrollNav();
      return;
    }
    const body = ui.route === 'result' ? resultView() : [null, phase1View, phase2View, phase3View, phase4View][ui.phase]();
    app.innerHTML = shellView(body);
    document.title = (project.name ? project.name + ' · ' : '') + 'Ethos';
    if (ui.flip) {
      document.querySelector(`[data-card="${ui.flip}"]`)?.classList.add('flip');
      ui.flip = null;
    }
  }

  /* ---------- Landing ---------- */
  function landingView() {
    const hasProject = project && (answeredCount() > 0 || project.name);
    const phaseTools = ['Cartas de valores', 'Radar de fugas', 'Mapa de tensiones', 'Checkpoint ético'];
    return `
    <header class="topnav" id="topnav">
      <a class="logo" href="#/" aria-label="Ethos, inicio">Ethos<span>.</span></a>
      <nav aria-label="Principal">
        <a class="link" href="#que-es">Metodología</a>
        <a class="link" href="#fases">Fases</a>
        <a class="link" href="#/proyectos">Mis proyectos</a>
        <button class="btn btn-primary btn-sm" data-act="start">${hasProject ? 'Continuar' : 'Comenzar'}</button>
      </nav>
    </header>

    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-art">
        <img src="assets/hero.jpg" alt="Escena wireframe de ruinas con un arco de luz azul y un personaje de espaldas" fetchpriority="high">
        <h1 id="hero-title" class="sr-only">Diseñar también es anticipar.</h1>
        <p class="sr-only">Una herramienta para evaluar riesgos éticos y orientar el diseño responsable de videojuegos.</p>
        <div class="hero-cta">
          ${heroButtons(hasProject)}
        </div>
      </div>
      <div class="hero-mobile">
        <p>Una herramienta para evaluar riesgos éticos y orientar el diseño responsable de videojuegos.</p>
        <div class="hero-buttons">${heroButtons(hasProject)}</div>
      </div>
    </section>

    <section class="section principle">
      <div class="container">
        <span class="kicker">00 — Principio</span>
        <p class="display">No buscamos decidir si un juego es <span class="hl">“bueno” o “malo”</span>. Buscamos comprender qué efectos puede producir y sobre quién.</p>
        <p class="foot">El resultado no es una sentencia: es un mapa para tomar mejores decisiones.</p>
      </div>
    </section>

    <section class="section mesh-bg" id="que-es">
      <div class="container about-grid">
        <div>
          <span class="kicker">¿Qué es?</span>
          <h2 class="display">Kit ético para videojuegos</h2>
          <p class="about-quote">Diseñando experiencias que consideren a todos los jugadores.</p>
        </div>
        <div>
          <p>Una metodología de reflexión para que equipos de desarrollo identifiquen los impactos éticos que pueden surgir de sus decisiones de diseño. No determina si un juego es “bueno” o “malo”: ayuda a entender cómo ciertas mecánicas, sistemas de recompensa, dinámicas sociales o estrategias de retención influyen en distintos tipos de jugadores.</p>
          <p>Se inspira en la empatía en diseño: las consecuencias de una experiencia no dependen solo de la intención de quien diseña, sino de quién la vive, desde qué contexto y en qué circunstancias.</p>
          <p>A través de actividades guiadas, el equipo descubre los valores que transmite su juego, identifica usuarios invisibles, comprende sus experiencias y analiza cómo ciertas decisiones de diseño podrían afectarles.</p>
        </div>
      </div>
    </section>

    <section class="section" id="fases">
      <div class="container">
        <div class="phases-head">
          <div>
            <span class="kicker">Recorrido / 04 fases</span>
            <h2 class="display">Un proceso de evaluación continua</h2>
          </div>
          <p class="muted" style="max-width:38ch;margin:0">Cada fase usa las respuestas de la anterior. Nada se analiza de forma aislada.</p>
        </div>
        <div class="phase-grid">
          ${D.phases.map((p, i) => `
            <article class="phase-card">
              <div class="lvl"><span>LVL ${pad(p.n)}</span>${phaseIcons[i]}</div>
              <div class="tag">${esc(p.tag)}</div>
              <h3>${esc(p.name)}</h3>
              <p>${esc(p.desc)}</p>
              <div class="tool">${phaseTools[i]}</div>
            </article>`).join('')}
        </div>

        <div class="save-grid" aria-label="Cómo se guarda tu trabajo">
          <div class="save-item">${I.save}<h3>Autoguardado</h3><p>Cada respuesta se guarda al instante en este navegador. Puedes cerrar la pestaña y volver cuando quieras.</p></div>
          <div class="save-item">${I.device}<h3>Enlace para otro dispositivo</h3><p>Genera un enlace con todo el proyecto y ábrelo en otro computador o celular. Sin cuentas ni servidores.</p></div>
          <div class="save-item">${I.download}<h3>Archivo de respaldo</h3><p>Descarga tu proyecto como archivo y vuelve a cargarlo cuando lo necesites, o compártelo con tu equipo.</p></div>
        </div>
      </div>
    </section>

    <section class="section final-cta">
      <div class="floor" aria-hidden="true"></div>
      <div class="arc" aria-hidden="true"></div>
      <div class="container">
        <span class="kicker">El kit comienza con una conversación</span>
        <h2 class="display">¿Qué experiencia estás poniendo en el mundo?</h2>
        <p>Reúne a tu equipo, abre el espacio de trabajo y recorran juntos las cuatro fases.</p>
        <button class="btn btn-primary" data-act="start">${hasProject ? 'Continuar mi proyecto' : 'Abrir espacio de trabajo'} ${I.arrow}</button>
      </div>
    </section>

    <footer class="site-footer">
      <span>Ethos. — Kit ético para videojuegos</span>
      <span>Tus datos se quedan en tu navegador.</span>
    </footer>`;
  }

  function heroButtons(hasProject) {
    return `
      <button class="btn btn-primary" data-act="start">${hasProject ? 'Continuar proyecto' : 'Iniciar checkpoint'} ${I.arrow}</button>
      <button class="btn btn-ghost" data-act="resume">${I.folder} Retomar un proyecto</button>`;
  }

  function onScrollNav() {
    const nav = document.getElementById('topnav');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScrollNav, { passive: true });

  /* ---------- Shell de la app ---------- */
  function shellView(body) {
    const pct = progress();
    return `
    <div class="app-shell">
      <header class="app-header">
        <a class="logo" href="#/" aria-label="Ethos, volver al inicio">Ethos<span>.</span></a>
        <div class="project-pill">
          <small>Proyecto</small>
          <strong data-live="name">${esc(project.name || 'Sin nombre')}</strong>
        </div>
        <div class="spacer"></div>
        <div class="save-state" data-save-state><i></i><span>Guardado</span></div>
        <div class="header-actions">
          <button class="btn btn-ghost btn-sm" data-act="projects" title="Mis proyectos">${I.folder}<span class="btn-label">Proyectos</span></button>
          <button class="btn btn-primary btn-sm" data-act="share" title="Guardar o compartir">${I.share}<span class="btn-label">Compartir</span></button>
        </div>
      </header>

      <aside class="sidebar" aria-label="Fases">
        <span class="kicker plain">Recorrido / 04 fases</span>
        ${D.phases.map((p) => {
          const locked = !canEnter(p.n);
          const active = ui.route === 'phase' && ui.phase === p.n;
          const done = phaseDone(p.n);
          return `<button class="step ${active ? 'active' : ''} ${locked ? 'locked' : ''} ${done ? 'done' : ''}" data-act="goto" data-n="${p.n}" ${active ? 'aria-current="step"' : ''}>
            <span class="num">${pad(p.n)}</span>
            <span class="lbl"><small>${esc(p.tag)}</small><span>${esc(p.short)}</span></span>
            ${locked ? I.lock : done ? I.check : ''}
          </button>`;
        }).join('')}
        <div class="result-link">
          <button class="step ${ui.route === 'result' ? 'active' : ''}" data-act="result">
            <span class="num">→</span>
            <span class="lbl"><small>Síntesis</small><span>Resultado</span></span>
          </button>
        </div>
        <div class="progress-box">
          <div class="row"><span>Progreso del kit</span><b>${pct}%</b></div>
          <div class="bar"><i style="width:${pct}%"></i></div>
          <p>Se guarda solo en este navegador. Usa <b>Compartir</b> para abrirlo en otro dispositivo.</p>
        </div>
      </aside>

      <main class="main" id="main">
        <div class="main-inner">${body}</div>
      </main>
    </div>`;
  }

  function phaseHead(n, title, text, question) {
    const p = D.phases[n - 1];
    return `
      <header class="phase-head">
        <span class="kicker">LVL ${pad(n)} · ${esc(p.tag)}</span>
        <h1 class="display">${title}</h1>
        <p>${text}</p>
        ${question ? `<p class="question">${question}</p>` : ''}
      </header>`;
  }

  function phaseNav(prev, next, note, nextEnabled) {
    return `
      <nav class="phase-nav" aria-label="Navegación de fases">
        ${prev ? `<button class="btn btn-text" data-act="${prev.act}" ${prev.n ? `data-n="${prev.n}"` : ''}>${I.back} ${esc(prev.label)}</button>` : '<span></span>'}
        ${note ? `<span class="note">${note}</span>` : ''}
        <button class="btn btn-primary ${nextEnabled ? '' : 'is-disabled'}" data-act="${next.act}" ${next.n ? `data-n="${next.n}"` : ''} ${nextEnabled ? '' : 'aria-disabled="true"'}>${esc(next.label)} ${I.arrow}</button>
      </nav>`;
  }

  /* ---------- FASE 1 ---------- */
  function phase1View() {
    const n = answeredCount();
    const open = ui.openCard ? D.cards.find((c) => c.id === ui.openCard) : null;
    return `
      ${phaseHead(1, 'Descubre los valores de tu juego', 'Los equipos suelen diseñar pensando en entretener, retener o motivar, sin reflexionar sobre los mensajes y comportamientos que esas decisiones transmiten. Descubre qué está premiando tu juego y qué conductas está haciendo deseables.')}

      <section class="panel mission">
        <div class="mission-tag"><small>Misión activa / 01</small><div>Descubrir lo que tu sistema valora de verdad</div></div>
        <div class="field">
          <label for="f-name">Proyecto que entra al checkpoint</label>
          <input id="f-name" class="input big" data-bind="name" value="${esc(project.name)}" placeholder="Escribe el nombre del videojuego" autocomplete="off">
        </div>
        <div class="big-count" aria-label="${n} de 8 cartas interpretadas">${n}<small>/08 cartas interpretadas</small></div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <span class="kicker">Baraja de preguntas sorpresa</span>
            <h2>Elijan una carta. Conversen antes de responder.</h2>
            <p>Cada pregunta lleva la conversación hacia un valor. Pueden marcar más de una alternativa: una respuesta puede revelar varios valores.</p>
          </div>
          <button class="btn btn-ghost btn-sm" data-act="card-random">${I.shuffle} Sacar una carta al azar</button>
        </div>
        <div class="deck">
          ${D.cards.map((c, i) => cardTile(c, i)).join('')}
        </div>
      </section>

      ${open ? openCardView(open) : ''}

      ${valuesPanel()}

      ${phaseNav({ act: 'home', label: 'Introducción' }, { act: 'goto', n: 2, label: 'Continuar a fase 02' },
        n >= 4 ? (activeValues().length ? '' : 'Selecciona al menos un valor para continuar.') : 'Revela y responde al menos 4 cartas.', req[2]())}
    `;
  }

  function cardTile(c, i) {
    const a = answer(c.id);
    const revealed = project.phase1.revealed.includes(c.id);
    const answered = (a?.options || []).length > 0;
    const isOpen = ui.openCard === c.id;
    const vals = answered ? [...new Set(a.options.flatMap((k) => c.options[k]?.values || []))] : [];
    const cls = ['qcard', revealed ? 'revealed' : '', answered ? 'answered' : '', isOpen ? 'is-open' : ''].join(' ');
    if (!revealed) {
      return `<button class="${cls}" data-act="card-open" data-id="${c.id}" data-card="${c.id}" aria-label="Voltear carta ${pad(i + 1)}">
        <span class="face back"><span class="corner tl"></span><span class="corner br"></span><span class="n">${pad(i + 1)}</span>
        <small>Checkpoint</small><span class="q">?</span><small>Voltear carta</small></span></button>`;
    }
    return `<button class="${cls}" data-act="card-open" data-id="${c.id}" data-card="${c.id}" aria-label="Carta ${pad(i + 1)}: ${esc(c.title)}">
      <span class="face front">
        <small>${pad(i + 1)} / ${answered ? 'Respondida' : 'Pregunta'}</small>
        <strong>${esc(c.title)}</strong>
        <span class="chips">${answered ? (vals.length ? vals.map((v) => `<span>${esc(vName(v))}</span>`).join('') : '<span>Sin valor asociado</span>') : '<span>Iniciar conversación →</span>'}</span>
      </span></button>`;
  }

  function openCardView(c) {
    const i = D.cards.indexOf(c);
    const a = answer(c.id) || { options: [], note: '' };
    return `
      <section class="panel glow open-card" id="open-card" aria-labelledby="oc-title">
        <div class="spine"><small>Carta</small><span class="num">${pad(i + 1)}</span><small>Conversación guiada</small></div>
        <div class="body">
          <div>
            <span class="kicker">Pregunta revelada</span>
            <h2 id="oc-title">${esc(c.title)}</h2>
          </div>
          <p class="hint">${esc(c.hint)}</p>
          <div class="options" role="group" aria-label="Alternativas">
            ${c.options.map((o, k) => {
              const on = a.options.includes(k);
              return `<button class="option ${on ? 'on' : ''}" data-act="opt" data-id="${c.id}" data-k="${k}" aria-pressed="${on}">
                <span class="top"><span>${esc(o.label)}</span><span class="box">${I.check}</span></span>
                <span class="reveals">Puede revelar<b>${o.values.length ? o.values.map((v) => esc(vName(v))).join(' · ') : '—'}</b></span>
              </button>`;
            }).join('')}
          </div>
          <div class="field">
            <label for="note-${c.id}">Notas de la conversación (opcional)</label>
            <textarea id="note-${c.id}" class="textarea" data-bind="note" data-id="${c.id}" placeholder="¿Qué debatió el equipo? ¿Hubo desacuerdos?">${esc(a.note || '')}</textarea>
          </div>
          <div class="card-actions">
            <button class="btn btn-text" data-act="card-close">Cerrar carta</button>
            <button class="btn btn-primary" data-act="card-next">${nextUnansweredCard(c.id) ? 'Siguiente carta' : 'Listo'} ${I.arrow}</button>
          </div>
        </div>
      </section>`;
  }

  function nextUnansweredCard(exceptId) {
    return D.cards.find((c) => c.id !== exceptId && !(answer(c.id)?.options || []).length) || null;
  }

  function valuesPanel() {
    const scores = valueScores();
    const active = activeValues();
    const max = scores[0]?.score || 1;
    const responses = Object.values(project.phase1.answers).reduce((s, a) => s + (a.options || []).length, 0);
    return `
      <section class="panel">
        <div class="panel-head">
          <div>
            <span class="kicker">Hallazgos en tiempo real</span>
            <h2>Valores detectados</h2>
          </div>
          <span class="counter"><b>${scores.length}</b> valores / <b>${responses}</b> respuestas</span>
        </div>
        ${scores.length ? `
          <div class="label" style="margin-bottom:12px">Tus valores más priorizados son:</div>
          <div class="ranking">
            ${scores.map((s, i) => `
              <div class="rank-row ${active.includes(s.id) ? '' : 'off'}">
                <span class="pos">${pad(i + 1)}</span>
                <span class="name">${esc(vName(s.id))}</span>
                <span class="meter"><i style="width:${Math.round((s.score / max) * 100)}%"></i></span>
                <span class="score">${s.score}</span>
              </div>`).join('')}
          </div>
          <div class="label" style="margin:26px 0 12px">Valores que llevarán a la fase de tensiones (toca para incluir o quitar)</div>
          <div class="value-cloud">
            ${scores.map((s) => {
              const on = active.includes(s.id);
              return `<button class="vchip ${on ? 'on' : ''}" data-act="value-toggle" data-id="${s.id}" aria-pressed="${on}"><span class="tick">${I.check}</span>${esc(vName(s.id))} <b>${s.score}</b></button>`;
            }).join('')}
          </div>` : '<div class="empty">Las primeras respuestas aparecerán aquí como un mapa de valores.</div>'}
      </section>`;
  }

  /* ---------- FASE 2 ---------- */
  function phase2View() {
    const list = actors();
    return `
      ${phaseHead(2, 'Identifica usuarios no previstos', 'Los videojuegos rara vez los usa solo el público objetivo. El acceso digital, las redes sociales, las transmisiones en línea o un dispositivo compartido pueden llevar la experiencia a personas muy distintas de las imaginadas. Cada “fuga” es un usuario no previsto.', '¿Quién podría llegar aquí sin que yo lo haya imaginado?')}

      <section class="panel">
        <div class="field">
          <label for="f-target">Usuario objetivo (tu definición actual)</label>
          <input id="f-target" class="input big" data-bind="target" value="${esc(project.targetUser)}" placeholder="Ej: Hombre, 25 años, jugador habitual de RPG" autocomplete="off">
        </div>
      </section>

      <div class="two-col">
        <section class="panel">
          <div class="panel-head" style="margin-bottom:8px">
            <div><span class="kicker">Radar de fugas</span><h2>Mapa de usuarios</h2></div>
            <span class="counter"><b>${list.length}</b> actores</span>
          </div>
          <div class="radar-wrap">${radarSvg()}</div>
          <div class="legend"><span><i></i>Vulnerabilidad baja</span><span><i style="border-color:var(--warn)"></i>Media</span><span><i style="border-color:var(--danger)"></i>Alta</span></div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div><span class="kicker">Personajes desbloqueados</span><h2>Usuarios invisibles</h2>
            <p>Describe a cada persona: ¿qué la hace distinta del usuario objetivo?</p></div>
          </div>
          ${list.length ? `<div class="actor-list">${list.map(actorEditor).join('')}</div>`
            : '<div class="empty">Agrega usuarios desde el radar de fugas o las cartas “¿Y si…?”.</div>'}
        </section>
      </div>

      <section class="panel">
        <div class="panel-head">
          <div><span class="kicker">Cartas “¿Y si…?”</span><h2>Perfiles inesperados</h2>
          <p>Toca una carta para desbloquear ese perfil como actor.</p></div>
        </div>
        <div class="whatif">
          ${D.whatIf.map((w, i) => {
            const on = list.some((a) => a.src === 'w' + i);
            return `<button class="wcard ${on ? 'on' : ''}" data-act="whatif" data-k="${i}" aria-pressed="${on}"><strong>${esc(w.q)}</strong><small>${on ? 'Desbloqueado ✓' : dimName(w.dim)}</small></button>`;
          }).join('')}
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div><span class="kicker">Dimensiones de diversidad</span><h2>¿Quién queda fuera de nuestra definición?</h2>
          <p>Recorre cada dimensión. Agrega las fugas que reconozcas o escribe las tuyas.</p></div>
        </div>
        <div class="dims">
          ${D.dimensions.map((d) => {
            const count = list.filter((a) => a.dim === d.id).length;
            return `<div class="dim">
              <h3>${esc(d.name)} <span>${count ? count + ' fuga' + (count > 1 ? 's' : '') : ''}</span></h3>
              <div class="chips">
                ${d.suggestions.map((s, k) => {
                  const on = list.some((a) => a.src === d.id + ':' + k);
                  return `<button class="chip ${on ? 'on' : ''}" data-act="sugg" data-dim="${d.id}" data-k="${k}" aria-pressed="${on}">${on ? I.check : I.plus}${esc(s)}</button>`;
                }).join('')}
              </div>
              <form class="add-row" data-form="custom-actor" data-dim="${d.id}">
                <input class="input" name="name" placeholder="Otra fuga…" aria-label="Agregar otra fuga en ${esc(d.name)}" autocomplete="off">
                <button class="icon-btn" type="submit" aria-label="Agregar">${I.plus}</button>
              </form>
            </div>`;
          }).join('')}
        </div>
      </section>

      ${phaseNav({ act: 'goto', n: 1, label: 'Fase 01' }, { act: 'goto', n: 3, label: 'Continuar a fase 03' },
        list.length >= 2 ? '' : 'Identifica al menos 2 usuarios no previstos.', req[3]() && req[2]())}
    `;
  }

  function actorEditor(a) {
    return `
      <div class="actor">
        <div class="actor-top">
          <span class="badge v${a.vuln}" data-live="badge-${a.id}">${actorCode(a.id)}</span>
          <input class="input" data-bind="actor-name" data-id="${a.id}" value="${esc(a.name)}" aria-label="Nombre del actor">
          <button class="icon-btn" data-act="actor-del" data-id="${a.id}" aria-label="Eliminar actor">${I.x}</button>
        </div>
        <div class="actor-meta">
          <select class="select" data-bind="actor-dim" data-id="${a.id}" aria-label="Dimensión">
            ${D.dimensions.map((d) => `<option value="${d.id}" ${d.id === a.dim ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}
          </select>
          <span class="seg-wrap">Vulnerab.
            <span class="seg">${[1, 2, 3].map((v) => `<button class="${a.vuln === v ? 'on' : ''}" data-act="actor-vuln" data-id="${a.id}" data-v="${v}" aria-label="Vulnerabilidad ${D.vulnLabels[v]}">${D.vulnLabels[v]}</button>`).join('')}</span>
          </span>
        </div>
        <textarea class="textarea" data-bind="actor-desc" data-id="${a.id}" placeholder="¿Qué factores específicos tiene? ¿Cómo llegó al juego?">${esc(a.desc || '')}</textarea>
      </div>`;
  }

  function radarSvg() {
    const dims = D.dimensions;
    const R = 200;
    const rings = [80, 140, 200];
    const ang = (i) => (Math.PI * 2 * i) / dims.length - Math.PI / 2;
    const pt = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
    const poly = (r) => dims.map((_, i) => pt(r, ang(i)).map((n) => n.toFixed(1)).join(',')).join(' ');
    const groups = {};
    actors().forEach((a) => {
      const k = a.dim + ':' + a.vuln;
      (groups[k] = groups[k] || []).push(a);
    });
    const nodes = [];
    Object.values(groups).forEach((g) => {
      g.forEach((a, j) => {
        const di = Math.max(0, dims.findIndex((d) => d.id === a.dim));
        const r = rings[a.vuln - 1] || 140;
        const spread = (j - (g.length - 1) / 2) * (0.24 * (140 / r));
        const [x, y] = pt(r, ang(di) + spread);
        nodes.push({ a, x, y });
      });
    });
    const target = (project.targetUser || 'Usuario objetivo').trim();
    const words = target.split(/\s+/);
    const lines = [];
    let line = '';
    words.forEach((w) => {
      if ((line + ' ' + w).trim().length > 14 && line) { lines.push(line); line = w; } else line = (line + ' ' + w).trim();
    });
    if (line) lines.push(line);
    const shown = lines.slice(0, 4);
    if (lines.length > 4) shown[3] = shown[3].replace(/.{0,2}$/, '…');
    return `
      <svg class="radar" viewBox="-320 -262 640 530" role="img" aria-label="Radar con ${actors().length} usuarios no previstos alrededor del usuario objetivo">
        ${rings.map((r) => `<polygon class="ring" points="${poly(r)}"/>`).join('')}
        ${dims.map((d, i) => {
          const [x, y] = pt(R, ang(i));
          const [lx, ly] = pt(R + 30, ang(i));
          const anchor = Math.abs(lx) < 20 ? 'middle' : lx > 0 ? 'start' : 'end';
          const parts = d.name.length > 12 && d.name.includes(' ') ? [d.name.slice(0, d.name.indexOf(' ')), d.name.slice(d.name.indexOf(' ') + 1)] : [d.name];
          const y0 = ly + 4 - (parts.length - 1) * 6.5;
          return `<line class="spoke" x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>
            <text class="dim-label" x="${lx.toFixed(1)}" y="${y0.toFixed(1)}" text-anchor="${anchor}">${parts.map((t, k) => `<tspan x="${lx.toFixed(1)}" dy="${k ? 13 : 0}">${esc(t)}</tspan>`).join('')}</text>`;
        }).join('')}
        ${nodes.map((n) => `<line class="link" x1="0" y1="0" x2="${n.x.toFixed(1)}" y2="${n.y.toFixed(1)}"/>`).join('')}
        <circle class="core" r="58"/>
        <text class="core-text" text-anchor="middle" y="${(-(shown.length - 1) * 7 + 4).toFixed(0)}">
          ${shown.map((l, i) => `<tspan x="0" dy="${i ? 14 : 0}">${esc(l)}</tspan>`).join('')}
        </text>
        ${nodes.map((n) => `<g><title>${esc(n.a.name)} · ${esc(dimName(n.a.dim))} · vulnerabilidad ${D.vulnLabels[n.a.vuln].toLowerCase()}</title>
          <circle class="actor-dot v${n.a.vuln}" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="15"/>
          <text class="actor-num" x="${n.x.toFixed(1)}" y="${(n.y + 3.5).toFixed(1)}" text-anchor="middle">${actorCode(n.a.id)}</text></g>`).join('')}
      </svg>`;
  }

  /* ---------- FASE 3 ---------- */
  function phase3View() {
    const vals = bubbleValues();
    const stats = valueTensionStats();
    const ts = tensions().slice().sort((a, b) => priority(b) - priority(a));
    const sel = ui.selectedActor && actorById(ui.selectedActor) ? actorById(ui.selectedActor) : null;
    const focus = focusValue();
    return `
      ${phaseHead(3, 'Detecta tensiones éticas', 'La intención no es eliminar los valores del juego, sino reconocer cuándo un objetivo de diseño puede entrar en tensión con el bienestar de quien juega.', '¿Qué valor que buscas potenciar podría generar consecuencias negativas en cada usuario?')}

      <section class="panel">
        <div class="panel-head">
          <div><span class="kicker">Mapa de tensiones</span><h2>Conecta valores y usuarios</h2>
          <p>Arrastra cada actor hacia los valores que podrían afectarle (o tócalo y luego toca la burbuja). La burbuja crece con cada actor que recibe.</p></div>
        </div>
        <div class="tray" aria-label="Actores">
          ${actors().map((a) => `<button class="tray-actor ${sel && sel.id === a.id ? 'on' : ''}" draggable="true" data-drag-actor="${a.id}" data-act="actor-select" data-id="${a.id}" aria-pressed="${sel && sel.id === a.id}">
            <span class="badge v${a.vuln}">${actorCode(a.id)}</span>${esc(a.name)}</button>`).join('')}
        </div>
        <div class="bubbles" aria-label="Valores">
          ${vals.map((v) => {
            const c = stats[v]?.count || 0;
            const size = Math.round(120 + c * 26 + Math.min(stats[v]?.sum || 0, 60));
            const toks = tensions().filter((t) => t.valueId === v);
            return `<button class="bubble ${c ? '' : 'empty-b'} ${sel ? 'armed' : ''} ${focus === v ? 'focus' : ''}" style="--s:${size}px" data-drop-value="${v}" data-act="bubble" data-id="${v}" aria-label="${esc(vName(v))}: ${c} actores">
              <span class="vname">${esc(vName(v))}</span>
              <span class="vrisk">→ ${esc(D.values[v].risk)}</span>
              ${c ? `<span class="tokens">${toks.map((t) => `<span>${actorCode(t.actorId)}</span>`).join('')}</span>` : '<span class="vrisk">suelta aquí</span>'}
            </button>`;
          }).join('')}
        </div>
        ${sel ? `
          <div class="panel" style="padding:18px;margin-top:6px">
            <span class="kicker">Preguntas guía · ${esc(actorCode(sel.id))} ${esc(sel.name)}</span>
            <ul class="guide">
              ${vals.map((v) => `<li><b>${esc(vName(v))}:</b> ${esc(D.values[v].q.replace('{a}', '“' + sel.name + '”'))}</li>`).join('')}
            </ul>
          </div>` : `<p class="axis-note">Tip: selecciona un actor para ver preguntas guía que ayudan a empatizar y decidir dónde ubicarlo.</p>`}
      </section>

      <section class="panel">
        <div class="panel-head">
          <div><span class="kicker">Valor → Usuario → Consecuencia</span><h2>Tensiones detectadas</h2>
          <p>Ajusta la consecuencia y califica cada tensión. La prioridad combina frecuencia × intensidad × vulnerabilidad del usuario.</p></div>
          <span class="counter"><b>${ts.length}</b> tensiones</span>
        </div>
        ${ts.length ? `<div class="tension-list">${ts.map(tensionRow).join('')}</div>` : '<div class="empty">Aún no hay tensiones. Ubica actores dentro de las burbujas de valores.</div>'}
      </section>

      ${ts.length ? `
      <div class="two-col">
        <section class="panel">
          <div class="panel-head"><div><span class="kicker">Matriz de impacto</span><h2>Frecuencia × intensidad</h2></div></div>
          ${impactMatrix(ts)}
          <p class="axis-note">El color de cada celda indica la severidad; la vulnerabilidad del usuario sube la prioridad final.</p>
        </section>
        <section class="panel">
          <div class="panel-head"><div><span class="kicker">Balanza ética</span><h2>Valor para el juego vs. bienestar</h2></div></div>
          ${balanceView()}
        </section>
      </div>

      <section class="panel glow">
        <div class="panel-head">
          <div><span class="kicker">Decisión del equipo</span><h2>Elijan la burbuja que van a trabajar</h2>
          <p>Seleccionen el valor con más peso sobre sus usuarios. Será el punto de partida del plan de acción.</p></div>
        </div>
        <div class="focus-pick">
          ${Object.entries(stats).sort((a, b) => b[1].count - a[1].count || b[1].sum - a[1].sum).map(([v, s]) =>
            `<button class="vchip ${focus === v ? 'on' : ''}" data-act="focus" data-id="${v}" aria-pressed="${focus === v}"><span class="tick">${I.check}</span>${esc(vName(v))} <b>${s.count}</b></button>`).join('')}
        </div>
      </section>` : ''}

      ${phaseNav({ act: 'goto', n: 2, label: 'Fase 02' }, { act: 'goto', n: 4, label: 'Continuar a fase 04' },
        ts.length ? '' : 'Crea al menos una tensión.', req[4]() && canEnter(3))}
    `;
  }

  function seg(act, id, current, labels) {
    return `<span class="seg">${[1, 2, 3].map((v) => `<button class="${current === v ? 'on' : ''}" data-act="${act}" data-id="${id}" data-v="${v}">${labels[v - 1]}</button>`).join('')}</span>`;
  }

  function tensionRow(t) {
    const a = actorById(t.actorId);
    const p = priority(t);
    const lv = prioLevel(p);
    return `
      <div class="tension">
        <div class="path">
          <span class="val">${esc(vName(t.valueId))}</span><span class="arrow">→</span>
          <span class="badge v${a.vuln}" style="width:26px;height:26px;font-size:10px">${actorCode(a.id)}</span>${esc(a.name)}
          <span class="arrow">→</span><span data-live="cons-${t.id}">${esc(t.consequence || '…')}</span>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <span class="prio l${lv.n}">${lv.label} · ${p}</span>
          <button class="icon-btn" data-act="tension-del" data-id="${t.id}" aria-label="Quitar tensión">${I.x}</button>
        </div>
        <div class="controls">
          <input class="input" data-bind="cons" data-id="${t.id}" value="${esc(t.consequence)}" aria-label="Consecuencia posible" placeholder="Consecuencia posible">
          <span class="seg-wrap">Frecuencia ${seg('t-freq', t.id, t.freq, ['Rara', 'A veces', 'Seguido'])}</span>
          <span class="seg-wrap">Intensidad ${seg('t-int', t.id, t.intensity, ['Leve', 'Media', 'Grave'])}</span>
        </div>
      </div>`;
  }

  function impactMatrix(ts) {
    const rows = [3, 2, 1];
    const intLbl = ['Leve', 'Media', 'Grave'];
    const frLbl = ['Rara', 'A veces', 'Seguido'];
    let html = '<div class="matrix">';
    rows.forEach((fr) => {
      html += `<div class="ylab">${frLbl[fr - 1]}</div>`;
      [1, 2, 3].forEach((it) => {
        const heat = fr * it >= 9 ? 4 : fr * it >= 6 ? 3 : fr * it >= 3 ? 2 : 1;
        const cell = ts.filter((t) => t.freq === fr && t.intensity === it);
        html += `<div class="cell" data-heat="${heat}">${cell.map((t) => `<span class="mtok" title="${esc(vName(t.valueId))} → ${esc(actorById(t.actorId).name)}">${actorCode(t.actorId)} · ${esc(vName(t.valueId).split(' ')[0])}</span>`).join('')}</div>`;
      });
    });
    html += '<div></div>' + intLbl.map((l) => `<div class="xlab">${l}</div>`).join('') + '</div>';
    return `<div class="label" style="margin-bottom:8px">↑ Frecuencia · Intensidad →</div>` + html;
  }

  function balanceView() {
    const scores = Object.fromEntries(valueScores().map((s) => [s.id, s.score]));
    const stats = valueTensionStats();
    const vals = Object.keys(stats);
    const maxScore = Math.max(1, ...vals.map((v) => scores[v] || 0));
    const maxRisk = Math.max(1, ...vals.map((v) => stats[v].sum));
    return `
      <div class="bal-legend"><span></span><span>Valor para el juego</span><span>Riesgo al bienestar</span></div>
      <div class="balance">
        ${vals.map((v) => `
          <div class="bal-row">
            <span class="name">${esc(vName(v))}</span>
            <span class="bal-bars">
              <span class="l"><i style="width:${Math.round(((scores[v] || 0) / maxScore) * 100)}%"></i></span>
              <span class="r"><i style="width:${Math.round((stats[v].sum / maxRisk) * 100)}%"></i></span>
            </span>
          </div>`).join('')}
      </div>
      <p class="axis-note">Cuando la barra roja supera a la azul, el valor le está costando más al jugador de lo que aporta a la experiencia.</p>`;
  }

  /* ---------- FASE 4 ---------- */
  function phase4View() {
    const focus = focusValue();
    const fts = tensions().filter((t) => t.valueId === focus).sort((a, b) => priority(b) - priority(a));
    const focusActors = [...new Set(fts.map((t) => t.actorId))].map(actorById);
    const items = project.phase4.items;
    const allDone = fts.length && fts.every((t) => responseDone(t.id));
    return `
      ${phaseHead(4, 'Diseña respuestas éticas', 'El objetivo no es suprimir mecánicas, sino encontrar soluciones que conserven el valor positivo de la experiencia y reduzcan sus posibles efectos negativos.', '¿Qué tengo que minimizar? ¿La visualización, la acción, la secuencia, el incentivo?')}

      <section class="panel glow">
        <div class="panel-head">
          <div><span class="kicker">Valor foco</span>
            <h2>${esc(vName(focus))} → ${esc(D.values[focus]?.risk || '')}</h2>
            <p>${fts.length} tensión${fts.length === 1 ? '' : 'es'} sobre ${focusActors.map((a) => esc(a.name)).join(', ')}.</p>
          </div>
          <button class="btn btn-ghost btn-sm" data-act="goto" data-n="3">Cambiar foco</button>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div><span class="kicker">Items clave del juego</span><h2>¿Qué elementos activan esta tensión?</h2>
          <p>Anota los items clave (inversiones, llamadas colaborativas, apuestas, horas de recompensa…) y analiza cómo cada uno afecta al usuario bajo el valor que están trabajando.</p></div>
        </div>
        <div class="items-stage">
          ${items.slice(0, 3).map(itemCard).join('')}
          <div class="actor-core"><div><small>Actor</small><br><strong>${focusActors.length ? esc(focusActors[0].name) : '—'}</strong>${focusActors.length > 1 ? `<br><small>+ ${focusActors.length - 1} usuario${focusActors.length > 2 ? 's' : ''} más</small>` : ''}</div></div>
          ${items.slice(3).map(itemCard).join('')}
        </div>
        <div class="label" style="margin:18px 0 10px">Agregar item</div>
        <div class="chips">
          ${D.itemSuggestions.map((s, k) => {
            const on = items.some((it) => it.name === s);
            return `<button class="chip ${on ? 'on' : ''}" data-act="item-sugg" data-k="${k}" ${on ? 'disabled' : ''}>${on ? I.check : I.plus}${esc(s)}</button>`;
          }).join('')}
        </div>
        <form class="add-row" data-form="custom-item" style="margin-top:10px;max-width:420px">
          <input class="input" name="name" placeholder="Otro item clave…" aria-label="Agregar item clave" autocomplete="off">
          <button class="icon-btn" type="submit" aria-label="Agregar">${I.plus}</button>
        </form>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div><span class="kicker">Cartas de mitigación + Checkpoint ético</span><h2>Plan de acción por tensión</h2>
          <p>Para cada tensión, elijan estrategias, propongan una solución concreta y pásenla por el checkpoint.</p></div>
        </div>
        <div style="display:grid;gap:14px">
          ${fts.map((t) => responseCard(t)).join('')}
        </div>
      </section>

      ${actionMatrix(tensions().filter((t) => peekResponse(t.id)))}

      ${phaseNav({ act: 'goto', n: 3, label: 'Fase 03' }, { act: 'result', label: 'Ver resultado' },
        allDone ? '' : 'Propón una solución para cada tensión del valor foco.', true)}
    `;
  }

  function itemCard(it, i) {
    return `
      <div class="item-card">
        <div class="head"><small>Item</small><button class="icon-btn" data-act="item-del" data-id="${it.id}" aria-label="Eliminar item">${I.x}</button></div>
        <input class="input" data-bind="item-name" data-id="${it.id}" value="${esc(it.name)}" aria-label="Nombre del item">
        <textarea class="textarea" data-bind="item-effect" data-id="${it.id}" placeholder="¿Cómo perjudica o afecta al usuario?">${esc(it.effect || '')}</textarea>
      </div>`;
  }

  function responseCard(t) {
    const a = actorById(t.actorId);
    const r = peekResponse(t.id) || { itemId: '', strategies: [], solution: '', benefit: '', checks: {} };
    const lv = prioLevel(priority(t));
    const ok = checkpointOk(t.id);
    return `
      <article class="response">
        <div class="response-head">
          <div class="path" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-weight:600">
            <span class="badge v${a.vuln}" style="width:26px;height:26px;font-size:10px">${actorCode(a.id)}</span>
            ${esc(a.name)} <span style="color:var(--blue-2)">→</span> ${esc(t.consequence)}
          </div>
          <span class="prio l${lv.n}">${lv.label}</span>
        </div>
        <div class="response-body">
          <div class="field">
            <label>Item que lo provoca</label>
            <select class="select" data-bind="resp-item" data-id="${t.id}">
              <option value="">— Sin item asociado —</option>
              ${project.phase4.items.map((it) => `<option value="${it.id}" ${r.itemId === it.id ? 'selected' : ''}>${esc(it.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <div class="label" style="margin-bottom:8px">Estrategias</div>
            <div class="mitig">
              ${D.mitigations.map((m) => {
                const on = r.strategies.includes(m.id);
                return `<button class="mcard ${on ? 'on' : ''}" data-act="strat" data-id="${t.id}" data-m="${m.id}" aria-pressed="${on}"><b>${esc(m.name)}</b><span>${esc(m.desc)}</span></button>`;
              }).join('')}
            </div>
          </div>
          <div class="resp-grid">
            <div class="field"><label for="sol-${t.id}">Solución propuesta</label>
              <textarea id="sol-${t.id}" class="textarea" data-bind="resp-sol" data-id="${t.id}" placeholder="Ej: Ocultar el ranking global por defecto y mostrar progreso personal">${esc(r.solution)}</textarea></div>
            <div class="field"><label for="ben-${t.id}">Beneficio esperado</label>
              <textarea id="ben-${t.id}" class="textarea" data-bind="resp-ben" data-id="${t.id}" placeholder="Ej: Menos comparación social sin perder el desafío">${esc(r.benefit)}</textarea></div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px">
              <span class="label">Checkpoint ético</span>
              <span class="cp-status ${ok ? 'ok' : ''}" data-live="cp-${t.id}">${ok ? 'Checkpoint superado' : 'Pendiente'}</span>
            </div>
            <div class="checkpoint">
              ${D.checkpoint.map((c) => {
                const on = !!r.checks[c.id];
                return `<button class="check ${on ? 'on' : ''}" data-act="check" data-id="${t.id}" data-c="${c.id}" aria-pressed="${on}"><span class="box">${I.check}</span>${esc(c.q)}</button>`;
              }).join('')}
            </div>
          </div>
        </div>
      </article>`;
  }

  function actionMatrix(ts) {
    const rows = ts.filter((t) => responseDone(t.id) || (peekResponse(t.id)?.strategies || []).length);
    if (!rows.length) return '';
    return `
      <section class="panel">
        <div class="panel-head"><div><span class="kicker">Matriz de acción ética</span><h2>Tensión → solución → beneficio</h2></div></div>
        ${actionTable(rows)}
      </section>`;
  }

  function actionTable(rows) {
    return `<div class="table-wrap"><table class="matrix-table">
      <thead><tr><th>Tensión detectada</th><th>Estrategias</th><th>Solución propuesta</th><th>Beneficio esperado</th><th>Checkpoint</th></tr></thead>
      <tbody>${rows.map((t) => {
        const r = peekResponse(t.id) || {};
        const a = actorById(t.actorId);
        const item = project.phase4.items.find((it) => it.id === r.itemId);
        return `<tr>
          <td><b>${esc(vName(t.valueId))}</b> → ${esc(a.name)} → ${esc(t.consequence)}${item ? `<br><span class="faint">Item: ${esc(item.name)}</span>` : ''}</td>
          <td>${(r.strategies || []).map((m) => esc(D.mitigations.find((x) => x.id === m)?.name)).join(', ') || '<span class="faint">—</span>'}</td>
          <td>${esc(r.solution) || '<span class="faint">—</span>'}</td>
          <td>${esc(r.benefit) || '<span class="faint">—</span>'}</td>
          <td>${checkpointOk(t.id) ? '<span style="color:var(--ok)">✓ Superado</span>' : `<span class="faint">${D.checkpoint.filter((c) => r.checks?.[c.id]).length}/3</span>`}</td>
        </tr>`;
      }).join('')}</tbody></table></div>`;
  }

  /* ---------- RESULTADO ---------- */
  function resultView() {
    const scores = valueScores();
    const active = activeValues();
    const max = scores[0]?.score || 1;
    const ts = tensions().slice().sort((a, b) => priority(b) - priority(a));
    const withResp = ts.filter((t) => peekResponse(t.id));
    const solved = ts.filter((t) => responseDone(t.id)).length;
    const notes = D.cards.map((c, i) => ({ c, i, n: (answer(c.id)?.note || '').trim() })).filter((x) => x.n);
    const focus = focusValue();
    return `
      <section class="result-hero">
        <span class="kicker">Resultado del checkpoint</span>
        <h1 class="display">${esc(project.name || 'Proyecto sin nombre')}</h1>
        <div class="meta">
          <span>Usuario objetivo: <b>${esc(project.targetUser || '—')}</b></span>
          <span>Valor foco: <b>${esc(focus ? vName(focus) : '—')}</b></span>
          <span>Actualizado: <b>${fmtDate(project.updatedAt)}</b></span>
        </div>
        <div class="result-actions">
          <button class="btn btn-primary" data-act="share">${I.share} Copiar enlace</button>
          <button class="btn btn-ghost" data-act="export">${I.download} Descargar archivo</button>
          <button class="btn btn-ghost" data-act="print">${I.print} Imprimir / PDF</button>
        </div>
      </section>

      <div class="stats">
        <div class="stat"><b>${active.length}</b><span>Valores priorizados</span></div>
        <div class="stat"><b>${actors().length}</b><span>Usuarios no previstos</span></div>
        <div class="stat"><b>${ts.length}</b><span>Tensiones éticas</span></div>
        <div class="stat"><b>${solved}</b><span>Respuestas diseñadas</span></div>
      </div>

      <section class="panel">
        <div class="panel-head"><div><span class="kicker">01 · Valores del juego</span><h2>Tus valores más priorizados</h2></div></div>
        ${scores.length ? `<div class="ranking">${scores.map((s, i) => `
          <div class="rank-row ${active.includes(s.id) ? '' : 'off'}">
            <span class="pos">${pad(i + 1)}</span><span class="name">${esc(vName(s.id))}</span>
            <span class="meter"><i style="width:${Math.round((s.score / max) * 100)}%"></i></span><span class="score">${s.score}</span>
          </div>`).join('')}</div>` : '<div class="empty">Aún no se responden cartas en la fase 01.</div>'}
      </section>

      <section class="panel">
        <div class="panel-head"><div><span class="kicker">02 · Usuarios no previstos</span><h2>Personajes desbloqueados</h2></div></div>
        ${actors().length ? `<div class="table-wrap"><table class="matrix-table">
          <thead><tr><th></th><th>Usuario</th><th>Dimensión</th><th>Vulnerabilidad</th><th>Descripción</th></tr></thead>
          <tbody>${actors().map((a) => `<tr><td><span class="badge v${a.vuln}" style="width:28px;height:28px;font-size:10px">${actorCode(a.id)}</span></td>
            <td><b>${esc(a.name)}</b></td><td class="dim-cell">${esc(dimName(a.dim))}</td><td>${D.vulnLabels[a.vuln]}</td><td class="dim-cell">${esc(a.desc || '—')}</td></tr>`).join('')}</tbody>
        </table></div>` : '<div class="empty">Sin usuarios identificados todavía.</div>'}
      </section>

      <section class="panel">
        <div class="panel-head"><div><span class="kicker">03 · Tensiones éticas</span><h2>Ordenadas por prioridad</h2></div></div>
        ${ts.length ? `<div class="table-wrap"><table class="matrix-table">
          <thead><tr><th>Valor</th><th>Usuario</th><th>Consecuencia</th><th>Frec. × Int. × Vuln.</th><th>Prioridad</th></tr></thead>
          <tbody>${ts.map((t) => { const a = actorById(t.actorId); const p = priority(t); const lv = prioLevel(p); return `<tr>
            <td><b>${esc(vName(t.valueId))}</b></td><td>${esc(a.name)}</td><td>${esc(t.consequence)}</td>
            <td class="dim-cell">${t.freq} × ${t.intensity} × ${a.vuln} = ${p}</td><td><span class="prio l${lv.n}">${lv.label}</span></td></tr>`; }).join('')}</tbody>
        </table></div>` : '<div class="empty">Sin tensiones registradas.</div>'}
      </section>

      <section class="panel">
        <div class="panel-head"><div><span class="kicker">04 · Respuestas éticas</span><h2>Matriz de acción</h2></div></div>
        ${withResp.length ? actionTable(withResp) : '<div class="empty">Aún no hay respuestas diseñadas.</div>'}
      </section>

      ${notes.length ? `
      <section class="panel">
        <div class="panel-head"><div><span class="kicker">Bitácora</span><h2>Notas de la conversación</h2></div></div>
        <div class="notes-list">${notes.map((x) => `<div><small>Carta ${pad(x.i + 1)} · ${esc(x.c.title)}</small>${esc(x.n)}</div>`).join('')}</div>
      </section>` : ''}

      <nav class="phase-nav"><button class="btn btn-text" data-act="goto" data-n="${maxPhase()}">${I.back} Volver al recorrido</button><span></span></nav>
    `;
  }

  /* =========================================================
     MODALES
     ========================================================= */
  function openModal(html, opts = {}) {
    ui.modal = opts;
    modalRoot.innerHTML = `<div class="modal-backdrop" data-backdrop><div class="modal ${opts.wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="modal-title">${html}</div></div>`;
    const first = modalRoot.querySelector('[autofocus], .modal button, .modal input');
    first?.focus();
  }
  function closeModal() {
    ui.modal = null;
    modalRoot.innerHTML = '';
    if (location.hash === '#/proyectos') history.replaceState(null, '', '#/');
  }
  const modalHead = (kicker, title) => `<div class="modal-head"><div><span class="kicker">${kicker}</span><h2 id="modal-title">${title}</h2></div><button class="icon-btn" data-act="modal-close" aria-label="Cerrar">${I.x}</button></div>`;

  function confirmModal({ kicker = 'Confirmar', title, body, ok = 'Confirmar', danger = false, onOk }) {
    openModal(`${modalHead(kicker, esc(title))}<p>${body}</p>
      <div class="actions"><button class="btn btn-text" data-act="modal-close">Cancelar</button>
      <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-act="modal-ok">${esc(ok)}</button></div>`, { onOk });
  }

  function projectSummary(p) {
    const n = D.cards.filter((c) => (p.phase1?.answers?.[c.id]?.options || []).length).length;
    return `${n}/8 cartas · ${(p.phase2?.actors || []).length} usuarios · ${(p.phase3?.tensions || []).length} tensiones`;
  }

  function openProjectsModal() {
    const list = S.list();
    openModal(`
      ${modalHead('Este navegador', 'Mis proyectos')}
      <p>Los proyectos se guardan en este navegador. Para llevarlos a otro dispositivo usa el enlace o el archivo.</p>
      ${list.length ? `<div class="proj-list">${list.map((p) => `
        <div class="proj ${project && p.id === project.id ? 'current' : ''}">
          <div><strong>${esc(p.name || 'Sin nombre')}</strong><small>${projectSummary(p)} · ${fmtDate(p.updatedAt)}</small></div>
          <div class="acts">
            <button class="btn btn-ghost btn-sm" data-act="proj-open" data-id="${p.id}">${project && p.id === project.id ? 'Abierto' : 'Abrir'}</button>
            <button class="icon-btn" data-act="proj-del" data-id="${p.id}" aria-label="Eliminar ${esc(p.name || 'proyecto')}">${I.x}</button>
          </div>
        </div>`).join('')}</div>` : '<div class="empty">Todavía no hay proyectos en este navegador.</div>'}
      <div class="actions">
        <button class="btn btn-ghost" data-act="import-file">${I.upload} Cargar archivo</button>
        <button class="btn btn-primary" data-act="new-project">${I.plus} Nuevo proyecto</button>
      </div>`, { wide: true });
  }

  function openResumeModal() {
    const list = S.list();
    openModal(`
      ${modalHead('Retomar', 'Continúa donde lo dejaste')}
      ${list.length ? `<div class="label" style="margin-bottom:10px">En este navegador</div>
      <div class="proj-list">${list.slice(0, 4).map((p) => `
        <div class="proj"><div><strong>${esc(p.name || 'Sin nombre')}</strong><small>${projectSummary(p)} · ${fmtDate(p.updatedAt)}</small></div>
        <div class="acts"><button class="btn btn-ghost btn-sm" data-act="proj-open" data-id="${p.id}">Abrir</button></div></div>`).join('')}</div>
      <div class="divider"></div>` : ''}
      <form data-form="paste-link" class="field">
        <label for="paste-link">Pega un enlace de Ethos</label>
        <div class="add-row"><input id="paste-link" class="input" name="link" placeholder="https://…/#/a/…" autocomplete="off"><button class="btn btn-primary btn-sm" type="submit">Abrir</button></div>
      </form>
      <div class="divider"></div>
      <div class="actions" style="justify-content:space-between;margin-top:0">
        <button class="btn btn-ghost" data-act="import-file">${I.upload} Cargar archivo .json</button>
        <button class="btn btn-text" data-act="new-project">${I.plus} Empezar uno nuevo</button>
      </div>`);
  }

  async function openShareModal() {
    if (saveTimer) persist();
    openModal(`
      ${modalHead('Guardar y compartir', 'Lleva este proyecto a otro dispositivo')}
      <p>Este enlace contiene una copia completa del proyecto. Ábrelo en otro computador o celular para continuar desde ahí. Si sigues editando, genera un enlace nuevo.</p>
      <textarea class="textarea linkbox" id="share-link" readonly aria-label="Enlace del proyecto">Generando enlace…</textarea>
      <p class="faint" style="font-size:13px;margin-top:10px">Cualquier persona con el enlace podrá ver el contenido. No incluye datos de cuenta: no hay cuentas.</p>
      <div class="actions">
        <button class="btn btn-ghost" data-act="export">${I.download} Descargar archivo</button>
        <button class="btn btn-primary" data-act="copy-link">${I.share} Copiar enlace</button>
      </div>`);
    try {
      const url = await S.shareUrl(project);
      const box = document.getElementById('share-link');
      if (box) box.value = url;
      ui.shareUrl = url;
    } catch (e) {
      const box = document.getElementById('share-link');
      if (box) box.value = 'No se pudo generar el enlace. Usa “Descargar archivo”.';
    }
  }

  async function openShared(code) {
    let incoming;
    try {
      incoming = normalize(await S.decode(code));
    } catch (e) {
      history.replaceState(null, '', '#/');
      ui.route = 'landing';
      render();
      toast(e.message || 'El enlace no es válido.');
      return;
    }
    ui.route = 'landing';
    render();
    offerImport(incoming, 'enlace');
  }

  function offerImport(incoming, source) {
    const local = S.get(incoming.id);
    const newer = local && local.updatedAt > incoming.updatedAt;
    ui.pendingImport = incoming;
    openModal(`
      ${modalHead('Abrir desde ' + source, esc(incoming.name || 'Proyecto sin nombre'))}
      <p>${projectSummary(incoming)}<br><span class="faint">Guardado el ${fmtDate(incoming.updatedAt)}</span></p>
      ${local ? `<p>Ya tienes este proyecto en este navegador${newer ? ' <b>con cambios más recientes</b>' : ''}. ¿Qué quieres hacer?</p>` : '<p>Se guardará en este navegador para que puedas seguir trabajando.</p>'}
      <div class="actions">
        ${local ? `<button class="btn btn-ghost" data-act="import-copy">Guardar como copia</button>
          <button class="btn ${newer ? 'btn-danger' : 'btn-primary'}" data-act="import-replace">Reemplazar mi versión</button>`
        : `<button class="btn btn-text" data-act="modal-close">Cancelar</button><button class="btn btn-primary" data-act="import-replace">Abrir proyecto</button>`}
      </div>`);
    history.replaceState(null, '', '#/');
  }

  function acceptImport(asCopy) {
    const p = ui.pendingImport;
    if (!p) return;
    if (asCopy) {
      p.id = uid();
      p.name = (p.name || 'Proyecto') + ' (copia)';
    }
    project = p;
    ui.pendingImport = null;
    S.put(project);
    S.setCurrentId(project.id);
    closeModal();
    toast('Proyecto abierto ✓');
    go('#/fase/' + maxPhase());
  }

  function pickFile() {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json,application/json';
    inp.onchange = async () => {
      const f = inp.files[0];
      if (!f) return;
      try {
        offerImport(normalize(await S.readFile(f)), 'archivo');
      } catch (e) {
        toast(e.message || 'Archivo no válido.');
      }
    };
    inp.click();
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const box = document.getElementById('share-link');
      if (box) { box.focus(); box.select(); }
      try { return document.execCommand('copy'); } catch (_) { return false; }
    }
  }

  /* =========================================================
     ACCIONES
     ========================================================= */
  function addActor({ name, dim, vuln = 2, src = null, desc = '' }) {
    actors().push({ id: uid(), name: name.trim(), dim, vuln, src, desc });
  }

  function removeActor(id) {
    const p = project;
    p.phase2.actors = p.phase2.actors.filter((a) => a.id !== id);
    const gone = p.phase3.tensions.filter((t) => t.actorId === id).map((t) => t.id);
    p.phase3.tensions = p.phase3.tensions.filter((t) => t.actorId !== id);
    gone.forEach((tid) => delete p.phase4.responses[tid]);
    if (ui.selectedActor === id) ui.selectedActor = null;
  }

  function assign(valueId, actorId) {
    const a = actorById(actorId);
    if (!a || !D.values[valueId]) return;
    if (project.phase3.tensions.some((t) => t.valueId === valueId && t.actorId === actorId)) {
      toast(`${a.name} ya está en ${vName(valueId)}.`);
      return;
    }
    project.phase3.tensions.push({ id: uid(), valueId, actorId, consequence: D.values[valueId].risk, freq: 2, intensity: 2 });
    toast(`${actorCode(actorId)} → ${vName(valueId)}`);
    commit();
  }

  function startOrContinue() {
    if (!project) { project = blankProject(); persist(); }
    go('#/fase/' + maxPhase());
  }

  const actions = {
    start: startOrContinue,
    home: () => go('#/'),
    resume: openResumeModal,
    projects: openProjectsModal,
    share: openShareModal,
    result: () => go('#/resultado'),
    goto: (el) => {
      const n = +el.dataset.n;
      if (!canEnter(n)) { toast(lockMsg(n)); return; }
      go('#/fase/' + n);
    },
    'modal-close': closeModal,
    'modal-ok': () => { const fn = ui.modal?.onOk; closeModal(); fn && fn(); },
    'new-project': () => {
      if (saveTimer) persist();
      project = blankProject();
      persist();
      closeModal();
      go('#/fase/1');
    },
    'proj-open': (el) => {
      if (saveTimer) persist();
      const p = S.get(el.dataset.id);
      if (!p) return;
      project = normalize(p);
      S.setCurrentId(project.id);
      closeModal();
      go('#/fase/' + maxPhase());
    },
    'proj-del': (el) => {
      const p = S.get(el.dataset.id);
      if (!p) return;
      confirmModal({
        kicker: 'Eliminar', title: '¿Eliminar “' + (p.name || 'Sin nombre') + '”?', ok: 'Eliminar', danger: true,
        body: 'Se borrará de este navegador y no se puede deshacer. Si quieres conservarlo, descárgalo antes como archivo.',
        onOk: () => {
          S.remove(p.id);
          if (project && project.id === p.id) { project = null; ui.route = 'landing'; history.replaceState(null, '', '#/'); render(); }
          openProjectsModal();
          toast('Proyecto eliminado');
        }
      });
    },
    'import-file': pickFile,
    'import-copy': () => acceptImport(true),
    'import-replace': () => acceptImport(false),
    'copy-link': async () => {
      if (!ui.shareUrl) return;
      toast((await copyText(ui.shareUrl)) ? 'Enlace copiado ✓' : 'Selecciona el enlace y cópialo manualmente');
    },
    export: () => { if (saveTimer) persist(); S.exportFile(project); toast('Archivo descargado'); },
    print: () => window.print(),

    /* Fase 1 */
    'card-open': (el) => {
      const id = el.dataset.id;
      if (!project.phase1.revealed.includes(id)) { project.phase1.revealed.push(id); ui.flip = id; persist(); }
      ui.openCard = id;
      render();
      document.getElementById('open-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    'card-random': () => {
      const hidden = D.cards.filter((c) => !project.phase1.revealed.includes(c.id));
      const pick = hidden.length ? hidden : D.cards.filter((c) => !(answer(c.id)?.options || []).length);
      if (!pick.length) { toast('Ya respondieron todas las cartas ✓'); return; }
      const c = pick[Math.floor(Math.random() * pick.length)];
      actions['card-open']({ dataset: { id: c.id } });
    },
    'card-close': () => { ui.openCard = null; render(); },
    'card-next': () => {
      const next = nextUnansweredCard(ui.openCard);
      if (next) actions['card-open']({ dataset: { id: next.id } });
      else { ui.openCard = null; render(); toast('¡Todas las cartas respondidas!'); }
    },
    opt: (el) => {
      const id = el.dataset.id;
      const k = +el.dataset.k;
      const a = project.phase1.answers[id] = project.phase1.answers[id] || { options: [], note: '' };
      a.options = a.options.includes(k) ? a.options.filter((x) => x !== k) : [...a.options, k].sort();
      commit();
    },
    'value-toggle': (el) => {
      const id = el.dataset.id;
      const cur = activeValues();
      project.phase1.selectedValues = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
      commit();
    },

    /* Fase 2 */
    whatif: (el) => {
      const k = +el.dataset.k;
      const src = 'w' + k;
      const existing = actors().find((a) => a.src === src);
      if (existing) removeActor(existing.id);
      else { const w = D.whatIf[k]; addActor({ name: w.name, dim: w.dim, vuln: w.vuln, src }); }
      commit();
    },
    sugg: (el) => {
      const dim = el.dataset.dim;
      const k = +el.dataset.k;
      const src = dim + ':' + k;
      const existing = actors().find((a) => a.src === src);
      if (existing) removeActor(existing.id);
      else addActor({ name: D.dimensions.find((d) => d.id === dim).suggestions[k], dim, src });
      commit();
    },
    'actor-del': (el) => {
      const a = actorById(el.dataset.id);
      const n = project.phase3.tensions.filter((t) => t.actorId === a.id).length;
      if (n) {
        confirmModal({ title: '¿Eliminar a ' + a.name + '?', body: `También se eliminarán sus ${n} tensión(es) y respuestas asociadas.`, ok: 'Eliminar', danger: true, onOk: () => { removeActor(a.id); commit(); } });
      } else { removeActor(a.id); commit(); }
    },
    'actor-vuln': (el) => { const a = actorById(el.dataset.id); a.vuln = +el.dataset.v; commit(); },

    /* Fase 3 */
    'actor-select': (el) => { ui.selectedActor = ui.selectedActor === el.dataset.id ? null : el.dataset.id; render(); },
    bubble: (el) => {
      if (!ui.selectedActor) { toast('Primero selecciona (o arrastra) un actor.'); return; }
      assign(el.dataset.id, ui.selectedActor);
    },
    'tension-del': (el) => {
      const id = el.dataset.id;
      project.phase3.tensions = project.phase3.tensions.filter((t) => t.id !== id);
      delete project.phase4.responses[id];
      commit();
    },
    't-freq': (el) => { const t = project.phase3.tensions.find((x) => x.id === el.dataset.id); t.freq = +el.dataset.v; commit(); },
    't-int': (el) => { const t = project.phase3.tensions.find((x) => x.id === el.dataset.id); t.intensity = +el.dataset.v; commit(); },
    focus: (el) => { project.phase3.focusValue = el.dataset.id; commit(); },

    /* Fase 4 */
    'item-sugg': (el) => { project.phase4.items.push({ id: uid(), name: D.itemSuggestions[+el.dataset.k], effect: '' }); commit(); },
    'item-del': (el) => {
      const id = el.dataset.id;
      project.phase4.items = project.phase4.items.filter((it) => it.id !== id);
      Object.values(project.phase4.responses).forEach((r) => { if (r.itemId === id) r.itemId = ''; });
      commit();
    },
    strat: (el) => {
      const r = response(el.dataset.id);
      const m = el.dataset.m;
      r.strategies = r.strategies.includes(m) ? r.strategies.filter((x) => x !== m) : [...r.strategies, m];
      commit();
    },
    check: (el) => { const r = response(el.dataset.id); r.checks[el.dataset.c] = !r.checks[el.dataset.c]; commit(); }
  };

  function lockMsg(n) {
    if (!req[2]()) return 'Responde al menos 4 cartas en la fase 01.';
    if (n >= 3 && actors().length < 2) return 'Identifica al menos 2 usuarios no previstos en la fase 02.';
    if (n >= 3 && !activeValues().length) return 'Selecciona al menos un valor en la fase 01.';
    if (n >= 4 && !tensions().length) return 'Crea al menos una tensión en la fase 03.';
    return 'Completa la fase anterior.';
  }

  /* ---------- Eventos delegados ---------- */
  document.addEventListener('click', (e) => {
    if (e.target.matches('[data-backdrop]')) { closeModal(); return; }
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const fn = actions[el.dataset.act];
    if (!fn) return;
    if (el.tagName === 'A') e.preventDefault();
    fn(el, e);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ui.modal) closeModal();
  });

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-form]');
    if (!form) return;
    e.preventDefault();
    const kind = form.dataset.form;
    const val = (form.elements.name?.value || form.elements.link?.value || '').trim();
    if (!val) return;
    if (kind === 'custom-actor') { addActor({ name: val, dim: form.dataset.dim }); commit(); focusAfter(`[data-form="custom-actor"][data-dim="${form.dataset.dim}"] input`); }
    if (kind === 'custom-item') { project.phase4.items.push({ id: uid(), name: val, effect: '' }); commit(); focusAfter('[data-form="custom-item"] input'); }
    if (kind === 'paste-link') {
      const m = val.match(/#\/(?:a|abrir)\/([A-Za-z0-9_-]+)/);
      if (!m) { toast('Ese enlace no parece de Ethos.'); return; }
      closeModal();
      openShared(m[1]);
    }
  });

  function focusAfter(sel) {
    requestAnimationFrame(() => document.querySelector(sel)?.focus());
  }

  const binds = {
    name: (v) => { project.name = v; document.querySelectorAll('[data-live="name"]').forEach((n) => (n.textContent = v || 'Sin nombre')); },
    target: (v) => { project.targetUser = v; },
    note: (v, id) => { const a = project.phase1.answers[id] = project.phase1.answers[id] || { options: [], note: '' }; a.note = v; },
    'actor-name': (v, id) => { const a = actorById(id); if (a) a.name = v; },
    'actor-desc': (v, id) => { const a = actorById(id); if (a) a.desc = v; },
    'actor-dim': (v, id) => { const a = actorById(id); if (a) a.dim = v; return true; },
    cons: (v, id) => {
      const t = project.phase3.tensions.find((x) => x.id === id);
      if (t) t.consequence = v;
      const live = document.querySelector(`[data-live="cons-${id}"]`);
      if (live) live.textContent = v || '…';
    },
    'item-name': (v, id) => { const it = project.phase4.items.find((x) => x.id === id); if (it) it.name = v; },
    'item-effect': (v, id) => { const it = project.phase4.items.find((x) => x.id === id); if (it) it.effect = v; },
    'resp-item': (v, id) => { response(id).itemId = v; return true; },
    'resp-sol': (v, id) => { response(id).solution = v; },
    'resp-ben': (v, id) => { response(id).benefit = v; }
  };

  function handleBind(e) {
    const el = e.target.closest('[data-bind]');
    if (!el || !project) return;
    const fn = binds[el.dataset.bind];
    if (!fn) return;
    const isSelect = el.tagName === 'SELECT';
    if (isSelect && e.type === 'input') return;
    const rerender = fn(el.value, el.dataset.id);
    if (rerender && isSelect) commit();
    else persistSoon();
  }
  document.addEventListener('input', handleBind);
  document.addEventListener('change', (e) => { if (e.target.tagName === 'SELECT') handleBind(e); });

  /* Al salir de los campos de texto de fase 2/4, refrescar vistas que dependen de ellos (radar, nombres). */
  document.addEventListener('focusout', (e) => {
    const b = e.target.dataset?.bind;
    if (!b || !['actor-name', 'target', 'item-name'].includes(b)) return;
    setTimeout(() => {
      // Solo re-renderizar si el foco no quedó en otro campo de texto (para no interrumpir la escritura)
      const ae = document.activeElement;
      if (ae && ae.matches && ae.matches('input, textarea, select')) return;
      if (saveTimer) persist();
      const y = window.scrollY;
      render();
      window.scrollTo({ top: y, behavior: 'instant' });
    }, 120);
  });

  /* ---------- Arrastrar y soltar (Fase 3) ---------- */
  document.addEventListener('dragstart', (e) => {
    const el = e.target.closest?.('[data-drag-actor]');
    if (!el) return;
    e.dataTransfer.setData('text/plain', el.dataset.dragActor);
    e.dataTransfer.effectAllowed = 'copy';
  });
  document.addEventListener('dragover', (e) => {
    const b = e.target.closest?.('[data-drop-value]');
    if (!b) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    b.classList.add('drop');
  });
  document.addEventListener('dragleave', (e) => {
    const b = e.target.closest?.('[data-drop-value]');
    if (b && !b.contains(e.relatedTarget)) b.classList.remove('drop');
  });
  document.addEventListener('drop', (e) => {
    const b = e.target.closest?.('[data-drop-value]');
    if (!b) return;
    e.preventDefault();
    b.classList.remove('drop');
    const actorId = e.dataTransfer.getData('text/plain');
    if (actorId) assign(b.dataset.dropValue, actorId);
  });

  /* ---------- Inicio ---------- */
  loadCurrent();
  window.addEventListener('hashchange', route);
  route();
  if (!S.isAvailable()) toast('Tu navegador bloquea el almacenamiento: usa “Descargar archivo” para no perder tu avance.');
})();
