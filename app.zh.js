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
          const labels = { note: "注释", tip: "实用技巧 / 工作坊", important: "重要", warning: "警告", caution: "关键规则" };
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
            <span style="font-size:11px;color:var(--text-muted)">学习路径 →</span>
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
        <div class="hero-badge">完整交互式教学包 • 自主学习 + 教师手册</div>
        <h1>社会研究基础 — 实践学院</h1>
        <p>基于Earl Babbie经典教材（<em>The Basics of Social Research，第4版</em>）的完整、实践导向课程：4大模块，15章，每部分配有教学路径，4个交互式方法实验室，贯穿式Capstone项目，24+4自测题/案例分析，以及14周教师教学大纲。</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn" id="startPart1Btn">第一部分学习路径开始 →</button>
          <button class="btn secondary" id="goLabsBtn">交互实验室（4个）</button>
          <button class="btn secondary" id="goCapstoneBtn">Capstone 工作手册</button>
          <button class="btn secondary" id="goQuizBtn">自测题</button>
        </div>
      </section>

      <section class="stat-row">
        <div class="stat-card">
          <div class="stat-val">${p.chDone} / ${p.chTotal}</div>
          <div class="stat-label">已完成章节</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">${p.qCorrect} / ${p.qTotal}</div>
          <div class="stat-label">答对自测题</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">${p.clDone} / ${p.clTotal}</div>
          <div class="stat-label">12项快速检测</div>
        </div>
        <div class="stat-card">
          <div class="stat-val" style="color:var(--emerald)">${p.pct}%</div>
          <div class="stat-label">总进度</div>
        </div>
      </section>

      <h2 style="margin-bottom:6px;color:var(--text-strong);">完整学习路径（4部分 → 4项实际成果）</h2>
      <p style="margin-top:0;color:var(--text-muted);font-size:14px;">点击任意部分，查看详细学习路径、进度安排和章节！</p>

      <div class="pathway-grid">
        ${window.COURSE_META.parts.map(part => {
          const done = part.chapters.filter(n => state.completedChapters.includes(`ch${n}`)).length;
          return `
            <div class="pathway-card" style="border-top-color:${part.color}" data-open-part="${part.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="pathway-tag" style="color:${part.color}">${part.roman} • ${part.hours}</span>
                <span style="font-size:12px;color:var(--text-muted)">${done}/${part.chapters.length} 已完成</span>
              </div>
              <h3 class="pathway-title">${esc(part.title)}</h3>
              <p style="font-size:13px;color:var(--text-muted);margin:0;">${esc(part.summary)}</p>
              <div class="pathway-outcome"><strong>成果：</strong> ${esc(part.outcome)}</div>
              <div style="margin-top:auto;font-size:12.5px;font-weight:700;color:${part.color};">打开路径与章节 →</div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>自主学习推荐流程</h3>
          <ol style="font-size:13.5px;padding-left:20px;margin:0;">
            <li><strong>选择Capstone主题</strong>（远程办公 / 社交媒体 / 导师项目 / 自定）。</li>
            <li>依次完成<strong>第一至第四部分学习路径</strong>，勾选已完成章节。</li>
            <li>体验<strong>4个交互实验室</strong>（抽样误差、三变量诊断、问卷诊所、方法选择器）。</li>
            <li>每部分结束后完成<strong>自测题</strong>（目标：≥80%）和<strong>Capstone工作单</strong>！</li>
          </ol>
        </div>
        <div class="card">
          <h3>教师与培训师（14周）</h3>
          <p style="font-size:13.5px;color:var(--text-muted);margin-top:0;">在<strong>14周教学大纲 &amp; 教师</strong>模块中，提供完整的<em>翻转课堂</em>进度表、4个精确到分钟的90分钟工作坊教案（伦理审批角色扮演、量表构建实验、问卷诊所、社会学诊断）及交互式100分评分量表。</p>
          <button class="btn secondary" id="goInstructorBtn">打开14周教学大纲 →</button>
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
        <div class="hero-badge" style="color:${part.color}">${part.roman} • 学习路径 • ${part.hours}</div>
        <h1>${esc(part.title)}</h1>
        <p>${esc(part.summary)}</p>
        <div style="font-size:13.5px;color:var(--text-strong);"><strong>预期实践成果：</strong> ${esc(part.outcome)}</div>
      </div>

      <h2 style="color:var(--text-strong);margin-bottom:8px;">分步学习路径</h2>
      <div class="step-flow">
        ${part.roadmap.map(s => {
          const isDone = state.completedChapters.includes(`ch${s.ch}`);
          return `
            <div class="step-node" data-go-ch="${s.ch}">
              <div class="step-badge" style="background:${isDone ? "var(--emerald)" : part.color}">${isDone ? "✓" : s.step}</div>
              <div>
                <div style="font-weight:700;color:var(--text-strong);font-size:15px;">第${s.ch}章：${esc(s.title)} <span style="font-size:12px;color:var(--text-muted);font-weight:500;">（${s.time}）</span></div>
                <div class="step-meta"><strong>学习目标：</strong> ${esc(s.goal)}</div>
                <div class="step-meta"><strong>实践成果：</strong> ${esc(s.deliverable)}</div>
              </div>
              <button class="btn secondary">打开 →</button>
            </div>
          `;
        }).join("")}
      </div>

      <div class="gate-box">
        <div>
          <div style="font-weight:800;color:var(--emerald);font-size:12px;text-transform:uppercase;">${part.roman} – 自测关卡</div>
          <div style="font-weight:600;color:var(--text-strong);margin-top:3px;">${esc(part.gateQuestion)}</div>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">本部分自测成绩：<strong>${qCorrect}/${partQuizzes.length}</strong></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn emerald" id="partQuizBtn">${part.roman} 自测题 &amp; 案例分析</button>
          <button class="btn secondary" id="partCapstoneBtn">Capstone 里程碑</button>
          ${part.id < 4 ? `<button class="btn" id="nextPartBtn">下一部分：${part.id + 1} →</button>` : `<button class="btn" id="goCheckBtn">12项快速检测 →</button>`}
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
        <button class="ghost-btn" id="backPartBtn">← ${part.roman}：${esc(part.title)}（学习路径）</button>
        <button class="btn ${isDone ? "emerald" : "secondary"}" id="toggleDoneBtn">
          ${isDone ? "✓ 已完成本章" : "○ 标记为已完成"}
        </button>
      </div>

      <article class="card md-body">
        ${renderMarkdown(ch.markdown)}
      </article>

      <div class="ch-footer">
        <div>
          ${chNum > 1 ? `<button class="btn secondary" id="prevChBtn">← 第${chNum - 1}章</button>` : ""}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn secondary" id="chQuizBtn">${part.roman} 自测题</button>
          ${chNum < 15 ? `<button class="btn" id="nextChBtn">下一章：第${chNum + 1}章 →</button>` : `<button class="btn emerald" id="finishBtn">12项快速检测 →</button>`}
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
        <div class="hero-badge">4个交互式方法实验室</div>
        <h1>实践模拟器与计算器</h1>
        <p>现场体验Earl Babbie最重要的研究方法工具：抽样误差计算器、多变量社会学诊断、交互式问卷诊所与方法选择决策矩阵。</p>
      </div>

      <!-- LAB 1 -->
      <section class="lab-card">
        <h2>实验室1：抽样误差与置信区间计算器（第7章）</h2>
        <p style="font-size:13.5px;color:var(--text-muted);">测试样本量（<em>n</em>）增加时抽样误差如何降低，以及为何50/50%分布误差最大！</p>
        <div class="slider-row">
          <label for="nSlider"><strong>样本量 (n)：</strong></label>
          <input type="range" id="nSlider" min="50" max="2500" step="50" value="400" />
          <strong id="nVal">400人</strong>
        </div>
        <div class="slider-row">
          <label for="pSlider"><strong>测量比例 (P)：</strong></label>
          <input type="range" id="pSlider" min="5" max="95" step="5" value="50" />
          <strong id="pVal">50%</strong>
        </div>
        <div class="stat-row" style="margin-top:14px;margin-bottom:8px;">
          <div class="stat-card"><div class="stat-val" id="seOut">2,50%</div><div class="stat-label">标准误 (s)</div></div>
          <div class="stat-card"><div class="stat-val" id="moeOut" style="color:var(--sky)">±4,90%</div><div class="stat-label">95%误差范围 (±1.96s)</div></div>
          <div class="stat-card"><div class="stat-val" id="ciOut" style="color:var(--emerald)">45,1% – 54,9%</div><div class="stat-label">95%置信区间</div></div>
        </div>
        <div class="ci-bar-wrap">
          <div id="ciBand" class="ci-band"></div>
          <div id="ciPoint" class="ci-point"></div>
        </div>
        <div id="ciNote" style="font-size:13px;color:var(--text-muted);"></div>
      </section>

      <!-- LAB 2 -->
      <section class="lab-card">
        <h2>实验室2：社会学诊断与三变量交叉表（第14章）</h2>
        <p style="font-size:13.5px;color:var(--text-muted);">开启<strong>第3个控制变量</strong>，观察结论如何发生根本变化！提示：<em>列加和100% → 行读取！</em></p>
        <div class="pill-tabs">
          <button class="pill-tab active" data-diag="remote2">远程办公 → 职业倦怠（2变量）</button>
          <button class="pill-tab" data-diag="remote3">远程办公 × 领导支持（3变量！）</button>
          <button class="pill-tab" data-diag="wage3">性别工资差 × 工龄（诊断）</button>
        </div>
        <div id="diagOutput"></div>
      </section>

      <!-- LAB 3 -->
      <section class="lab-card">
        <h2>实验室3：交互式问卷诊所（第9章）</h2>
        <p style="font-size:13.5px;color:var(--text-muted);">点击有问题的题目，查看诊断与Babbie九大黄金法则修正版：</p>
        <div id="clinicList"></div>
      </section>

      <!-- LAB 4 -->
      <section class="lab-card">
        <h2>实验室4：方法选择决策矩阵（第三部分）</h2>
        <div class="field-group">
          <label for="methodGoal">请选择你的研究目标：</label>
          <select id="methodGoal">
            <option value="causal">严格因果关系证明（受控环境）</option>
            <option value="large">大样本群体态度、比例的代表性描述</option>
            <option value="deep">深度理解、隐性过程与生活世界探索（自然情境）</option>
            <option value="unobtrusive">无反应性研究（媒体、文本、历史或统计数据）</option>
            <option value="eval">真实干预、培训或导师项目效果测量</option>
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
      document.getElementById("nVal").textContent = `${n}人`;
      document.getElementById("pVal").textContent = `${pPct}%`;
      document.getElementById("seOut").textContent = `${se.toFixed(2).replace(".", ",")}%`;
      document.getElementById("moeOut").textContent = `±${moe.toFixed(2).replace(".", ",")}%`;
      document.getElementById("ciOut").textContent = `${low.toFixed(1).replace(".", ",")}% – ${high.toFixed(1).replace(".", ",")}%`;
      document.getElementById("ciBand").style.left = `${low}%`;
      document.getElementById("ciBand").style.width = `${high - low}%`;
      document.getElementById("ciPoint").style.left = `${pPct}%`;
      document.getElementById("ciNote").innerHTML = n >= 1000
        ? "<strong>提示：</strong>样本量超过1000后，进一步降低误差将非常昂贵（误差减半需4倍样本量！）。"
        : "<strong>提示：</strong>尝试将样本量扩大4倍（如400→1600）：误差将精确减半！";
    };
    document.getElementById("nSlider").oninput = updateLab1;
    document.getElementById("pSlider").oninput = updateLab1;
    updateLab1();

    // Wire Lab 2
    const diagViews = {
      remote2: `
        <div class="table-wrap"><table>
          <thead><tr><th>职业倦怠水平</th><th>到岗办公（N=120）</th><th>混合办公（N=160）</th><th>全远程办公（N=120）</th></tr></thead>
          <tbody>
            <tr><td><strong>高倦怠</strong></td><td>34%</td><td style="color:var(--emerald);font-weight:700">22%</td><td style="color:var(--rose);font-weight:700">41%</td></tr>
            <tr><td>低/中等</td><td>66%</td><td>78%</td><td>59%</td></tr>
          </tbody>
        </table></div>
        <p style="font-size:13.5px;"><strong>二变量印象：</strong>表面看全远程办公倦怠最高（41% vs 22%）。请点击<strong>三变量</strong>标签！</p>
      `,
      remote3: `
        <div class="table-wrap"><table>
          <thead><tr><th>领导支持（第3变量）</th><th>到岗办公</th><th>混合办公</th><th>全远程办公</th></tr></thead>
          <tbody>
            <tr><td><strong>高领导支持</strong></td><td>20% (N=60)</td><td>16% (N=90)</td><td style="color:var(--emerald);font-weight:700">18% (N=50)</td></tr>
            <tr><td><strong>低领导支持</strong></td><td>48% (N=60)</td><td>30% (N=70)</td><td style="color:var(--rose);font-weight:700">57% (N=70)</td></tr>
          </tbody>
        </table></div>
        <div class="alert alert-important" style="padding:12px;border-radius:9px;background:var(--accent-soft);border-left:4px solid var(--accent);font-size:13.5px;">
          <strong>诊断发现：</strong>高领导支持下，全远程办公劣势<em>消失</em>（18% vs 16–20%）！职业倦怠并非由远程办公本身，而是与<strong>低领导支持的交互</strong>（57%）驱动。
        </div>
      `,
      wage3: `
        <div class="table-wrap"><table>
          <thead><tr><th>公司工龄（控制）</th><th>男性-高薪（%）</th><th>女性-高薪（%）</th><th>差异</th></tr></thead>
          <tbody>
            <tr><td>0–2年</td><td>38% (N=80)</td><td>24% (N=85)</td><td style="color:var(--rose)">-14%点</td></tr>
            <tr><td>3–5年</td><td>56% (N=90)</td><td>39% (N=80)</td><td style="color:var(--rose)">-17%点</td></tr>
            <tr><td>6年以上</td><td>74% (N=70)</td><td>52% (N=65)</td><td style="color:var(--rose)">-22%点</td></tr>
          </tbody>
        </table></div>
        <div class="alert alert-warning" style="padding:12px;border-radius:9px;background:rgba(245,158,11,0.12);border-left:4px solid var(--amber);font-size:13.5px;">
          <strong>社会学诊断（Babbie第14章）：</strong>控制工龄后，<em>每一组</em>性别工资差依然存在——“男性工龄更长”解释被证伪！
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
      { bad: "“您是否也觉得城市公共交通又贵又差？”", err: "引导/偏见 且 双重问题（价格+质量）。", fix: "分为两道中性问题：（1）您如何评价票价（1–5分）？（2）您对准点率和清洁度满意吗（1–5分）？" },
      { bad: "“您的年龄？[18–25] [25–35] [35–50] [50–65]”", err: "区间不互斥（25、35、50重复）且不穷尽（<18和>65缺失）。", fix: "开放式（___岁）或[18岁以下][18–24][25–34][35–49][50–64][65岁及以上]。" },
      { bad: "“您不认为不应该禁止市区滑板车吗？”", err: "双重否定——极易误解。", fix: "“您认为应允许还是限制市区电动滑板车使用？”" },
      { bad: "“您多支持2019年市政条例第4条b款？”", err: "答题者缺乏知识——大多数人不了解，只能猜测。", fix: "先设过滤题（是否听说过？），再用一句话通俗介绍后再问意见。" }
    ];
    document.getElementById("clinicList").innerHTML = clinicItems.map((it, idx) => `
      <div class="quiz-card" style="margin-bottom:10px;">
        <div style="font-weight:700;color:var(--rose);margin-bottom:8px;">错误 #${idx + 1}：${esc(it.bad)}</div>
        <button class="btn secondary" data-reveal-clinic="${idx}">显示诊断与修正版</button>
        <div id="clinicSol${idx}" style="display:none;margin-top:10px;" class="quiz-explain">
          <div><strong>问题：</strong> ${esc(it.err)}</div>
          <div style="margin-top:5px;"><strong>修正版：</strong> ${esc(it.fix)}</div>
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
      causal: { name: "经典或Solomon四组实验（第8章）", pros: "最高内部效度，随机分组实现因果推断。", cons: "情境人为（外部效度较低），伦理限制。", pair: "田野调查或问卷调查以增强外部效度。" },
      large: { name: "概率抽样问卷调查/Survey（第7、9章）", pros: "大样本，统计推断，快速高效。", cons: "表层，低响应率风险，选项人为。", pair: "10–15个半结构深访补充“为什么”（序贯三角验证）。" },
      deep: { name: "定性田野调查/深访/焦点小组（第10章）", pros: "高效度，灵活，深度情境理解。", cons: "信度较低，统计不可推广。", pair: "定量调查或现有统计数据测量现象普遍性。" },
      unobtrusive: { name: "内容分析/现有统计/历史比较（第11章）", pros: "零反应性（无霍桑效应），便宜，可追溯历史。", cons: "仅限现有数据，统计定义/效度偏差。", pair: "显性+隐性编码结合，或补充专家访谈。" },
      eval: { name: "评估研究—准实验/多时序设计（第12章）", pros: "真实情境下测量项目实际效果，实践价值高。", cons: "选择偏差，强烈政治/委托方压力。", pair: "对流失者进行定性焦点小组（分析流失原因）。" }
    };
    const updateLab4 = () => {
      const m = methods[document.getElementById("methodGoal").value];
      document.getElementById("methodResult").innerHTML = `
        <h3 style="margin-top:0;color:var(--emerald);">${esc(m.name)}</h3>
        <p style="margin:6px 0;font-size:13.5px;"><strong>优势：</strong> ${esc(m.pros)}</p>
        <p style="margin:6px 0;font-size:13.5px;"><strong>局限：</strong> ${esc(m.cons)}</p>
        <p style="margin:6px 0;font-size:13.5px;"><strong>推荐三角验证搭配：</strong> ${esc(m.pair)}</p>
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
          <div class="hero-badge">贯穿式实践大师项目</div>
          <h1>Capstone 工作手册 &amp; 完整范例</h1>
          <p>在此自动保存你的研究项目，一键导出Markdown，或学习<strong>A主题（远程办公、敬业度与倦怠）</strong>的完整范例！</p>
          <div class="pill-tabs" style="margin-bottom:0;margin-top:12px;">
            <button class="pill-tab ${tab === "workbench" ? "active" : ""}" id="capTabWork">✎ 我的可填写工作单</button>
            <button class="pill-tab ${tab === "model" ? "active" : ""}" id="capTabModel">★ 完整范例（A主题）</button>
          </div>
        </div>

        ${tab === "model"
          ? `<article class="card md-body">${renderMarkdown(window.ACADEMY_DOCS.capstoneMd)}</article>`
          : `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
                <h2 style="margin:0;">我的研究工作单（自动保存）</h2>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button class="btn secondary" id="prefillB">加载B主题模板</button>
                  <button class="btn secondary" id="prefillC">加载C主题模板</button>
                  <button class="btn emerald" id="exportCapBtn">⬇ 下载工作单（.md）</button>
                </div>
              </div>

              <div class="field-group">
                <label>研究主题 / 问题</label>
                <input type="text" data-cap="question" value="${esc(c.question)}" placeholder="如：社交媒体使用与公共信任之间有何关系？" />
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>第一里程碑 – 自变量及属性</label>
                  <textarea rows="3" data-cap="iv" placeholder="如：每日社交媒体使用（0–1小时，1–3小时，3小时以上）...">${esc(c.iv)}</textarea>
                </div>
                <div class="field-group">
                  <label>第一里程碑 – 因变量与控制变量</label>
                  <textarea rows="3" data-cap="dv" placeholder="如：公共信任指数（4–20分）；控制：学历、年龄...">${esc(c.dv)}</textarea>
                </div>
              </div>

              <div class="field-group">
                <label>第一里程碑 – 三大范式视角 + 可证伪假设（H1, H2, H0）</label>
                <textarea rows="4" data-cap="hypotheses" placeholder="冲突/象征互动/功能主义 + Dunlap规则下H1、H2、H0...">${esc(c.hypotheses)}</textarea>
              </div>

              <div class="field-group">
                <label>第一里程碑 – 伦理风险（匿名vs保密）与知情同意</label>
                <textarea rows="3" data-cap="ethics" placeholder="风险、数据保护、志愿参与...">${esc(c.ethics)}</textarea>
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>第二里程碑 – 研究设计（目标、分析单位、时间维度）</label>
                  <textarea rows="3" data-cap="design" placeholder="如：解释性目标，个体分析单位，横断面+定性访谈...">${esc(c.design)}</textarea>
                </div>
                <div class="field-group">
                  <label>第二里程碑 – 操作化与4–5道Likert题（含1道反向）</label>
                  <textarea rows="3" data-cap="scale" placeholder="三维度+4–5道陈述，标明反向题...">${esc(c.scale)}</textarea>
                </div>
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>第二里程碑 – 目标总体、抽样框、样本量(n)与误差</label>
                  <textarea rows="3" data-cap="sampling" placeholder="如：分层随机抽样，n=400，95%误差±4.9%...">${esc(c.sampling)}</textarea>
                </div>
                <div class="field-group">
                  <label>第三里程碑 – 数据收集方案、三角验证与预测试</label>
                  <textarea rows="3" data-cap="protocol" placeholder="方法组合，10人思维朗读预测试...">${esc(c.protocol)}</textarea>
                </div>
              </div>

              <div class="grid-2">
                <div class="field-group">
                  <label>第四里程碑 – 编码表、交叉表+第3控制变量、定性编码</label>
                  <textarea rows="3" data-cap="analysis" placeholder="哪一变量为100%？控制哪一第3变量？">${esc(c.analysis)}</textarea>
                </div>
                <div class="field-group">
                  <label>第四里程碑 – 研究局限真实列举（至少3条）</label>
                  <textarea rows="3" data-cap="limitations" placeholder="1. 横断面... 2. 自报偏差... 3. 响应率...">${esc(c.limitations)}</textarea>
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
            question: "社交媒体使用方式与公共信任之间有何关系？",
            iv: "社交媒体使用方式（被动刷屏 vs 主动获取新闻 vs 多元来源）；每日时长（比率型：小时/天）",
            dv: "公共信任指数（4–20分）；控制变量：学历、年龄、线下政治参与",
            hypotheses: "H1：单一社交媒体新闻获取与制度信任负相关。\nH2：多渠道信息获取者信任度高于仅依赖算法推荐者。\nH0：无显著差异。",
            ethics: "完全匿名在线问卷（不存储IP/邮箱）；知情同意与自愿退出权。",
            design: "描述性与解释性目标；分析单位：成年网民（排除生态谬误）；横断面问卷+100条内容分析。",
            scale: "维度：（1）制度信任，（2）媒体可信度，（3）社会信任。5道Likert题，第2题为反向题。",
            sampling: "分层随机抽样（按年龄、性别、城市类型），n=600，标准误2.04%，95%误差±4.0%。",
            protocol: "问卷+显性/隐性内容分析（三角验证）；12人预测试（题目理解）。",
            analysis: "以使用方式为列100%，第3控制变量：学历。内容分析双人一致性。",
            limitations: "1. 横断面数据因果方向可能双向。2. 自报屏幕时间不准确。3. 在线样本选择偏差。"
          };
          saveState();
          renderInner();
        };

        document.getElementById("prefillC").onclick = () => {
          state.capstone = {
            ...state.capstone,
            question: "大学导师项目对一年级学生流失率的影响如何？",
            iv: "项目参与（导师组 vs 控制组）",
            dv: "流失（第二学期是否在读：是/否），已修学分（比率）；控制：高考分数，第一代大学生身份",
            hypotheses: "H1：参与导师项目的新生第二学期在读比例高于对照组。\nH0：两组无显著差异。",
            ethics: "数据保密化处理（化名）；独立评估（排除委托/校方压力，签署书面协议）；焦点小组自愿同意。",
            design: "评估研究（第12章）采用非等组准实验（前测+后测）及2个焦点小组。",
            scale: "学业融入量表（5道Likert题，含1道反向）+客观学分与休学数据。",
            sampling: "全体年级（N=500）：150导师组 vs 150按高考分数配对的对照组。",
            protocol: "学期初末测量+2个定性焦点小组（1组成功，1组流失，探究机制）。",
            analysis: "交叉表+第3控制变量（高考分/第一代身份）排除选择偏差。",
            limitations: "1. 志愿参与导致选择偏差。2. 导师质量差异。3. 仅限单一院校，外部效度有限。"
          };
          saveState();
          renderInner();
        };

        document.getElementById("exportCapBtn").onclick = () => {
          const x = state.capstone;
          const mdOut = `# 我的社会研究Capstone工作单\n\n**研究问题：** ${x.question}\n\n## 第一里程碑 – 基础、理论、伦理\n- **自变量：** ${x.iv}\n- **因变量与控制变量：** ${x.dv}\n- **范式与假设：**\n${x.hypotheses}\n- **伦理方案：**\n${x.ethics}\n\n## 第二里程碑 – 设计、测量、抽样\n- **研究设计：** ${x.design}\n- **操作化与量表：** ${x.scale}\n- **抽样方案：** ${x.sampling}\n\n## 第三里程碑 – 数据收集与预测试\n${x.protocol}\n\n## 第四里程碑 – 分析与局限\n- **分析方案：** ${x.analysis}\n- **研究局限：** ${x.limitations}\n`;
          const blob = new Blob([mdOut], { type: "text/markdown;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "我的_capstone_工作单.md";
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
          <div class="hero-badge">诊断自测 • 80%通过门槛</div>
          <h1>自测题与案例分析</h1>
          <p>分部分或整体测试你的知识！每题均有即时详细解析与章节回溯。</p>
          <div class="pill-tabs" style="margin-bottom:0;margin-top:12px;">
            <button class="pill-tab ${activePart === 0 ? "active" : ""}" data-qp="0">全部（24+4）</button>
            <button class="pill-tab ${activePart === 1 ? "active" : ""}" data-qp="1">第一部分（第1–3章）</button>
            <button class="pill-tab ${activePart === 2 ? "active" : ""}" data-qp="2">第二部分（第4–7章）</button>
            <button class="pill-tab ${activePart === 3 ? "active" : ""}" data-qp="3">第三部分（第8–12章）</button>
            <button class="pill-tab ${activePart === 4 ? "active" : ""}" data-qp="4">第四部分（第13–15章）</button>
          </div>
        </div>

        <div class="stat-row">
          <div class="stat-card"><div class="stat-val">${answered} / ${list.length}</div><div class="stat-label">已答题数</div></div>
          <div class="stat-card"><div class="stat-val" style="color:var(--emerald)">${correct} / ${list.length}</div><div class="stat-label">答对题数</div></div>
          <div class="stat-card"><div class="stat-val" style="color:${pct >= 80 ? "var(--emerald)" : "var(--amber)"}">${pct}%</div><div class="stat-label">${pct >= 80 ? "✓ 已通过（≥80%）" : "目标：至少80%"}</div></div>
        </div>

        ${list.map((q, idx) => {
          const chosen = state.quizAnswers[q.id];
          const isAnswered = chosen !== undefined;
          return `
            <div class="quiz-card">
              <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;margin-bottom:4px;">第${q.part}部分 • 第${q.ch}章 • 题目 #${idx + 1}</div>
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
                  <strong>${chosen === q.answer ? "✓ 正确！" : "✗ 不完全正确。"}</strong> ${esc(q.explain)}
                  <div style="margin-top:6px;"><button class="ghost-btn" style="padding:4px 9px;font-size:12px;" data-jump-ch="${q.ch}">→ 跳转到第${q.ch}章</button></div>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}

        <h2 style="color:var(--text-strong);margin-top:28px;">案例分析（共${cases.length}个）</h2>
        ${cases.map((cs, ci) => `
          <div class="card" style="margin-bottom:16px;">
            <h3 style="margin-top:0;color:var(--sky);">${esc(cs.title)}</h3>
            <blockquote style="margin:10px 0;padding:12px 14px;border-left:4px solid var(--amber);background:rgba(245,158,11,0.1);border-radius:0 9px 9px 0;">${esc(cs.prompt)}</blockquote>
            <p style="font-weight:700;font-size:14px;">任务：${esc(cs.task)}</p>
            <button class="btn secondary" data-case-btn="${ci}">显示/隐藏范例答案</button>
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
    const grade = totalRubric >= 90 ? "5（优秀）" : totalRubric >= 75 ? "4（良好）" : totalRubric >= 60 ? "3（及格）" : "需改进";

    main.innerHTML = `
      <div class="hero">
        <div class="hero-badge">14周教学大纲 • 翻转课堂 + 自主学习计划</div>
        <h1>教师手册、教案与评分量表</h1>
        <p>完整14周进度表（每周4–6小时自主学习或每周90分钟研讨课），4份详细工作坊教案，交互式100分评分量表计算器。</p>
      </div>

      <section class="card" style="margin-bottom:20px;">
        <h2>1. 完整14周进度表</h2>
        <div class="table-wrap"><table>
          <thead><tr><th>周</th><th>部分/章节</th><th>主题</th><th>自主学习</th><th>90分钟工作坊/实践</th><th>里程碑</th></tr></thead>
          <tbody>
            ${window.COURSE_META.syllabus14.map(w => `
              <tr>
                <td><strong>第${w.week}周</strong></td>
                <td>第${w.part}部分 • ${esc(w.ch)}</td>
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
        <h2>2. 详细90分钟研讨课教案（4大工作坊）</h2>
        ${window.COURSE_META.workshops90.map(w => `
          <div style="border:1px solid var(--border);border-radius:11px;padding:14px 16px;margin-bottom:12px;background:var(--bg);">
            <div style="font-size:12px;font-weight:800;color:var(--sky);">${esc(w.week)}</div>
            <h3 style="margin:4px 0 10px;">${esc(w.title)}</h3>
            <div class="table-wrap" style="margin:0;"><table>
              <thead><tr><th style="width:110px;">时间分配</th><th style="width:160px;">环节</th><th>课堂活动</th></tr></thead>
              <tbody>
                ${w.blocks.map(b => `<tr><td><strong>${esc(b.min)}</strong></td><td>${esc(b.phase)}</td><td>${esc(b.detail)}</td></tr>`).join("")}
              </tbody>
            </table></div>
          </div>
        `).join("")}
      </section>

      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <h2 style="margin:0;">3. 交互式100分评分量表</h2>
          <div style="font-size:18px;font-weight:800;color:var(--emerald);" id="rubricTotalBadge">${totalRubric} / 100分 — ${grade}</div>
        </div>
        <p style="font-size:13.5px;color:var(--text-muted);">设置5个维度分数，用于自评或学生评分：</p>
        ${window.COURSE_META.rubricDimensions.map(d => `
          <div style="border:1px solid var(--border);border-radius:10px;padding:12px 14px;margin-bottom:10px;background:var(--bg);">
            <div class="slider-row" style="margin:0 0 6px;">
              <strong>${esc(d.name)}</strong>
              <input type="range" min="0" max="${d.max}" value="${state.rubric[d.id]}" data-rubric="${d.id}" />
              <strong id="rVal_${d.id}">${state.rubric[d.id]} / ${d.max}分</strong>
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
        document.getElementById(`rVal_${id}`).textContent = `${sl.value} / 20分`;
        const tot = Object.values(state.rubric).reduce((a, b) => a + Number(b), 0);
        const gr = tot >= 90 ? "5（优秀）" : tot >= 75 ? "4（良好）" : tot >= 60 ? "3（及格）" : "需改进";
        document.getElementById("rubricTotalBadge").textContent = `${tot} / 100分 — ${gr}`;
        saveState();
      };
    });
  }

  // ==================== VIEW 8: 12-POINT CHECKLIST ====================
  function renderChecklist(main) {
    const doneCount = state.checklistDone.length;
    main.innerHTML = `
      <div class="hero">
        <div class="hero-badge">结项实践工具包 • ${doneCount} / 12 已勾选</div>
        <h1>12项研究前快速检测</h1>
        <p>在开展任何实际研究（毕业论文、企业调研、市场调查或项目评估）前，请务必检查并勾选全部12项！</p>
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
      if (q.length < 1) {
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
          hits.push({ title: `第${ch.num}章：${ch.title}`, meta: `...${snippet}...`, action: () => navigate({ type: "chapter", id: ch.num }) });
        }
      }
      for (const qz of window.COURSE_META.quizzes) {
        if (qz.q.toLowerCase().includes(q) || qz.explain.toLowerCase().includes(q)) {
          hits.push({ title: `自测题（第${qz.part}部分 / 第${qz.ch}章）`, meta: qz.q.slice(0, 95) + "...", action: () => navigate({ type: "quiz", id: qz.part }) });
        }
      }
      if (!hits.length) {
        box.innerHTML = `<div class="search-hit"><span class="search-hit-meta">未找到：“${esc(q)}”</span></div>`;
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
      if (confirm("确定要清除所有进度、自测答案和工作单吗？")) {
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