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
          const labels = { note: "Note", tip: "Practical tip / Workshop", important: "Important", warning: "Warning", caution: "Critical rule" };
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
            <span style="font-size:11px;color:var(--text-muted)">Pathway →</span>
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
        <div class="hero-badge">Complete Interactive Learning Package • Self-paced + Instructor's Guide</div>
        <h1>Foundations of Social Research — Practical Academy</h1>
        <p>Full, practice-oriented coverage of Earl Babbie's classic textbook (<em>The Basics of Social Research, 4th Edition</em>): 4 parts, 15 chapters, part-by-part learning pathways, 4 interactive methodology labs, guided Capstone project, 24+4 self-assessment quizzes/case studies, and a 14-week instructor syllabus.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn" id="startPart1Btn">Start Part I Pathway →</button>
          <button class="btn secondary" id="goLabsBtn">Interactive Labs (4)</button>
          <button class="btn secondary" id="goCapstoneBtn">Capstone Workbook</button>
          <button class="btn secondary" id="goQuizBtn">Self-Assessment Quizzes</button>
        </div>
      </section>

      <section class="stat-row">
        <div class="stat-card">
          <div class="stat-val">${p.chDone} / ${p.chTotal}</div>
          <div class="stat-label">Chapters completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">${p.qCorrect} / ${p.qTotal}</div>
          <div class="stat-label">Correct quiz answers</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">${p.clDone} / ${p.clTotal}</div>
          <div class="stat-label">12-point quick test</div>
        </div>
        <div class="stat-card">
          <div class="stat-val" style="color:var(--emerald)">${p.pct}%</div>
          <div class="stat-label">Overall progress</div>
        </div>
      </section>

      <h2 style="margin-bottom:6px;color:var(--text-strong);">Full Learning Pathway (4 Parts → 4 Tangible Outcomes)</h2>
      <p style="margin-top:0;color:var(--text-muted);font-size:14px;">Click any part to view its detailed learning pathway, schedule, and chapters!</p>

      <div class="pathway-grid">
        ${window.COURSE_META.parts.map(part => {
          const done = part.chapters.filter(n => state.completedChapters.includes(`ch${n}`)).length;
          return `
            <div class="pathway-card" style="border-top-color:${part.color}" data-open-part="${part.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="pathway-tag" style="color:${part.color}">${part.roman} • ${part.hours}</span>
                <span style="font-size:12px;color:var(--text-muted)">${done}/${part.chapters.length} done</span>
              </div>
              <h3 class="pathway-title">${esc(part.title)}</h3>
              <p style="font-size:13px;color:var(--text-muted);margin:0;">${esc(part.summary)}</p>
              <div class="pathway-outcome"><strong>Outcome:</strong> ${esc(part.outcome)}</div>
              <div style="margin-top:auto;font-size:12.5px;font-weight:700;color:${part.color};">Open pathway and chapters →</div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>Recommended Self-Study Schedule</h3>
          <ol style="font-size:13.5px;padding-left:20px;margin:0;">
            <li><strong>Select a Capstone topic</strong> (Remote work / Social media / Mentoring program / Custom).</li>
            <li>Follow the <strong>Part I–IV learning pathways</strong>, marking chapters as completed.</li>
            <li>Try all <strong>4 Interactive Labs</strong> (sampling error, 3-variable diagnostics, questionnaire clinic, method selector).</li>
            <li>At the end of each Part, complete the <strong>Self-Assessment Quiz</strong> (goal: ≥80%) and the <strong>Capstone worksheet</strong>!</li>
          </ol>
        </div>
        <div class="card">
          <h3>For Instructors &amp; Trainers (14 Weeks)</h3>
          <p style="font-size:13.5px;color:var(--text-muted);margin-top:0;">The <strong>14-Week Syllabus &amp; Instructor</strong> module provides a complete <em>flipped classroom</em> schedule, 4 detailed 90-minute workshop lesson plans (IRB role-play, Scale-building lab, Questionnaire clinic, Sociological diagnostics), and an interactive 100-point grading rubric.</p>
          <button class="btn secondary" id="goInstructorBtn">Open 14-Week Syllabus →</button>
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
        <div class="hero-badge" style="color:${part.color}">${part.roman} • Learning Pathway • ${part.hours}</div>
        <h1>${esc(part.title)}</h1>
        <p>${esc(part.summary)}</p>
        <div style="font-size:13.5px;color:var(--text-strong);"><strong>Expected practical outcome:</strong> ${esc(part.outcome)}</div>
      </div>

      <h2 style="color:var(--text-strong);margin-bottom:8px;">Step-by-Step Learning Pathway</h2>
      <div class="step-flow">
        ${part.roadmap.map(s => {
          const isDone = state.completedChapters.includes(`ch${s.ch}`);
          return `
            <div class="step-node" data-go-ch="${s.ch}">
              <div class="step-badge" style="background:${isDone ? "var(--emerald)" : part.color}">${isDone ? "✓" : s.step}</div>
              <div>
                <div style="font-weight:700;color:var(--text-strong);font-size:15px;">Chapter ${s.ch}: ${esc(s.title)} <span style="font-size:12px;color:var(--text-muted);font-weight:500;">(${s.time})</span></div>
                <div class="step-meta"><strong>Learning goal:</strong> ${esc(s.goal)}</div>
                <div class="step-meta"><strong>Practical outcome:</strong> ${esc(s.deliverable)}</div>
              </div>
              <button class="btn secondary">Open →</button>
            </div>
          `;
        }).join("")}
      </div>

      <div class="gate-box">
        <div>
          <div style="font-weight:800;color:var(--emerald);font-size:12px;text-transform:uppercase;">${part.roman} – SELF-ASSESSMENT GATE</div>
          <div style="font-weight:600;color:var(--text-strong);margin-top:3px;">${esc(part.gateQuestion)}</div>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">Your quiz result in this part: <strong>${qCorrect}/${partQuizzes.length}</strong></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn emerald" id="partQuizBtn">${part.roman} Quiz &amp; Case Study</button>
          <button class="btn secondary" id="partCapstoneBtn">Capstone Milestone</button>
          ${part.id < 4 ? `<button class="btn" id="nextPartBtn">Next: Part ${part.id + 1} →</button>` : `<button class="btn" id="goCheckBtn">12-Point Quick Test →</button>`}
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
        <button class="ghost-btn" id="backPartBtn">← ${part.roman}: ${esc(part.title)} (Pathway)</button>
        <button class="btn ${isDone ? "emerald" : "secondary"}" id="toggleDoneBtn">
          ${isDone ? "✓ Chapter completed" : "○ Mark as completed"}
        </button>
      </div>

      <article class="card md-body">
        ${renderMarkdown(ch.markdown)}
      </article>

      <div class="ch-footer">
        <div>
          ${chNum > 1 ? `<button class="btn secondary" id="prevChBtn">← Chapter ${chNum - 1}</button>` : ""}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn secondary" id="chQuizBtn">${part.roman} Quiz</button>
          ${chNum < 15 ? `<button class="btn" id="nextChBtn">Next: Chapter ${chNum + 1} →</button>` : `<button class="btn emerald" id="finishBtn">12-Point Quick Test →</button>`}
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
        <div class="hero-badge">4 Interactive Methodology Labs</div>
        <h1>Practical Simulators and Calculators</h1>
        <p>Try out Earl Babbie's most important research methodology tools live: sampling error calculator, multivariate sociological diagnostics, interactive questionnaire clinic, and method selection decision matrix.</p>
      </div>

      <!-- LAB 1 -->
      <section class="lab-card">
        <h2>Lab 1: Sampling Error &amp; Confidence Interval Calculator (Chapter 7)</h2>
        <p style="font-size:13.5px;color:var(--text-muted);">Test how sampling error decreases as sample size (<em>n</em>) increases, and why the 50/50% split gives the largest margin of error!</p>
        <div class="slider-row">
          <label for="nSlider"><strong>Sample size (n):</strong></label>
          <input type="range" id="nSlider" min="50" max="2500" step="50" value="400" />
          <strong id="nVal">400 people</strong>
        </div>
        <div class="slider-row">
          <label for="pSlider"><strong>Measured proportion (P):</strong></label>
          <input type="range" id="pSlider" min="5" max="95" step="5" value="50" />
          <strong id="pVal">50%</strong>
        </div>
        <div class="stat-row" style="margin-top:14px;margin-bottom:8px;">
          <div class="stat-card"><div class="stat-val" id="seOut">2.50%</div><div class="stat-label">Standard error (s)</div></div>
          <div class="stat-card"><div class="stat-val" id="moeOut" style="color:var(--sky)">±4.90%</div><div class="stat-label">95% margin of error (±1.96s)</div></div>
          <div class="stat-card"><div class="stat-val" id="ciOut" style="color:var(--emerald)">45.1% – 54.9%</div><div class="stat-label">95% confidence interval</div></div>
        </div>
        <div class="ci-bar-wrap">
          <div id="ciBand" class="ci-band"></div>
          <div id="ciPoint" class="ci-point"></div>
        </div>
        <div id="ciNote" style="font-size:13px;color:var(--text-muted);"></div>
      </section>

      <!-- LAB 2 -->
      <section class="lab-card">
        <h2>Lab 2: Sociological Diagnostics &amp; 3-Variable Crosstab (Chapter 14)</h2>
        <p style="font-size:13.5px;color:var(--text-muted);">Turn on the <strong>3rd control variable</strong> and see how the conclusion changes dramatically! Reminder: <em>100% by column → read by row!</em></p>
        <div class="pill-tabs">
          <button class="pill-tab active" data-diag="remote2">Remote Work → Burnout (2 variables)</button>
          <button class="pill-tab" data-diag="remote3">Remote × Managerial Support (3 variables!)</button>
          <button class="pill-tab" data-diag="wage3">Wage Gap × Tenure (Diagnostics)</button>
        </div>
        <div id="diagOutput"></div>
      </section>

      <!-- LAB 3 -->
      <section class="lab-card">
        <h2>Lab 3: Interactive Questionnaire Clinic (Chapter 9)</h2>
        <p style="font-size:13.5px;color:var(--text-muted);">Click on the flawed questions to see the diagnosis and correction based on Babbie's 9 golden rules:</p>
        <div id="clinicList"></div>
      </section>

      <!-- LAB 4 -->
      <section class="lab-card">
        <h2>Lab 4: Method Selection Decision Matrix (Part III)</h2>
        <div class="field-group">
          <label for="methodGoal">Select your research goal:</label>
          <select id="methodGoal">
            <option value="causal">Strict causal effect proof (in controlled environment)</option>
            <option value="large">Representative description of attitudes/proportions in a large population</option>
            <option value="deep">Deep understanding, uncovering hidden processes and lifeworld in natural settings</option>
            <option value="unobtrusive">Non-reactive study (media, texts, historical or statistical data)</option>
            <option value="eval">Measuring the effectiveness of a real intervention, training, or mentoring program</option>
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
      document.getElementById("nVal").textContent = `${n} people`;
      document.getElementById("pVal").textContent = `${pPct}%`;
      document.getElementById("seOut").textContent = `${se.toFixed(2)}%`;
      document.getElementById("moeOut").textContent = `±${moe.toFixed(2)}%`;
      document.getElementById("ciOut").textContent = `${low.toFixed(1)}% – ${high.toFixed(1)}%`;
      document.getElementById("ciBand").style.left = `${low}%`;
      document.getElementById("ciBand").style.width = `${high - low}%`;
      document.getElementById("ciPoint").style.left = `${pPct}%`;
      document.getElementById("ciNote").innerHTML = n >= 1000
        ? "<strong>Tip:</strong> Above 1000 people, reducing the margin of error becomes very expensive (to halve the error, you need 4× the sample size!)."
        : "<strong>Tip:</strong> Try quadrupling the sample size (e.g. 400 → 1600): the margin of error is exactly halved!";
    };
    document.getElementById("nSlider").oninput = updateLab1;
    document.getElementById("pSlider").oninput = updateLab1;
    updateLab1();

    // Wire Lab 2
    const diagViews = {
      remote2: `
        <div class="table-wrap"><table>
          <thead><tr><th>Burnout level</th><th>On-site (N=120)</th><th>Hybrid (N=160)</th><th>Fully remote (N=120)</th></tr></thead>
          <tbody>
            <tr><td><strong>High burnout</strong></td><td>34%</td><td style="color:var(--emerald);font-weight:700">22%</td><td style="color:var(--rose);font-weight:700">41%</td></tr>
            <tr><td>Low/Moderate</td><td>66%</td><td>78%</td><td>59%</td></tr>
          </tbody>
        </table></div>
        <p style="font-size:13.5px;"><strong>Bivariate impression:</strong> Apparently, full remote work causes the most burnout (41% vs. 22%). Now click the <strong>3 variables</strong> tab!</p>
      `,
      remote3: `
        <div class="table-wrap"><table>
          <thead><tr><th>Managerial support (3rd variable)</th><th>On-site</th><th>Hybrid</th><th>Fully remote</th></tr></thead>
          <tbody>
            <tr><td><strong>High managerial support</strong></td><td>20% (N=60)</td><td>16% (N=90)</td><td style="color:var(--emerald);font-weight:700">18% (N=50)</td></tr>
            <tr><td><strong>Low managerial support</strong></td><td>48% (N=60)</td><td>30% (N=70)</td><td style="color:var(--rose);font-weight:700">57% (N=70)</td></tr>
          </tbody>
        </table></div>
        <div class="alert alert-important" style="padding:12px;border-radius:9px;background:var(--accent-soft);border-left:4px solid var(--accent);font-size:13.5px;">
          <strong>Diagnostic insight:</strong> With high managerial support, the disadvantage of full remote work <em>disappears</em> (18% vs. 16–20%)! Burnout is not caused by remote work alone, but by its <strong>interaction with low managerial support</strong> (57%).
        </div>
      `,
      wage3: `
        <div class="table-wrap"><table>
          <thead><tr><th>Tenure at company (Control)</th><th>Men – High wage (%)</th><th>Women – High wage (%)</th><th>Difference</th></tr></thead>
          <tbody>
            <tr><td>0–2 years experience</td><td>38% (N=80)</td><td>24% (N=85)</td><td style="color:var(--rose)">-14% points</td></tr>
            <tr><td>3–5 years experience</td><td>56% (N=90)</td><td>39% (N=80)</td><td style="color:var(--rose)">-17% points</td></tr>
            <tr><td>6+ years experience</td><td>74% (N=70)</td><td>52% (N=65)</td><td style="color:var(--rose)">-22% points</td></tr>
          </tbody>
        </table></div>
        <div class="alert alert-warning" style="padding:12px;border-radius:9px;background:rgba(245,158,11,0.12);border-left:4px solid var(--amber);font-size:13.5px;">
          <strong>Sociological diagnostics (Babbie Ch. 14):</strong> After controlling for tenure, the wage gap remains in <em>every single category</em> — so the explanation "men have worked here longer" is refuted!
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
      { bad: "“Do you also think that city public transport is outrageously expensive and poor quality?”", err: "Leading/biased AND double-barreled (price + quality at once).", fix: "Two separate neutral questions: (1) How do you rate ticket prices (1–5)? (2) How satisfied are you with punctuality and cleanliness (1–5)?" },
      { bad: "“How old are you? [18–25] [25–35] [35–50] [50–65]”", err: "Not mutually exclusive (25, 35, 50 appear twice) AND not exhaustive (<18 and >65 missing).", fix: "Open ratio-level question (___ years) or [under 18] [18–24] [25–34] [35–49] [50–64] [65 or older]." },
      { bad: "“Don't you think that electric scooters should not be banned in the city center?”", err: "Double negative — highly confusing.", fix: "“In your opinion, should the use of electric scooters in the city center be allowed or restricted?”" },
      { bad: "“How much do you support the 2019 municipal decree §4 b)?”", err: "Lack of respondent competence — most people don't know, so they guess.", fix: "First a filter question (Have you heard of it?), then a one-sentence plain-language summary before the opinion question." }
    ];
    document.getElementById("clinicList").innerHTML = clinicItems.map((it, idx) => `
      <div class="quiz-card" style="margin-bottom:10px;">
        <div style="font-weight:700;color:var(--rose);margin-bottom:8px;">Flawed #${idx + 1}: ${esc(it.bad)}</div>
        <button class="btn secondary" data-reveal-clinic="${idx}">Show diagnosis and correction</button>
        <div id="clinicSol${idx}" style="display:none;margin-top:10px;" class="quiz-explain">
          <div><strong>Error:</strong> ${esc(it.err)}</div>
          <div style="margin-top:5px;"><strong>Corrected version:</strong> ${esc(it.fix)}</div>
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
      causal: { name: "Classic or Solomon Four-Group Experiment (Ch. 8)", pros: "Highest internal validity, clear causal proof with randomization.", cons: "Artificiality (lower external validity), ethical constraints.", pair: "Field research or survey to strengthen external validity." },
      large: { name: "Probability Survey / Questionnaire Research (Ch. 7 & 9)", pros: "Large sample, statistical generalizability, fast and cost-effective.", cons: "Superficiality, risk of low response rate, artificial answer options.", pair: "10–15 semi-structured in-depth interviews to understand the 'why?' (sequential triangulation)." },
      deep: { name: "Qualitative Fieldwork / In-depth Interview / Focus Group (Ch. 10)", pros: "High validity, flexibility, deep contextual understanding.", cons: "Lower reliability and not statistically generalizable.", pair: "Quantitative survey or existing statistics to measure prevalence." },
      unobtrusive: { name: "Content Analysis / Existing Statistics / Comparative Historical (Ch. 11)", pros: "Zero reactivity (no Hawthorne effect), cheap, works retrospectively.", cons: "Limited to recorded data; validity/definition bias in existing statistics.", pair: "Manifest + latent coding together, or supplementary expert interviews." },
      eval: { name: "Evaluation Research – Quasi-experiment / Multiple Time Series Design (Ch. 12)", pros: "Measures real program impact in real-life settings, high practical value.", cons: "Selection bias, strong political/client pressure.", pair: "Qualitative focus group with program dropouts (reasons for attrition)." }
    };
    const updateLab4 = () => {
      const m = methods[document.getElementById("methodGoal").value];
      document.getElementById("methodResult").innerHTML = `
        <h3 style="margin-top:0;color:var(--emerald);">${esc(m.name)}</h3>
        <p style="margin:6px 0;font-size:13.5px;"><strong>Strengths:</strong> ${esc(m.pros)}</p>
        <p style="margin:6px 0;font-size:13.5px;"><strong>Limitations:</strong> ${esc(m.cons)}</p>
        <p style="margin:6px 0;font-size:13.5px;"><strong>Recommended triangulation pair:</strong> ${esc(m.pair)}</p>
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
          <div class="hero-badge">Ongoing Practical Master Project</div>
          <h1>Capstone Workbook &amp; Full Sample Solution</h1>
          <p>Work on your own research project with autosave and one-click Markdown export, or study the <strong>Topic A (Remote Work, Engagement, and Burnout)</strong> fully worked sample solution!</p>
          <div class="pill-tabs" style="margin-bottom:0;margin-top:12px;">
            <button class="pill-tab ${tab === "workbench" ? "active" : ""}" id="capTabWork">✎ My Fillable Worksheet</button>
            <button class="pill-tab ${tab === "model" ? "active" : ""}" id="capTabModel">★ Full Sample Solution (Topic A)</button>
          </div>
        </div>

        ${tab === "model"
          ? `<article class="card md-body">${renderMarkdown(window.ACADEMY_DOCS.capstoneMd)}</article>`
          : `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
                <h2 style="margin:0;">My Research Worksheet (autosaved)</h2>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button class="btn secondary" id="prefillB">Load Topic B Starter</button>
                  <button class="btn secondary" id="prefillC">Load Topic C Starter</button>
                  <button class="btn emerald" id="exportCapBtn">⬇ Download Worksheet (.md)</button>
                </div>
              </div>

              <div class="field-group">
                <label>Research Topic / Question</label>
                <input type="text" data-cap="question" value="${esc(c.question)}" placeholder="E.g.: What is the relationship between social media use and civic trust?" />
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>I. Milestone – Independent variable(s) and their attributes</label>
                  <textarea rows="3" data-cap="iv" placeholder="E.g.: Daily social media use (0–1 hour, 1–3 hours, 3+ hours)...">${esc(c.iv)}</textarea>
                </div>
                <div class="field-group">
                  <label>I. Milestone – Dependent and control variable(s)</label>
                  <textarea rows="3" data-cap="dv" placeholder="E.g.: Civic trust index (4–20 points); Control: education, age...">${esc(c.dv)}</textarea>
                </div>
              </div>

              <div class="field-group">
                <label>I. Milestone – 3 Paradigm perspectives + Falsifiable hypotheses (H1, H2, H0)</label>
                <textarea rows="4" data-cap="hypotheses" placeholder="Conflict / Symbolic interactionism / Functionalism + H1, H2, H0 per Dunlap's rules...">${esc(c.hypotheses)}</textarea>
              </div>

              <div class="field-group">
                <label>I. Milestone – Ethical risks (anonymity vs. confidentiality) and informed consent</label>
                <textarea rows="3" data-cap="ethics" placeholder="Risks, data protection guarantees, voluntariness...">${esc(c.ethics)}</textarea>
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>II. Milestone – Research design (goal, unit of analysis, time dimension)</label>
                  <textarea rows="3" data-cap="design" placeholder="E.g.: Explanatory goal, individual unit of analysis, cross-sectional + qualitative interviews...">${esc(c.design)}</textarea>
                </div>
                <div class="field-group">
                  <label>II. Milestone – Operationalization and 4–5 Likert items (1 reversed!)</label>
                  <textarea rows="3" data-cap="scale" placeholder="3 dimensions + 4–5 statements, indicating the reversed item...">${esc(c.scale)}</textarea>
                </div>
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>II. Milestone – Target population, sampling frame, sample size (n), and margin of error</label>
                  <textarea rows="3" data-cap="sampling" placeholder="E.g.: Stratified random sample, n=400, 95% margin of error ±4.9%...">${esc(c.sampling)}</textarea>
                </div>
                <div class="field-group">
                  <label>III. Milestone – Data collection protocol, triangulation, and pretest plan</label>
                  <textarea rows="3" data-cap="protocol" placeholder="Combination of methods, 10-person think-aloud pretest...">${esc(c.protocol)}</textarea>
                </div>
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>IV. Milestone – Codebook, crosstab + 3rd control variable, qualitative codes</label>
                  <textarea rows="3" data-cap="analysis" placeholder="Which variable gives 100%? What 3rd variable do you control for?">${esc(c.analysis)}</textarea>
                </div>
                <div class="field-group">
                  <label>IV. Milestone – Honest list of research limitations (min. 3)</label>
                  <textarea rows="3" data-cap="limitations" placeholder="1. Cross-sectional nature... 2. Self-report bias... 3. Response rate...">${esc(c.limitations)}</textarea>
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
            question: "What is the relationship between the mode of social media use and civic trust?",
            iv: "Mode of social media use (passive scrolling vs. active news consumption vs. diverse sources); daily time (ratio level: hours/day)",
            dv: "Civic trust index (4–20 points); Control variables: education, age, offline political activity",
            hypotheses: "H1: One-sided social media news consumption is negatively related to institutional trust.\nH2: Users who get information from multiple sources show higher trust than those who follow only algorithmic feeds.\nH0: No significant difference.",
            ethics: "Fully anonymous online survey (IP/email not stored); informed consent and voluntary right to withdraw.",
            design: "Descriptive and explanatory goal; Unit of analysis: individual adult internet user (ecological fallacy excluded); Cross-sectional survey + content analysis of 100 posts.",
            scale: "Dimensions: (1) Institutional trust, (2) Media credibility, (3) Social trust. 5 Likert items, 2nd item reversed.",
            sampling: "Stratified random sample (by age, gender, settlement type), n = 600, standard error 2.04%, 95% margin of error ±4.0%.",
            protocol: "Survey + manifest/latent content analysis (triangulation); 12-person pretest for question clarity.",
            analysis: "100% by column by mode of use, 3rd control variable: education. Content analysis with coder agreement.",
            limitations: "1. Causal direction may be bidirectional in cross-sectional data. 2. Inaccuracy of self-reported screen time. 3. Selection bias of online panel."
          };
          saveState();
          renderInner();
        };

        document.getElementById("prefillC").onclick = () => {
          state.capstone = {
            ...state.capstone,
            question: "How effective is a university mentoring program in reducing first-year dropout?",
            iv: "Program participation (Mentored group vs. Control group)",
            dv: "Dropout (active enrollment in 2nd semester: Yes/No), credits completed (ratio); Control: admission score, first-generation status",
            hypotheses: "H1: First-year students in the mentoring program enroll in the 2nd semester at a higher rate than those in the control group.\nH0: No significant difference between the two groups.",
            ethics: "Confidential data handling with pseudonyms; independent evaluation (excluding client/university pressure by written contract); focus group with voluntary consent.",
            design: "Evaluation research (Ch. 12) with non-equivalent control group quasi-experiment (pretest + posttest) and 2 focus groups.",
            scale: "Academic integration scale (5 Likert items, 1 reversed) + objective administrative credit and dropout data.",
            sampling: "Full cohort (N=500): 150 mentored vs. 150 control students matched by admission score.",
            protocol: "Measurement at semester start and end + 2 qualitative focus groups (1 successful, 1 dropout group) to explore mechanisms.",
            analysis: "Crosstab + 3rd control variable (admission score / first-generation status) to filter selection bias.",
            limitations: "1. Selection bias due to voluntary participation. 2. Varying mentor quality. 3. External validity limited to a single institution."
          };
          saveState();
          renderInner();
        };

        document.getElementById("exportCapBtn").onclick = () => {
          const x = state.capstone;
          const mdOut = `# My Social Research Capstone Worksheet\n\n**Research question:** ${x.question}\n\n## I. Milestone – Basics, Theory, Ethics\n- **Independent variable(s):** ${x.iv}\n- **Dependent and control variable(s):** ${x.dv}\n- **Paradigms and Hypotheses:**\n${x.hypotheses}\n- **Ethical plan:**\n${x.ethics}\n\n## II. Milestone – Design, Measurement, Sampling\n- **Research design:** ${x.design}\n- **Operationalization and Scale:** ${x.scale}\n- **Sampling plan:** ${x.sampling}\n\n## III. Milestone – Data Collection and Pilot\n${x.protocol}\n\n## IV. Milestone – Analysis and Limitations\n- **Analysis plan:** ${x.analysis}\n- **Research limitations:** ${x.limitations}\n`;
          const blob = new Blob([mdOut], { type: "text/markdown;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "my_capstone_worksheet.md";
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
          <div class="hero-badge">Diagnostic Self-Assessment • 80% Progression Threshold</div>
          <h1>Self-Assessment Quizzes and Case Study Analyses</h1>
          <p>Test your knowledge by part or all at once! After each answer, you get instant detailed explanations and chapter references.</p>
          <div class="pill-tabs" style="margin-bottom:0;margin-top:12px;">
            <button class="pill-tab ${activePart === 0 ? "active" : ""}" data-qp="0">All (24+4)</button>
            <button class="pill-tab ${activePart === 1 ? "active" : ""}" data-qp="1">Part I (Ch. 1–3)</button>
            <button class="pill-tab ${activePart === 2 ? "active" : ""}" data-qp="2">Part II (Ch. 4–7)</button>
            <button class="pill-tab ${activePart === 3 ? "active" : ""}" data-qp="3">Part III (Ch. 8–12)</button>
            <button class="pill-tab ${activePart === 4 ? "active" : ""}" data-qp="4">Part IV (Ch. 13–15)</button>
          </div>
        </div>

        <div class="stat-row">
          <div class="stat-card"><div class="stat-val">${answered} / ${list.length}</div><div class="stat-label">Questions answered</div></div>
          <div class="stat-card"><div class="stat-val" style="color:var(--emerald)">${correct} / ${list.length}</div><div class="stat-label">Correct answers</div></div>
          <div class="stat-card"><div class="stat-val" style="color:${pct >= 80 ? "var(--emerald)" : "var(--amber)"}">${pct}%</div><div class="stat-label">${pct >= 80 ? "✓ Completed (≥80%)" : "Goal: at least 80%"}</div></div>
        </div>

        ${list.map((q, idx) => {
          const chosen = state.quizAnswers[q.id];
          const isAnswered = chosen !== undefined;
          return `
            <div class="quiz-card">
              <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;margin-bottom:4px;">Part ${q.part} • Chapter ${q.ch} • Question #${idx + 1}</div>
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
                  <strong>${chosen === q.answer ? "✓ Correct!" : "✗ Not quite."}</strong> ${esc(q.explain)}
                  <div style="margin-top:6px;"><button class="ghost-btn" style="padding:4px 9px;font-size:12px;" data-jump-ch="${q.ch}">→ Jump to Chapter ${q.ch}</button></div>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}

        <h2 style="color:var(--text-strong);margin-top:28px;">Case Study Analyses (${cases.length})</h2>
        ${cases.map((cs, ci) => `
          <div class="card" style="margin-bottom:16px;">
            <h3 style="margin-top:0;color:var(--sky);">${esc(cs.title)}</h3>
            <blockquote style="margin:10px 0;padding:12px 14px;border-left:4px solid var(--amber);background:rgba(245,158,11,0.1);border-radius:0 9px 9px 0;">${esc(cs.prompt)}</blockquote>
            <p style="font-weight:700;font-size:14px;">Task: ${esc(cs.task)}</p>
            <button class="btn secondary" data-case-btn="${ci}">Show/hide sample solution</button>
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
    const grade = totalRubric >= 90 ? "5 (Excellent)" : totalRubric >= 75 ? "4 (Good)" : totalRubric >= 60 ? "3 (Satisfactory)" : "Needs improvement";

    main.innerHTML = `
      <div class="hero">
        <div class="hero-badge">14-Week Syllabus • Flipped Classroom + Self-Study Plan</div>
        <h1>Instructor's Guide, Lesson Plans, and Grading Rubric</h1>
        <p>Complete semester schedule broken down into 14 weeks (for 4–6 hours/week self-study or weekly 90-minute seminars), 4 detailed workshop lesson plans, and an interactive 100-point grading rubric calculator.</p>
      </div>

      <section class="card" style="margin-bottom:20px;">
        <h2>1. Full 14-Week Schedule</h2>
        <div class="table-wrap"><table>
          <thead><tr><th>Week</th><th>Part / Chapter</th><th>Topic</th><th>Self-study</th><th>90-min Workshop / Practice</th><th>Milestone</th></tr></thead>
          <tbody>
            ${window.COURSE_META.syllabus14.map(w => `
              <tr>
                <td><strong>Week ${w.week}</strong></td>
                <td>Part ${w.part} • ${esc(w.ch)}</td>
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
        <h2>2. Detailed 90-Minute Seminar Lesson Plans (4 Key Workshops)</h2>
        ${window.COURSE_META.workshops90.map(w => `
          <div style="border:1px solid var(--border);border-radius:11px;padding:14px 16px;margin-bottom:12px;background:var(--bg);">
            <div style="font-size:12px;font-weight:800;color:var(--sky);">${esc(w.week)}</div>
            <h3 style="margin:4px 0 10px;">${esc(w.title)}</h3>
            <div class="table-wrap" style="margin:0;"><table>
              <thead><tr><th style="width:110px;">Timeframe</th><th style="width:160px;">Section</th><th>In-class activity</th></tr></thead>
              <tbody>
                ${w.blocks.map(b => `<tr><td><strong>${esc(b.min)}</strong></td><td>${esc(b.phase)}</td><td>${esc(b.detail)}</td></tr>`).join("")}
              </tbody>
            </table></div>
          </div>
        `).join("")}
      </section>

      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <h2 style="margin:0;">3. Interactive 100-Point Grading Rubric</h2>
          <div style="font-size:18px;font-weight:800;color:var(--emerald);" id="rubricTotalBadge">${totalRubric} / 100 points — ${grade}</div>
        </div>
        <p style="font-size:13.5px;color:var(--text-muted);">Set the scores for the 5 dimensions for your own portfolio self-assessment or for student grading:</p>
        ${window.COURSE_META.rubricDimensions.map(d => `
          <div style="border:1px solid var(--border);border-radius:10px;padding:12px 14px;margin-bottom:10px;background:var(--bg);">
            <div class="slider-row" style="margin:0 0 6px;">
              <strong>${esc(d.name)}</strong>
              <input type="range" min="0" max="${d.max}" value="${state.rubric[d.id]}" data-rubric="${d.id}" />
              <strong id="rVal_${d.id}">${state.rubric[d.id]} / ${d.max} pts</strong>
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
        document.getElementById(`rVal_${id}`).textContent = `${sl.value} / 20 pts`;
        const tot = Object.values(state.rubric).reduce((a, b) => a + Number(b), 0);
        const gr = tot >= 90 ? "5 (Excellent)" : tot >= 75 ? "4 (Good)" : tot >= 60 ? "3 (Satisfactory)" : "Needs improvement";
        document.getElementById("rubricTotalBadge").textContent = `${tot} / 100 points — ${gr}`;
        saveState();
      };
    });
  }

  // ==================== VIEW 8: 12-POINT CHECKLIST ====================
  function renderChecklist(main) {
    const doneCount = state.checklistDone.length;
    main.innerHTML = `
      <div class="hero">
        <div class="hero-badge">Final Practical Toolkit • ${doneCount} / 12 checked</div>
        <h1>12-Point Pre-Research Quick Test</h1>
        <p>Before starting any real research (thesis, company survey, market research, or program evaluation), check and tick off all 12 points!</p>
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
          hits.push({ title: `Chapter ${ch.num}: ${ch.title}`, meta: `...${snippet}...`, action: () => navigate({ type: "chapter", id: ch.num }) });
        }
      }
      for (const qz of window.COURSE_META.quizzes) {
        if (qz.q.toLowerCase().includes(q) || qz.explain.toLowerCase().includes(q)) {
          hits.push({ title: `Quiz (Part ${qz.part} / Ch. ${qz.ch})`, meta: qz.q.slice(0, 95) + "...", action: () => navigate({ type: "quiz", id: qz.part }) });
        }
      }
      if (!hits.length) {
        box.innerHTML = `<div class="search-hit"><span class="search-hit-meta">No results for: “${esc(q)}”</span></div>`;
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
      if (confirm("Are you sure you want to delete your saved progress, quiz answers, and worksheet?")) {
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