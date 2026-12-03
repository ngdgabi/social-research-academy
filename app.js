(() => {
  const STORAGE_KEY = "sra_state_v1";
  const defaultState = {
    theme: "dark",
    completedChapters: [],
    quizAnswers: {},
    checklistDone: [],
    capstone: {
      topic: "B",
      question: "",
      iv: "",
      dv: "",
      paradigms: "",
      hypotheses: "",
      ethics: "",
      design: "",
      scale: "",
      sampling: "",
      protocol: "",
      analysis: "",
      limitations: ""
    },
    rubric: { r1: 18, r2: 18, r3: 17, r4: 17, r5: 18 }
  };

  let state = loadState();
  let currentView = { type: "home", id: null };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        capstone: { ...defaultState.capstone, ...(parsed.capstone || {}) },
        rubric: { ...defaultState.rubric, ...(parsed.rubric || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    updateProgressUI();
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function prettifyMath(expr) {
    return expr
      .replace(/\\text\{([^}]*)\}/g, "$1")
      .replace(/\\mathbf\{([^}]*)\}/g, "<strong>$1</strong>")
      .replace(/\\sqrt\{\\frac\{([^}]*)\}\{([^}]*)\}\}/g, "√(($1) / ($2))")
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1) / ($2)")
      .replace(/\\sqrt\{([^}]*)\}/g, "√($1)")
      .replace(/\\times/g, "×")
      .replace(/\\pm/g, "±")
      .replace(/\\approx/g, "≈")
      .replace(/\\rightarrow/g, "→")
      .replace(/\\le/g, "≤")
      .replace(/\\ge/g, "≥")
      .replace(/\\stackrel\{\?\}\{=\}/g, "?=")
      .replace(/\\,/g, " ")
      .replace(/\{,\}/g, ",")
      .replace(/\\quad/g, "  ")
      .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
      .replace(/_([0-9a-zA-Z]+)/g, "<sub>$1</sub>")
      .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>");
  }

  function renderInline(text) {
    let s = esc(text);
    // Inline code first
    const codeTokens = [];
    s = s.replace(/`([^`]+)`/g, (_, c) => {
      codeTokens.push(`<code>${c}</code>`);
      return `@@CODE${codeTokens.length - 1}@@`;
    });
    // Inline math $...$
    s = s.replace(/\$([^$\n]+)\$/g, (_, m) => `<span class="math-inline">${prettifyMath(m)}</span>`);
    // Markdown links [label](url) - avoid raw local file:// in webview
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      if (url.startsWith("file://")) return `<strong>${label}</strong>`;
      return `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
    });
    // Bold & italic
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    // Restore code
    s = s.replace(/@@CODE(\d+)@@/g, (_, i) => codeTokens[Number(i)]);
    return s;
  }

  function renderMarkdown(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    let html = "";
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Code block / mermaid block
      if (line.trim().startsWith("```")) {
        const lang = line.trim().slice(3).trim();
        i++;
        const buf = [];
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          buf.push(lines[i]);
          i++;
        }
        i++;
        if (lang === "mermaid") {
          continue; // Interactive roadmaps render natively in Part/Home views
        }
        html += `<pre><code>${esc(buf.join("\n"))}</code></pre>`;
        continue;
      }

      // Display math $$...$$
      if (line.trim().startsWith("$$")) {
        let content = line.trim().slice(2);
        if (content.endsWith("$$") && content.length > 2) {
          content = content.slice(0, -2);
          i++;
        } else {
          i++;
          const buf = [content];
          while (i < lines.length && !lines[i].trim().endsWith("$$")) {
            buf.push(lines[i]);
            i++;
          }
          if (i < lines.length) {
            buf.push(lines[i].trim().replace(/\$\$$/, ""));
            i++;
          }
          content = buf.join(" ");
        }
        html += `<div class="math-block">${prettifyMath(esc(content.trim()))}</div>`;
        continue;
      }

      // Horizontal rule
      if (/^---+\s*$/.test(line.trim())) {
        html += "<hr style='border:none;border-top:1px solid var(--border);margin:22px 0;' />";
        i++;
        continue;
      }

      // Headings
      const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        const lvl = hMatch[1].length;
        const secM = hMatch[2].match(/^(\d+)\.(\d+)/);
        const idAttr = secM ? ` id="sec-${secM[1]}-${secM[2]}"` : "";
        html += `<h${lvl}${idAttr}>${renderInline(hMatch[2])}</h${lvl}>`;
        i++;
        continue;
      }

      // Blockquote / GitHub Alert
      if (line.trim().startsWith(">")) {
        const qLines = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          qLines.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        const alertMatch = qLines[0].match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]$/i);
        if (alertMatch) {
          const kind = alertMatch[1].toLowerCase();
          const labels = { note: "Megjegyzés", tip: "Gyakorlati tipp / Műhely", important: "Fontos", warning: "Figyelem", caution: "Kritikus szabály" };
          const bodyHtml = renderMarkdown(qLines.slice(1).join("\n"));
          html += `<div class="alert alert-${kind}"><div class="alert-title">${labels[kind] || kind}</div>${bodyHtml}</div>`;
        } else {
          html += `<blockquote>${renderMarkdown(qLines.join("\n"))}</blockquote>`;
        }
        continue;
      }

      // Markdown table
      if (line.trim().startsWith("|") && i + 1 < lines.length && /^\|\s*[:\-| ]+\|$/.test(lines[i + 1].trim())) {
        const parseRow = (r) => r.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
        const headers = parseRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        html += `<div class="table-wrap"><table><thead><tr>${headers.map(h => `<th>${renderInline(h)}</th>`).join("")}</tr></thead><tbody>`;
        for (const r of rows) {
          html += `<tr>${r.map(c => `<td>${renderInline(c)}</td>`).join("")}</tr>`;
        }
        html += `</tbody></table></div>`;
        continue;
      }

      // Unordered list
      if (/^\s*[-*]\s+/.test(line)) {
        html += "<ul>";
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          const item = lines[i].replace(/^\s*[-*]\s+/, "");
          html += `<li>${renderInline(item)}</li>`;
          i++;
        }
        html += "</ul>";
        continue;
      }

      // Ordered list
      if (/^\s*\d+\.\s+/.test(line)) {
        html += "<ol>";
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          const item = lines[i].replace(/^\s*\d+\.\s+/, "");
          html += `<li>${renderInline(item)}</li>`;
          i++;
        }
        html += "</ol>";
        continue;
      }

      // Empty line
      if (!line.trim()) {
        i++;
        continue;
      }

      // Paragraph
      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].trim().startsWith("#") &&
        !lines[i].trim().startsWith(">") &&
        !lines[i].trim().startsWith("```") &&
        !lines[i].trim().startsWith("$$") &&
        !lines[i].trim().startsWith("|") &&
        !/^\s*[-*]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i]) &&
        !/^---+\s*$/.test(lines[i].trim())
      ) {
        pLines.push(lines[i]);
        i++;
      }
      html += `<p>${renderInline(pLines.join(" "))}</p>`;
    }
    return html;
  }

  // THEME & PROGRESS
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀" : "☾";
  }

  function calcProgress() {
    const chTotal = window.ACADEMY_DOCS.chapters.length; // 15
    const qTotal = window.COURSE_META.quizzes.length; // 24
    const clTotal = window.COURSE_META.checklist12.length; // 12
    const chDone = state.completedChapters.length;
    const qCorrect = window.COURSE_META.quizzes.filter(q => state.quizAnswers[q.id] === q.answer).length;
    const clDone = state.checklistDone.length;
    const pct = Math.round(((chDone + qCorrect + clDone) / (chTotal + qTotal + clTotal)) * 100);
    return { pct, chDone, chTotal, qCorrect, qTotal, clDone, clTotal };
  }

  function updateProgressUI() {
    const p = calcProgress();
    const el = document.getElementById("progressText");
    if (el) el.textContent = `${p.pct}%`;
    renderSidebarChapters();
  }

  // SIDEBAR
  function renderSidebarChapters() {
    const nav = document.getElementById("chapterNav");
    if (!nav) return;
    nav.innerHTML = window.COURSE_META.parts.map(part => {
      const chs = window.ACADEMY_DOCS.chapters.filter(c => c.part === part.id);
      const partDoneCount = chs.filter(c => state.completedChapters.includes(c.id)).length;
      return `
        <div class="part-group">
          <button class="part-group-btn" data-part="${part.id}">
            <span><span class="part-dot" style="background:${part.color}"></span>${part.roman} (${partDoneCount}/${chs.length})</span>
            <span style="font-size:11px;color:var(--text-muted)">Útvonal →</span>
          </button>
          ${chs.map(c => {
            const isDone = state.completedChapters.includes(c.id);
            const isActive = currentView.type === "chapter" && currentView.id === c.num;
            return `
              <button class="ch-btn ${isActive ? "active" : ""}" data-ch="${c.num}">
                <span>${c.num}. ${esc(c.title)}</span>
                ${isDone ? '<span class="ch-check">✓</span>' : ""}
              </button>
            `;
          }).join("")}
        </div>
      `;
    }).join("");

    nav.querySelectorAll(".part-group-btn").forEach(btn => {
      btn.addEventListener("click", () => navigate({ type: "part", id: Number(btn.dataset.part) }));
    });
    nav.querySelectorAll(".ch-btn").forEach(btn => {
      btn.addEventListener("click", () => navigate({ type: "chapter", id: Number(btn.dataset.ch) }));
    });
  }

  function setActiveSidebarNav() {
    document.querySelectorAll(".sidebar .nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === currentView.type);
    });
    renderSidebarChapters();
  }

  function navigate(view) {
    currentView = view;
    setActiveSidebarNav();
    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.remove("open");

    const main = document.getElementById("mainContent");
    if (view.type === "home") renderHome(main);
    else if (view.type === "part") renderPart(main, view.id);
    else if (view.type === "chapter") renderChapter(main, view.id);
    else if (view.type === "labs") renderLabs(main);
    else if (view.type === "capstone") renderCapstone(main);
    else if (view.type === "quiz") renderQuiz(main, view.id || 0);
    else if (view.type === "instructor") renderInstructor(main);
    else if (view.type === "checklist") renderChecklist(main);
    else if (view.type === "media" && window.SRA_ENHANCEMENTS) window.SRA_ENHANCEMENTS.renderMediaView(main);

    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.SRA_ENHANCEMENTS) window.SRA_ENHANCEMENTS.onViewRendered(view, main);
  }

  // ==================== VIEW 1: HOME ====================
  function renderHome(main) {
    const p = calcProgress();
    main.innerHTML = `
      <section class="hero">
        <div class="hero-badge">Teljes Interaktív Oktatási Csomag • Önálló tanulás + Oktatói kézikönyv</div>
        <h1>A társadalomkutatás alapjai — Gyakorlati Akadémia</h1>
        <p>Earl Babbie klasszikus tankönyvének (<em>The Basics of Social Research, 4. kiadás</em>) teljes, gyakorlatorientált feldolgozása: 4 rész, 15 fejezet, részenkénti oktatási útvonalak, 4 interaktív módszertani labor, végigvezetett Capstone-projekt, 24+4 önellenőrző kvíz/esettanulmány és 14 hetes oktatói tematika.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn" id="startPart1Btn">I. Rész Oktatási Útvonal indítása →</button>
          <button class="btn secondary" id="goLabsBtn">Interaktív Laborok (4)</button>
          <button class="btn secondary" id="goCapstoneBtn">Capstone Munkafüzet</button>
          <button class="btn secondary" id="goQuizBtn">Önellenőrző Kvízek</button>
        </div>
      </section>

      <section class="stat-row">
        <div class="stat-card">
          <div class="stat-val">${p.chDone} / ${p.chTotal}</div>
          <div class="stat-label">Elvégzett fejezetek</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">${p.qCorrect} / ${p.qTotal}</div>
          <div class="stat-label">Helyes kvízválaszok</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">${p.clDone} / ${p.clTotal}</div>
          <div class="stat-label">12 pontos gyorsteszt</div>
        </div>
        <div class="stat-card">
          <div class="stat-val" style="color:var(--emerald)">${p.pct}%</div>
          <div class="stat-label">Összesített haladás</div>
        </div>
      </section>

      <h2 style="margin-bottom:6px;color:var(--text-strong);">Teljes Oktatási Útvonal (4 Rész → 4 Kézzelfogható Kimenet)</h2>
      <p style="margin-top:0;color:var(--text-muted);font-size:14px;">Kattints bármelyik részre a saját részletes oktatási útvonalához, ütemtervéhez és fejezeteihez!</p>

      <div class="pathway-grid">
        ${window.COURSE_META.parts.map(part => {
          const done = part.chapters.filter(n => state.completedChapters.includes(`ch${n}`)).length;
          return `
            <div class="pathway-card" style="border-top-color:${part.color}" data-open-part="${part.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="pathway-tag" style="color:${part.color}">${part.roman} • ${part.hours}</span>
                <span style="font-size:12px;color:var(--text-muted)">${done}/${part.chapters.length} kész</span>
              </div>
              <h3 class="pathway-title">${esc(part.title)}</h3>
              <p style="font-size:13px;color:var(--text-muted);margin:0;">${esc(part.summary)}</p>
              <div class="pathway-outcome"><strong>Kimenet:</strong> ${esc(part.outcome)}</div>
              <div style="margin-top:auto;font-size:12.5px;font-weight:700;color:${part.color};">Útvonal és fejezetek megnyitása →</div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Önálló tanulási ajánlott menetrend</h3>
          <ol style="font-size:13.5px;padding-left:20px;margin:0;">
            <li><strong>Válassz Capstone-témát</strong> (Távmunka / Közösségi média / Mentorprogram / Saját).</li>
            <li>Haladj végig az <strong>I–IV. rész oktatási útvonalán</strong>, jelöld be a kész fejezeteket.</li>
            <li>Próbáld ki a <strong>4 Interaktív Labort</strong> (mintavételi hiba, 3-változós diagnosztika, kérdőív-klinika, módszerválasztó).</li>
            <li>Minden Rész végén töltsd ki az <strong>Önellenőrző Kvízt</strong> (cél: ≥80%) és a <strong>Capstone munkalapot</strong>!</li>
          </ol>
        </div>
        <div class="card">
          <h3>Oktatóknak &amp; Trénereknek (14 hét)</h3>
          <p style="font-size:13.5px;color:var(--text-muted);margin-top:0;">A <strong>14 Hetes Tematika &amp; Oktatói</strong> modulban komplett <em>flipped classroom</em> ütemtervet, 4 perc-pontos 90 perces műhely-óratervet (IRB szerepjáték, Skálaépítő labor, Kérdőív-klinika, Szociológiai diagnosztika) és interaktív 100 pontos értékelési rubrikát találsz.</p>
          <button class="btn secondary" id="goInstructorBtn">14 Hetes Tematika megnyitása →</button>
        </div>
      </div>
    `;

    document.getElementById("startPart1Btn").onclick = () => navigate({ type: "part", id: 1 });
    document.getElementById("goLabsBtn").onclick = () => navigate({ type: "labs" });
    document.getElementById("goCapstoneBtn").onclick = () => navigate({ type: "capstone" });
    document.getElementById("goQuizBtn").onclick = () => navigate({ type: "quiz", id: 0 });
    document.getElementById("goInstructorBtn").onclick = () => navigate({ type: "instructor" });
    main.querySelectorAll("[data-open-part]").forEach(el => {
      el.addEventListener("click", () => navigate({ type: "part", id: Number(el.dataset.openPart) }));
    });
  }

  // ==================== VIEW 2: PART ROADMAP ====================
  function renderPart(main, partId) {
    const part = window.COURSE_META.parts.find(p => p.id === partId);
    if (!part) return renderHome(main);

    const partQuizzes = window.COURSE_META.quizzes.filter(q => q.part === part.id);
    const qCorrect = partQuizzes.filter(q => state.quizAnswers[q.id] === q.answer).length;

    main.innerHTML = `
      <div class="hero" style="border-left:5px solid ${part.color}">
        <div class="hero-badge" style="color:${part.color}">${part.roman} • Oktatási Útvonal • ${part.hours}</div>
        <h1>${esc(part.title)}</h1>
        <p>${esc(part.summary)}</p>
        <div style="font-size:13.5px;color:var(--text-strong);"><strong>Elvárt gyakorlati kimenet:</strong> ${esc(part.outcome)}</div>
      </div>

      <h2 style="color:var(--text-strong);margin-bottom:8px;">Lépésről lépésre oktatási útvonal</h2>
      <div class="step-flow">
        ${part.roadmap.map(s => {
          const isDone = state.completedChapters.includes(`ch${s.ch}`);
          return `
            <div class="step-node" data-go-ch="${s.ch}">
              <div class="step-badge" style="background:${isDone ? "var(--emerald)" : part.color}">${isDone ? "✓" : s.step}</div>
              <div>
                <div style="font-weight:700;color:var(--text-strong);font-size:15px;">${s.ch}. fejezet: ${esc(s.title)} <span style="font-size:12px;color:var(--text-muted);font-weight:500;">(${s.time})</span></div>
                <div class="step-meta"><strong>Tanulási cél:</strong> ${esc(s.goal)}</div>
                <div class="step-meta"><strong>Gyakorlati kimenet:</strong> ${esc(s.deliverable)}</div>
              </div>
              <button class="btn secondary">Megnyitás →</button>
            </div>
          `;
        }).join("")}
      </div>

      <div class="gate-box">
        <div>
          <div style="font-weight:800;color:var(--emerald);font-size:12px;text-transform:uppercase;">${part.roman} – ÖNELLENŐRZŐ KAPU</div>
          <div style="font-weight:600;color:var(--text-strong);margin-top:3px;">${esc(part.gateQuestion)}</div>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">Kvíz eredményed ebben a részben: <strong>${qCorrect}/${partQuizzes.length}</strong></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn emerald" id="partQuizBtn">${part.roman} Kvíz &amp; Esettanulmány</button>
          <button class="btn secondary" id="partCapstoneBtn">Capstone Mérföldkő</button>
          ${part.id < 4 ? `<button class="btn" id="nextPartBtn">Tovább: ${part.id + 1}. Rész →</button>` : `<button class="btn" id="goCheckBtn">12 Pontos Gyorsteszt →</button>`}
        </div>
      </div>
    `;

    main.querySelectorAll("[data-go-ch]").forEach(el => {
      el.addEventListener("click", () => navigate({ type: "chapter", id: Number(el.dataset.goCh) }));
    });
    document.getElementById("partQuizBtn").onclick = () => navigate({ type: "quiz", id: part.id });
    document.getElementById("partCapstoneBtn").onclick = () => navigate({ type: "capstone" });
    const nextBtn = document.getElementById("nextPartBtn");
    if (nextBtn) nextBtn.onclick = () => navigate({ type: "part", id: part.id + 1 });
    const goCheck = document.getElementById("goCheckBtn");
    if (goCheck) goCheck.onclick = () => navigate({ type: "checklist" });
  }

  // ==================== VIEW 3: CHAPTER ====================
  function renderChapter(main, chNum) {
    const ch = window.ACADEMY_DOCS.chapters.find(c => c.num === chNum);
    if (!ch) return renderHome(main);
    const part = window.COURSE_META.parts.find(p => p.id === ch.part);
    const isDone = state.completedChapters.includes(ch.id);

    main.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <button class="ghost-btn" id="backPartBtn">← ${part.roman}: ${esc(part.title)} (Útvonal)</button>
        <button class="btn ${isDone ? "emerald" : "secondary"}" id="toggleDoneBtn">
          ${isDone ? "✓ Fejezet teljesítve" : "○ Megjelölés teljesítettként"}
        </button>
      </div>

      <article class="card md-body">
        ${renderMarkdown(ch.markdown)}
      </article>

      <div class="ch-footer">
        <div>
          ${chNum > 1 ? `<button class="btn secondary" id="prevChBtn">← ${chNum - 1}. fejezet</button>` : ""}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn secondary" id="chQuizBtn">${part.roman} Kvíz</button>
          ${chNum < 15 ? `<button class="btn" id="nextChBtn">Következő: ${chNum + 1}. fejezet →</button>` : `<button class="btn emerald" id="finishBtn">12 Pontos Gyorsteszt →</button>`}
        </div>
      </div>
    `;

    document.getElementById("backPartBtn").onclick = () => navigate({ type: "part", id: ch.part });
    document.getElementById("toggleDoneBtn").onclick = () => {
      if (state.completedChapters.includes(ch.id)) {
        state.completedChapters = state.completedChapters.filter(x => x !== ch.id);
      } else {
        state.completedChapters.push(ch.id);
      }
      saveState();
      renderChapter(main, chNum);
    };
    const prev = document.getElementById("prevChBtn");
    if (prev) prev.onclick = () => navigate({ type: "chapter", id: chNum - 1 });
    const next = document.getElementById("nextChBtn");
    if (next) next.onclick = () => navigate({ type: "chapter", id: chNum + 1 });
    const fin = document.getElementById("finishBtn");
    if (fin) fin.onclick = () => navigate({ type: "checklist" });
    document.getElementById("chQuizBtn").onclick = () => navigate({ type: "quiz", id: ch.part });
  }

  // ==================== VIEW 4: INTERACTIVE LABS ====================
  function renderLabs(main) {
    main.innerHTML = `
      <div class="hero">
        <div class="hero-badge">4 Interaktív Módszertani Labor</div>
        <h1>Gyakorlati Szimulátorok és Kalkulátorok</h1>
        <p>Próbáld ki élőben Earl Babbie legfontosabb kutatásmódszertani eszközeit: mintavételi hiba kalkulátor, többváltozós szociológiai diagnosztika, interaktív kérdőív-klinika és módszerválasztó döntési mátrix.</p>
      </div>

      <!-- LAB 1 -->
      <section class="lab-card">
        <h2>Labor 1: Mintavételi Hiba &amp; Konfidenciaintervallum Kalkulátor (7. fejezet)</h2>
        <p style="font-size:13.5px;color:var(--text-muted);">Teszteld, hogyan csökken a mintavételi hiba a mintaméret (<em>n</em>) növelésével, és miért adja az 50/50%-os megoszlás a legnagyobb hibahatárt!</p>
        <div class="slider-row">
          <label for="nSlider"><strong>Mintaméret (n):</strong></label>
          <input type="range" id="nSlider" min="50" max="2500" step="50" value="400" />
          <strong id="nVal">400 fő</strong>
        </div>
        <div class="slider-row">
          <label for="pSlider"><strong>Mért arány (P):</strong></label>
          <input type="range" id="pSlider" min="5" max="95" step="5" value="50" />
          <strong id="pVal">50%</strong>
        </div>
        <div class="stat-row" style="margin-top:14px;margin-bottom:8px;">
          <div class="stat-card"><div class="stat-val" id="seOut">2,50%</div><div class="stat-label">Standard hiba (s)</div></div>
          <div class="stat-card"><div class="stat-val" id="moeOut" style="color:var(--sky)">±4,90%</div><div class="stat-label">95%-os hibahatár (±1,96s)</div></div>
          <div class="stat-card"><div class="stat-val" id="ciOut" style="color:var(--emerald)">45,1% – 54,9%</div><div class="stat-label">95%-os konfidenciaintervallum</div></div>
        </div>
        <div class="ci-bar-wrap">
          <div id="ciBand" class="ci-band"></div>
          <div id="ciPoint" class="ci-point"></div>
        </div>
        <div id="ciNote" style="font-size:13px;color:var(--text-muted);"></div>
      </section>

      <!-- LAB 2 -->
      <section class="lab-card">
        <h2>Labor 2: Szociológiai Diagnosztika &amp; 3-Változós Kereszttábla (14. fejezet)</h2>
        <p style="font-size:13.5px;color:var(--text-muted);">Kapcsold be a <strong>3. kontrollváltozót</strong>, és figyeld meg, hogyan változik meg gyökeresen a következtetés! Emlékeztető: <em>oszlopban 100% → sorban olvasunk!</em></p>
        <div class="pill-tabs">
          <button class="pill-tab active" data-diag="remote2">Távmunka → Kiégés (2 változó)</button>
          <button class="pill-tab" data-diag="remote3">Távmunka × Vezetői támogatás (3 változó!)</button>
          <button class="pill-tab" data-diag="wage3">Bérkülönbség × Szolgálati idő (Diagnosztika)</button>
        </div>
        <div id="diagOutput"></div>
      </section>

      <!-- LAB 3 -->
      <section class="lab-card">
        <h2>Labor 3: Interaktív Kérdőív-klinika (9. fejezet)</h2>
        <p style="font-size:13.5px;color:var(--text-muted);">Kattints a hibás kérdésekre a diagnózis és a Babbie 9 aranyszabálya szerinti javítás megjelenítéséhez:</p>
        <div id="clinicList"></div>
      </section>

      <!-- LAB 4 -->
      <section class="lab-card">
        <h2>Labor 4: Módszerválasztó Döntési Mátrix (III. Rész)</h2>
        <div class="field-group">
          <label for="methodGoal">Válaszd ki a kutatási célodat:</label>
          <select id="methodGoal">
            <option value="causal">Szigorú ok–okozati hatás bizonyítása (kontrollált környezetben)</option>
            <option value="large">Nagy populáció attitűdjeinek, arányainak reprezentatív leírása</option>
            <option value="deep">Mély megértés, rejtett folyamatok és életvilág feltárása természetes közegben</option>
            <option value="unobtrusive">Reaktivitásmentes vizsgálat (média, szövegek, történelmi vagy statisztikai adatok)</option>
            <option value="eval">Valódi beavatkozás, képzés vagy mentorprogram hatékonyságának mérése</option>
          </select>
        </div>
        <div id="methodResult" class="card" style="background:var(--bg);box-shadow:none;"></div>
      </section>
    `;

    // Wire Lab 1
    const updateLab1 = () => {
      const n = Number(document.getElementById("nSlider").value);
      const pPct = Number(document.getElementById("pSlider").value);
      const P = pPct / 100;
      const Q = 1 - P;
      const se = Math.sqrt((P * Q) / n) * 100;
      const moe = 1.96 * se;
      const low = Math.max(0, pPct - moe);
      const high = Math.min(100, pPct + moe);
      document.getElementById("nVal").textContent = `${n} fő`;
      document.getElementById("pVal").textContent = `${pPct}%`;
      document.getElementById("seOut").textContent = `${se.toFixed(2).replace(".", ",")}%`;
      document.getElementById("moeOut").textContent = `±${moe.toFixed(2).replace(".", ",")}%`;
      document.getElementById("ciOut").textContent = `${low.toFixed(1).replace(".", ",")}% – ${high.toFixed(1).replace(".", ",")}%`;
      document.getElementById("ciBand").style.left = `${low}%`;
      document.getElementById("ciBand").style.width = `${high - low}%`;
      document.getElementById("ciPoint").style.left = `${pPct}%`;
      document.getElementById("ciNote").innerHTML = n >= 1000
        ? "<strong>Tipp:</strong> 1000 fő felett a hibahatár csökkentése már csak nagyon drágán érhető el (a hiba felezéséhez 4× nagyobb minta kell!)."
        : "<strong>Tipp:</strong> Próbáld meg négyszerezni a mintaméretet (pl. 400 → 1600): a hibahatár pontosan a felére csökken!";
    };
    document.getElementById("nSlider").oninput = updateLab1;
    document.getElementById("pSlider").oninput = updateLab1;
    updateLab1();

    // Wire Lab 2
    const diagViews = {
      remote2: `
        <div class="table-wrap"><table>
          <thead><tr><th>Kiégés szintje</th><th>Jelenléti (N=120)</th><th>Hibrid (N=160)</th><th>Teljes távmunka (N=120)</th></tr></thead>
          <tbody>
            <tr><td><strong>Magas kiégés</strong></td><td>34%</td><td style="color:var(--emerald);font-weight:700">22%</td><td style="color:var(--rose);font-weight:700">41%</td></tr>
            <tr><td>Alacsony/Mérsékelt</td><td>66%</td><td>78%</td><td>59%</td></tr>
          </tbody>
        </table></div>
        <p style="font-size:13.5px;"><strong>Kétváltozós benyomás:</strong> Látszólag a teljes távmunka okozza a legtöbb kiégést (41% vs. 22%). Most kattints a <strong>3 változó</strong> fülre!</p>
      `,
      remote3: `
        <div class="table-wrap"><table>
          <thead><tr><th>Vezetői támogatás (3. változó)</th><th>Jelenléti</th><th>Hibrid</th><th>Teljes távmunka</th></tr></thead>
          <tbody>
            <tr><td><strong>Magas vezetői támogatás</strong></td><td>20% (N=60)</td><td>16% (N=90)</td><td style="color:var(--emerald);font-weight:700">18% (N=50)</td></tr>
            <tr><td><strong>Alacsony vezetői támogatás</strong></td><td>48% (N=60)</td><td>30% (N=70)</td><td style="color:var(--rose);font-weight:700">57% (N=70)</td></tr>
          </tbody>
        </table></div>
        <div class="alert alert-important" style="padding:12px;border-radius:9px;background:var(--accent-soft);border-left:4px solid var(--accent);font-size:13.5px;">
          <strong>Diagnosztikai felismerés:</strong> Magas vezetői támogatásnál <em>eltűnik</em> a teljes távmunka hátránya (18% vs. 16–20%)! A kiégést nem önmagában a távmunka, hanem az <strong>alacsony vezetői támogatással való interakció</strong> (57%) hajtja.
        </div>
      `,
      wage3: `
        <div class="table-wrap"><table>
          <thead><tr><th>Szolgálati idő a cégnél (Kontroll)</th><th>Férfiak – Magas bér (%)</th><th>Nők – Magas bér (%)</th><th>Különbség</th></tr></thead>
          <tbody>
            <tr><td>0–2 év tapasztalat</td><td>38% (N=80)</td><td>24% (N=85)</td><td style="color:var(--rose)">-14% pont</td></tr>
            <tr><td>3–5 év tapasztalat</td><td>56% (N=90)</td><td>39% (N=80)</td><td style="color:var(--rose)">-17% pont</td></tr>
            <tr><td>6+ év tapasztalat</td><td>74% (N=70)</td><td>52% (N=65)</td><td style="color:var(--rose)">-22% pont</td></tr>
          </tbody>
        </table></div>
        <div class="alert alert-warning" style="padding:12px;border-radius:9px;background:rgba(245,158,11,0.12);border-left:4px solid var(--amber);font-size:13.5px;">
          <strong>Szociológiai diagnosztika (Babbie 14. fej.):</strong> A szolgálati idő kontrollálása után <em>minden egyes kategóriában</em> fennmarad a bérkülönbség — tehát a „férfiak több éve dolgoznak itt” magyarázat cáfolva lett!
        </div>
      `
    };
    const diagOut = document.getElementById("diagOutput");
    diagOut.innerHTML = diagViews.remote2;
    main.querySelectorAll("[data-diag]").forEach(btn => {
      btn.onclick = () => {
        main.querySelectorAll("[data-diag]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        diagOut.innerHTML = diagViews[btn.dataset.diag];
      };
    });

    // Wire Lab 3
    const clinicItems = [
      { bad: "„Ön szerint is felháborítóan drága és rossz minőségű a városi tömegközlekedés?”", err: "Sugalmazó/elfogult ÉS kettős csövű (ár + minőség egyszerre).", fix: "Két külön semleges kérdés: (1) Hogyan értékeli a jegyárakat (1–5)? (2) Mennyire elégedett a pontossággal és tisztasággal (1–5)?" },
      { bad: "„Hány éves Ön? [18–25] [25–35] [35–50] [50–65]”", err: "Nem kölcsönösen kizáró (25, 35, 50 kétszer szerepel) ÉS nem kimerítő (<18 és >65 hiányzik).", fix: "Nyílt arányszintű kérdés (___ év) vagy [18 alatt] [18–24] [25–34] [35–49] [50–64] [65 vagy idősebb]." },
      { bad: "„Nem gondolja, hogy nem szabadna betiltani a rollereket a belvárosban?”", err: "Kettős tagadás — súlyosan félreérthető.", fix: "„Ön szerint engedélyezni vagy korlátozni kellene az elektromos rollerek használatát a belvárosban?”" },
      { bad: "„Mennyire támogatja a 2019-es önkormányzati rendelet 4. § b) pontját?”", err: "Válaszadói kompetencia hiánya — a legtöbben nem ismerik, így találgatnak.", fix: "Először szűrőkérdés (Hallott-e róla?), majd 1 mondatos közérthető összefoglaló a véleménykérdés előtt." }
    ];
    document.getElementById("clinicList").innerHTML = clinicItems.map((it, idx) => `
      <div class="quiz-card" style="margin-bottom:10px;">
        <div style="font-weight:700;color:var(--rose);margin-bottom:8px;">Hibás #${idx + 1}: ${esc(it.bad)}</div>
        <button class="btn secondary" data-reveal-clinic="${idx}">Diagnózis és javítás mutatása</button>
        <div id="clinicSol${idx}" style="display:none;margin-top:10px;" class="quiz-explain">
          <div><strong>Hiba:</strong> ${esc(it.err)}</div>
          <div style="margin-top:5px;"><strong>Javított verzió:</strong> ${esc(it.fix)}</div>
        </div>
      </div>
    `).join("");
    main.querySelectorAll("[data-reveal-clinic]").forEach(btn => {
      btn.onclick = () => {
        const el = document.getElementById(`clinicSol${btn.dataset.revealClinic}`);
        el.style.display = el.style.display === "none" ? "block" : "none";
      };
    });

    // Wire Lab 4
    const methods = {
      causal: { name: "Klasszikus vagy Solomon négycsoportos kísérlet (8. fej.)", pros: "Legmagasabb belső érvényesség, tiszta oksági bizonyítás randomizációval.", cons: "Mesterségesség (alacsonyabb külső érvényesség), etikai korlátok.", pair: "Terepkutatás vagy survey a külső érvényesség megerősítésére." },
      large: { name: "Valószínűségi Kérdőíves Kutatás / Survey (7. és 9. fej.)", pros: "Nagy minta, statisztikai általánosíthatóság, gyors és költséghatékony.", cons: "Felszínesség, alacsony válaszadási arány kockázata, mesterséges válaszopciók.", pair: "10–15 félig strukturált mélyinterjú a „miért?” megértésére (szekvenciális trianguláció)." },
      deep: { name: "Kvalitatív Terepkutatás / Mélyinterjú / Fókuszcsoport (10. fej.)", pros: "Magas érvényesség, rugalmasság, mély kontextuális megértés.", cons: "Alacsonyabb megbízhatóság és nem általánosítható statisztikailag.", pair: "Kvantitatív felmérés vagy meglévő statisztikák a jelenség elterjedtségének mérésére." },
      unobtrusive: { name: "Tartalomelemzés / Meglévő Statisztikák / Összehasonlító Történeti (11. fej.)", pros: "Nulla reaktivitás (nincs Hawthorne-hatás), olcsó, időben visszamenőlegesen is működik.", cons: "Csak rögzített adatokra korlátozódik; meglévő statisztikánál érvényességi/definíciós torzítás.", pair: "Manifeszt + látens kódolás együtt, vagy kiegészítő szakértői interjúk." },
      eval: { name: "Értékelő Kutatás – Kvázi-kísérlet / Többes Idősoros Dizájn (12. fej.)", pros: "Valós élethelyzetben méri a program valódi hatását, nagy gyakorlati haszon.", cons: "Szelekciós torzítás, erős politikai/megrendelői nyomás.", pair: "Kvalitatív fókuszcsoport a programot elhagyókkal (lemorzsolódás okai)." }
    };
    const updateLab4 = () => {
      const m = methods[document.getElementById("methodGoal").value];
      document.getElementById("methodResult").innerHTML = `
        <h3 style="margin-top:0;color:var(--emerald);">${esc(m.name)}</h3>
        <p style="margin:6px 0;font-size:13.5px;"><strong>Erősségek:</strong> ${esc(m.pros)}</p>
        <p style="margin:6px 0;font-size:13.5px;"><strong>Korlátok:</strong> ${esc(m.cons)}</p>
        <p style="margin:6px 0;font-size:13.5px;"><strong>Ajánlott triangulációs pár:</strong> ${esc(m.pair)}</p>
      `;
    };
    document.getElementById("methodGoal").onchange = updateLab4;
    updateLab4();
  }

  // ==================== VIEW 5: CAPSTONE WORKBENCH ====================
  function renderCapstone(main) {
    let tab = "workbench";
    const renderInner = () => {
      const c = state.capstone;
      main.innerHTML = `
        <div class="hero">
          <div class="hero-badge">Végigfutó Gyakorlati Mesterprojekt</div>
          <h1>Capstone Munkafüzet &amp; Teljes Mintamegoldás</h1>
          <p>Dolgozz a saját kutatási projekteden automatikus mentéssel és egykattintásos Markdown-exporttal, vagy tanulmányozd az <strong>A téma (Távmunka, elköteleződés és kiégés)</strong> teljesen kidolgozott mintamegoldását!</p>
          <div class="pill-tabs" style="margin-bottom:0;margin-top:12px;">
            <button class="pill-tab ${tab === "workbench" ? "active" : ""}" id="capTabWork">✎ Saját Kitölthető Munkalap</button>
            <button class="pill-tab ${tab === "model" ? "active" : ""}" id="capTabModel">★ Teljes Mintamegoldás (A téma)</button>
          </div>
        </div>

        ${tab === "model"
          ? `<article class="card md-body">${renderMarkdown(window.ACADEMY_DOCS.capstoneMd)}</article>`
          : `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
                <h2 style="margin:0;">Saját Kutatási Munkalap (automatikusan mentődik)</h2>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button class="btn secondary" id="prefillB">B téma indító betöltése</button>
                  <button class="btn secondary" id="prefillC">C téma indító betöltése</button>
                  <button class="btn emerald" id="exportCapBtn">⬇ Munkalap letöltése (.md)</button>
                </div>
              </div>

              <div class="field-group">
                <label>Kutatási téma / Kérdés</label>
                <input type="text" data-cap="question" value="${esc(c.question)}" placeholder="Pl.: Milyen összefüggés van a közösségi média használata és a közéleti bizalom között?" />
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>I. Mérföldkő – Független változó(k) és attribútumaik</label>
                  <textarea rows="3" data-cap="iv" placeholder="Pl.: Napi közösségi média használat (0–1 óra, 1–3 óra, 3+ óra)...">${esc(c.iv)}</textarea>
                </div>
                <div class="field-group">
                  <label>I. Mérföldkő – Függő és kontrollváltozó(k)</label>
                  <textarea rows="3" data-cap="dv" placeholder="Pl.: Közéleti bizalom indexe (4–20 pont); Kontroll: iskolai végzettség, életkor...">${esc(c.dv)}</textarea>
                </div>
              </div>

              <div class="field-group">
                <label>I. Mérföldkő – 3 Paradigma nézőpontja + Cáfolható hipotézisek (H1, H2, H0)</label>
                <textarea rows="4" data-cap="hypotheses" placeholder="Konfliktus / Szimbolikus interakcionizmus / Funkcionalizmus + Dunlap-szabályoknak megfelelő H1, H2, H0...">${esc(c.hypotheses)}</textarea>
              </div>

              <div class="field-group">
                <label>I. Mérföldkő – Etikai kockázatok (anonimitás vs. bizalmasság) és tájékozott beleegyezés</label>
                <textarea rows="3" data-cap="ethics" placeholder="Kockázatok, adatvédelmi garanciák, önkéntesség...">${esc(c.ethics)}</textarea>
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>II. Mérföldkő – Kutatási terv (cél, elemzési egység, idődimenzió)</label>
                  <textarea rows="3" data-cap="design" placeholder="Pl.: Magyarázó cél, egyéni elemzési egység, keresztmetszeti + kvalitatív interjúk...">${esc(c.design)}</textarea>
                </div>
                <div class="field-group">
                  <label>II. Mérföldkő – Operacionalizálás és 4–5 Likert-tétel (1 fordított!)</label>
                  <textarea rows="3" data-cap="scale" placeholder="3 dimenzió + 4–5 állítás, megjelölve a fordított kódolású tételt...">${esc(c.scale)}</textarea>
                </div>
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>II. Mérföldkő – Célpopuláció, mintavételi keret, mintaméret (n) és hibahatár</label>
                  <textarea rows="3" data-cap="sampling" placeholder="Pl.: Rétegzett véletlen minta, n=400, 95%-os hibahatár ±4,9%...">${esc(c.sampling)}</textarea>
                </div>
                <div class="field-group">
                  <label>III. Mérföldkő – Adatgyűjtési protokoll, trianguláció és pretest terv</label>
                  <textarea rows="3" data-cap="protocol" placeholder="Módszerek kombinációja, 10 fős hangos gondolkodásos pretest...">${esc(c.protocol)}</textarea>
                </div>
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>IV. Mérföldkő – Kódkönyv, kereszttábla + 3. kontrollváltozó, kvalitatív kódok</label>
                  <textarea rows="3" data-cap="analysis" placeholder="Melyik változó adja a 100%-ot? Milyen 3. változót kontrollálsz?">${esc(c.analysis)}</textarea>
                </div>
                <div class="field-group">
                  <label>IV. Mérföldkő – Kutatási korlátok őszinte listája (min. 3)</label>
                  <textarea rows="3" data-cap="limitations" placeholder="1. Keresztmetszeti jelleg... 2. Önbevallásos torzítás... 3. Válaszadási arány...">${esc(c.limitations)}</textarea>
                </div>
              </div>
            </div>
          `
        }
      `;

      document.getElementById("capTabWork").onclick = () => { tab = "workbench"; renderInner(); };
      document.getElementById("capTabModel").onclick = () => { tab = "model"; renderInner(); };

      if (tab === "workbench") {
        main.querySelectorAll("[data-cap]").forEach(el => {
          el.addEventListener("input", () => {
            state.capstone[el.dataset.cap] = el.value;
            saveState();
          });
        });

        document.getElementById("prefillB").onclick = () => {
          state.capstone = {
            ...state.capstone,
            question: "Milyen összefüggés van a közösségi média használati módja és a közéleti bizalom között?",
            iv: "Közösségi média használati módja (passzív görgetés vs. aktív hírfogyasztás vs. diverz források); napi idő (arányszint: óra/nap)",
            dv: "Közéleti bizalom indexe (4–20 pont); Kontrollváltozók: iskolai végzettség, életkor, offline politikai aktivitás",
            hypotheses: "H1: Az egyoldalú közösségi média hírfogyasztás negatív kapcsolatban áll az intézményi bizalommal.\nH2: A több forrásból tájékozódó felhasználók magasabb bizalmat mutatnak, mint a kizárólag algoritmikus hírfolyamot követők.\nH0: Nincs szignifikáns különbség.",
            ethics: "Teljesen anonim online survey (IP/e-mail nem tárolt); tájékozott beleegyezés és önkéntes megszakítási jog.",
            design: "Leíró és magyarázó cél; Elemzési egység: egyéni felnőtt internethasználó (ökológiai tévedés kizárva); Keresztmetszeti survey + 100 poszt tartalomelemzése.",
            scale: "Dimenziók: (1) Intézményi bizalom, (2) Média-hitelesség, (3) Társadalmi bizalom. 5 Likert-tétel, 2. tétel fordított kódolással.",
            sampling: "Rétegzett véletlen minta (kor, nem, településtípus szerint), n = 600, standard hiba 2,04%, 95%-os hibahatár ±4,0%.",
            protocol: "Survey + manifeszt/látens tartalomelemzés (trianguláció); 12 fős előteszt (pretest) a kérdések érthetőségére.",
            analysis: "Oszlopban 100% a használati mód szerint, 3. kontrollváltozó: iskolai végzettség. Tartalomelemzés kódolói egyetértéssel.",
            limitations: "1. Keresztmetszeti adatokból az oksági irány kétirányú lehet. 2. Önbevallott képernyőidő pontatlansága. 3. Online panel szelekciós torzítása."
          };
          saveState();
          renderInner();
        };

        document.getElementById("prefillC").onclick = () => {
          state.capstone = {
            ...state.capstone,
            question: "Mennyire hatékony egy egyetemi mentorprogram az elsőéves lemorzsolódás csökkentésében?",
            iv: "Programrészvétel (Mentorált csoport vs. Kontrollcsoport)",
            dv: "Lemorzsolódás (2. félévre aktív beiratkozás: Igen/Nem), teljesített kreditek (arány); Kontroll: felvételi pontszám, első generációs státusz",
            hypotheses: "H1: A mentorprogramban részt vevő elsőévesek nagyobb arányban iratkoznak be a 2. félévre, mint a kontrollcsoport tagjai.\nH0: Nincs szignifikáns különbség a két csoport között.",
            ethics: "Bizalmas adatkezelés álnevekkel; független értékelés (megrendelői/egyetemi nyomás kizárása írásos szerződéssel); fókuszcsoport önkéntes beleegyezéssel.",
            design: "Értékelő kutatás (12. fej.) nem egyenértékű kontrollcsoportos kvázi-kísérlettel (előteszt + utóteszt) és 2 fókuszcsoporttal.",
            scale: "Akadémiai beilleszkedés skála (5 Likert-tétel, 1 fordított) + objektív adminisztratív kredit- és passziválási adatok.",
            sampling: "Teljes évfolyam (N=500): 150 mentorált vs. 150 felvételi pontszám szerint párosított kontrollhallgató.",
            protocol: "Félév eleji és végi mérés + 2 kvalitatív fókuszcsoport (1 sikeres, 1 lemorzsolódott csoporttal) a mechanizmusok feltárására.",
            analysis: "Kereszttábla + 3. kontrollváltozó (felvételi pontszám / első generációs státusz) a szelekciós torzítás szűrésére.",
            limitations: "1. Önkéntes jelentkezés miatti szelekciós torzítás. 2. Mentorok eltérő minősége. 3. Egyetlen intézményre korlátozott külső érvényesség."
          };
          saveState();
          renderInner();
        };

        document.getElementById("exportCapBtn").onclick = () => {
          const x = state.capstone;
          const mdOut = `# Saját Társadalomkutatási Capstone Munkalap\n\n**Kutatási kérdés:** ${x.question}\n\n## I. Mérföldkő – Alapok, Elmélet, Etika\n- **Független változó(k):** ${x.iv}\n- **Függő és kontrollváltozó(k):** ${x.dv}\n- **Paradigmák és Hipotézisek:**\n${x.hypotheses}\n- **Etikai terv:**\n${x.ethics}\n\n## II. Mérföldkő – Tervezés, Mérés, Mintavétel\n- **Kutatási terv:** ${x.design}\n- **Operacionalizálás és Skála:** ${x.scale}\n- **Mintavételi terv:** ${x.sampling}\n\n## III. Mérföldkő – Adatgyűjtés és Pilot\n${x.protocol}\n\n## IV. Mérföldkő – Elemzés és Korlátok\n- **Elemzési terv:** ${x.analysis}\n- **Kutatási korlátok:** ${x.limitations}\n`;
          const blob = new Blob([mdOut], { type: "text/markdown;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "sajat_capstone_munkalap.md";
          a.click();
          URL.revokeObjectURL(url);
        };
      }
    };
    renderInner();
  }

  // ==================== VIEW 6: QUIZ & CASE STUDIES ====================
  function renderQuiz(main, filterPart) {
    let activePart = filterPart || 0;
    const renderInner = () => {
      const list = activePart === 0
        ? window.COURSE_META.quizzes
        : window.COURSE_META.quizzes.filter(q => q.part === activePart);
      const answered = list.filter(q => state.quizAnswers[q.id] !== undefined).length;
      const correct = list.filter(q => state.quizAnswers[q.id] === q.answer).length;
      const pct = list.length ? Math.round((correct / list.length) * 100) : 0;

      const cases = activePart === 0
        ? window.COURSE_META.caseStudies
        : window.COURSE_META.caseStudies.filter(c => c.part === activePart);

      main.innerHTML = `
        <div class="hero">
          <div class="hero-badge">Diagnosztikai Önellenőrzés • 80%-os Továbblépési Küszöb</div>
          <h1>Önellenőrző Kvízek és Esettanulmány-elemzések</h1>
          <p>Teszteld tudásodat részenként vagy egyben! Minden válasz után azonnali részletes magyarázatot és fejezet-visszahivatkozást kapsz.</p>
          <div class="pill-tabs" style="margin-bottom:0;margin-top:12px;">
            <button class="pill-tab ${activePart === 0 ? "active" : ""}" data-qp="0">Mind (24+4)</button>
            <button class="pill-tab ${activePart === 1 ? "active" : ""}" data-qp="1">I. Rész (1–3. fej.)</button>
            <button class="pill-tab ${activePart === 2 ? "active" : ""}" data-qp="2">II. Rész (4–7. fej.)</button>
            <button class="pill-tab ${activePart === 3 ? "active" : ""}" data-qp="3">III. Rész (8–12. fej.)</button>
            <button class="pill-tab ${activePart === 4 ? "active" : ""}" data-qp="4">IV. Rész (13–15. fej.)</button>
          </div>
        </div>

        <div class="stat-row">
          <div class="stat-card"><div class="stat-val">${answered} / ${list.length}</div><div class="stat-label">Megválaszolt kérdések</div></div>
          <div class="stat-card"><div class="stat-val" style="color:var(--emerald)">${correct} / ${list.length}</div><div class="stat-label">Helyes válaszok</div></div>
          <div class="stat-card"><div class="stat-val" style="color:${pct >= 80 ? "var(--emerald)" : "var(--amber)"}">${pct}%</div><div class="stat-label">${pct >= 80 ? "✓ Teljesítve (≥80%)" : "Cél: legalább 80%"}</div></div>
        </div>

        ${list.map((q, idx) => {
          const chosen = state.quizAnswers[q.id];
          const isAnswered = chosen !== undefined;
          return `
            <div class="quiz-card">
              <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;margin-bottom:4px;">${q.part}. RÉSZ • ${q.ch}. fejezet • Kérdés #${idx + 1}</div>
              <div class="quiz-q">${esc(q.q)}</div>
              <div class="quiz-opts">
                ${q.options.map((opt, oi) => {
                  let cls = "quiz-opt";
                  if (isAnswered) {
                    if (oi === q.answer) cls += " correct";
                    else if (oi === chosen) cls += " wrong";
                  }
                  return `<button class="${cls}" data-qid="${q.id}" data-oi="${oi}">${String.fromCharCode(65 + oi)}) ${esc(opt)}</button>`;
                }).join("")}
              </div>
              ${isAnswered ? `
                <div class="quiz-explain">
                  <strong>${chosen === q.answer ? "✓ Helyes!" : "✗ Nem egészen."}</strong> ${esc(q.explain)}
                  <div style="margin-top:6px;"><button class="ghost-btn" style="padding:4px 9px;font-size:12px;" data-jump-ch="${q.ch}">→ Ugrás a ${q.ch}. fejezethez</button></div>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}

        <h2 style="color:var(--text-strong);margin-top:28px;">Esettanulmány-elemzések (${cases.length} db)</h2>
        ${cases.map((cs, ci) => `
          <div class="card" style="margin-bottom:16px;">
            <h3 style="margin-top:0;color:var(--sky);">${esc(cs.title)}</h3>
            <blockquote style="margin:10px 0;padding:12px 14px;border-left:4px solid var(--amber);background:rgba(245,158,11,0.1);border-radius:0 9px 9px 0;">${esc(cs.prompt)}</blockquote>
            <p style="font-weight:700;font-size:14px;">Feladat: ${esc(cs.task)}</p>
            <button class="btn secondary" data-case-btn="${ci}">Mintamegoldás mutatása / elrejtése</button>
            <div id="caseSol${ci}" style="display:none;margin-top:12px;" class="quiz-explain">
              <ul style="margin:0;padding-left:18px;">
                ${cs.solution.map(s => `<li style="margin:6px 0;">${esc(s)}</li>`).join("")}
              </ul>
            </div>
          </div>
        `).join("")}
      `;

      main.querySelectorAll("[data-qp]").forEach(btn => {
        btn.onclick = () => { activePart = Number(btn.dataset.qp); renderInner(); };
      });
      main.querySelectorAll("[data-qid]").forEach(btn => {
        btn.onclick = () => {
          state.quizAnswers[btn.dataset.qid] = Number(btn.dataset.oi);
          saveState();
          renderInner();
        };
      });
      main.querySelectorAll("[data-jump-ch]").forEach(btn => {
        btn.onclick = () => navigate({ type: "chapter", id: Number(btn.dataset.jumpCh) });
      });
      main.querySelectorAll("[data-case-btn]").forEach(btn => {
        btn.onclick = () => {
          const el = document.getElementById(`caseSol${btn.dataset.caseBtn}`);
          el.style.display = el.style.display === "none" ? "block" : "none";
        };
      });
    };
    renderInner();
  }

  // ==================== VIEW 7: INSTRUCTOR & 14-WEEK SYLLABUS ====================
  function renderInstructor(main) {
    const totalRubric = Object.values(state.rubric).reduce((a, b) => a + Number(b), 0);
    const grade = totalRubric >= 90 ? "5 (Kiváló)" : totalRubric >= 75 ? "4 (Jó)" : totalRubric >= 60 ? "3 (Elégséges)" : "Javítandó";

    main.innerHTML = `
      <div class="hero">
        <div class="hero-badge">14 Hetes Tematika • Flipped Classroom + Önálló Tanulási Terv</div>
        <h1>Oktatói Kézikönyv, Óratervek és Értékelési Rubrika</h1>
        <p>Komplett féléves ütemterv 14 hétre bontva (heti 4–6 óra önálló tanuláshoz vagy heti 90 perces szemináriumokhoz), 4 kidolgozott műhely-óratervvel és interaktív 100 pontos értékelési rubrika-kalkulátorral.</p>
      </div>

      <section class="card" style="margin-bottom:20px;">
        <h2>1. Teljes 14 Hetes Ütemterv</h2>
        <div class="table-wrap"><table>
          <thead><tr><th>Hét</th><th>Rész / Fejezet</th><th>Téma</th><th>Önálló felkészülés</th><th>90 perces műhely / gyakorlat</th><th>Mérföldkő</th></tr></thead>
          <tbody>
            ${window.COURSE_META.syllabus14.map(w => `
              <tr>
                <td><strong>${w.week}. hét</strong></td>
                <td>${w.part}. rész • ${esc(w.ch)}</td>
                <td><strong>${esc(w.topic)}</strong></td>
                <td>${esc(w.selfStudy)}</td>
                <td>${esc(w.seminar)}</td>
                <td><span style="color:var(--emerald);font-weight:600;">${esc(w.milestone)}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table></div>
      </section>

      <section class="card" style="margin-bottom:20px;">
        <h2>2. Részletes 90 Perces Szemináriumi Óratervek (4 Kulcsműhely)</h2>
        ${window.COURSE_META.workshops90.map(w => `
          <div style="border:1px solid var(--border);border-radius:11px;padding:14px 16px;margin-bottom:12px;background:var(--bg);">
            <div style="font-size:12px;font-weight:800;color:var(--sky);">${esc(w.week)}</div>
            <h3 style="margin:4px 0 10px;">${esc(w.title)}</h3>
            <div class="table-wrap" style="margin:0;"><table>
              <thead><tr><th style="width:110px;">Időkeret</th><th style="width:160px;">Szakasz</th><th>Tanórai tevékenység</th></tr></thead>
              <tbody>
                ${w.blocks.map(b => `<tr><td><strong>${esc(b.min)}</strong></td><td>${esc(b.phase)}</td><td>${esc(b.detail)}</td></tr>`).join("")}
              </tbody>
            </table></div>
          </div>
        `).join("")}
      </section>

      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <h2 style="margin:0;">3. Interaktív 100 Pontos Értékelési Rubrika</h2>
          <div style="font-size:18px;font-weight:800;color:var(--emerald);" id="rubricTotalBadge">${totalRubric} / 100 pont — ${grade}</div>
        </div>
        <p style="font-size:13.5px;color:var(--text-muted);">Állítsd be a 5 dimenzió pontszámait saját portfóliód önértékeléséhez vagy hallgatói értékeléshez:</p>
        ${window.COURSE_META.rubricDimensions.map(d => `
          <div style="border:1px solid var(--border);border-radius:10px;padding:12px 14px;margin-bottom:10px;background:var(--bg);">
            <div class="slider-row" style="margin:0 0 6px;">
              <strong>${esc(d.name)}</strong>
              <input type="range" min="0" max="${d.max}" value="${state.rubric[d.id]}" data-rubric="${d.id}" />
              <strong id="rVal_${d.id}">${state.rubric[d.id]} / ${d.max} p</strong>
            </div>
            <div style="font-size:12px;color:var(--text-muted);display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px;">
              ${d.levels.map(l => `<div style="background:var(--bg-card);padding:6px 8px;border-radius:6px;border:1px solid var(--border);">${esc(l)}</div>`).join("")}
            </div>
          </div>
        `).join("")}
      </section>
    `;

    main.querySelectorAll("[data-rubric]").forEach(sl => {
      sl.oninput = () => {
        const id = sl.dataset.rubric;
        state.rubric[id] = Number(sl.value);
        document.getElementById(`rVal_${id}`).textContent = `${sl.value} / 20 p`;
        const tot = Object.values(state.rubric).reduce((a, b) => a + Number(b), 0);
        const gr = tot >= 90 ? "5 (Kiváló)" : tot >= 75 ? "4 (Jó)" : tot >= 60 ? "3 (Elégséges)" : "Javítandó";
        document.getElementById("rubricTotalBadge").textContent = `${tot} / 100 pont — ${gr}`;
        saveState();
      };
    });
  }

  // ==================== VIEW 8: 12-POINT CHECKLIST ====================
  function renderChecklist(main) {
    const doneCount = state.checklistDone.length;
    main.innerHTML = `
      <div class="hero">
        <div class="hero-badge">Záró Gyakorlati Eszköztár • ${doneCount} / 12 kipipálva</div>
        <h1>12 Pontos Kutatás Előtti Gyorsteszt</h1>
        <p>Mielőtt bármilyen valódi kutatást (szakdolgozatot, céges felmérést, piackutatást vagy programértékelést) elindítasz, ellenőrizd és pipáld ki mind a 12 pontot!</p>
      </div>
      <div>
        ${window.COURSE_META.checklist12.map(item => {
          const checked = state.checklistDone.includes(item.id);
          return `
            <label class="check-item ${checked ? "done" : ""}">
              <input type="checkbox" data-cid="${item.id}" ${checked ? "checked" : ""} />
              <div>
                <div style="font-weight:700;color:var(--text-strong);">${esc(item.title)}</div>
                <div style="font-size:13.5px;color:var(--text-muted);">${esc(item.desc)}</div>
              </div>
            </label>
          `;
        }).join("")}
      </div>
    `;
    main.querySelectorAll("[data-cid]").forEach(cb => {
      cb.onchange = () => {
        const id = cb.dataset.cid;
        if (cb.checked && !state.checklistDone.includes(id)) state.checklistDone.push(id);
        else if (!cb.checked) state.checklistDone = state.checklistDone.filter(x => x !== id);
        saveState();
        renderChecklist(main);
      };
    });
  }

  // GLOBAL SEARCH
  function initSearch() {
    const input = document.getElementById("globalSearch");
    const box = document.getElementById("searchResults");
    if (!input || !box) return;

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) {
        box.classList.add("hidden");
        return;
      }
      const hits = [];
      for (const ch of window.ACADEMY_DOCS.chapters) {
        const idx = ch.markdown.toLowerCase().indexOf(q);
        if (idx !== -1 || ch.title.toLowerCase().includes(q)) {
          const snippet = idx !== -1
            ? ch.markdown.slice(Math.max(0, idx - 40), idx + 85).replace(/[#*>`\n]+/g, " ")
            : ch.title;
          hits.push({ title: `${ch.num}. fejezet: ${ch.title}`, meta: `...${snippet}...`, action: () => navigate({ type: "chapter", id: ch.num }) });
        }
      }
      for (const qz of window.COURSE_META.quizzes) {
        if (qz.q.toLowerCase().includes(q) || qz.explain.toLowerCase().includes(q)) {
          hits.push({ title: `Kvíz (${qz.part}. Rész / ${qz.ch}. fej.)`, meta: qz.q.slice(0, 95) + "...", action: () => navigate({ type: "quiz", id: qz.part }) });
        }
      }
      if (!hits.length) {
        box.innerHTML = `<div class="search-hit"><span class="search-hit-meta">Nincs találat erre: „${esc(q)}”</span></div>`;
      } else {
        box.innerHTML = hits.slice(0, 10).map((h, i) => `
          <div class="search-hit" data-hit="${i}">
            <span class="search-hit-title">${esc(h.title)}</span>
            <span class="search-hit-meta">${esc(h.meta)}</span>
          </div>
        `).join("");
        box.querySelectorAll("[data-hit]").forEach(el => {
          el.onclick = () => {
            box.classList.add("hidden");
            input.value = "";
            hits[Number(el.dataset.hit)].action();
          };
        });
      }
      box.classList.remove("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) box.classList.add("hidden");
    });
  }

  // BOOTSTRAP
  function init() {
    applyTheme();
    document.getElementById("themeToggle").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    };
    document.getElementById("brandHome").onclick = () => navigate({ type: "home" });
    document.getElementById("progressPill").onclick = () => navigate({ type: "home" });
    document.getElementById("sidebarToggle").onclick = () => {
      document.getElementById("sidebar").classList.toggle("open");
    };
    document.querySelectorAll(".sidebar .nav-item").forEach(btn => {
      btn.addEventListener("click", () => navigate({ type: btn.dataset.view }));
    });
    document.getElementById("resetProgressBtn").onclick = () => {
      if (confirm("Biztosan törlöd az elmentett haladásodat, kvízválaszaidat és munkalapodat?")) {
        localStorage.removeItem(STORAGE_KEY);
        state = structuredClone(defaultState);
        applyTheme();
        updateProgressUI();
        navigate({ type: "home" });
      }
    };

    window.SRA_BRIDGE = { navigate };
    initSearch();
    updateProgressUI();
    navigate({ type: "home" });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
