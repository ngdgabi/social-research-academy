(() => {
  const DATA = window.SRA_ENHANCEMENTS_DATA;
  if (!DATA) return;

  const htmlLang = (document.documentElement.lang || "hu").toLowerCase();
  const LANG = htmlLang.startsWith("zh") ? "zh" : htmlLang.startsWith("en") ? "en" : "hu";
  const T = DATA.ui[LANG];
  const SPEECH_LANG = LANG === "zh" ? "zh-CN" : LANG === "en" ? "en-US" : "hu-HU";

  let pendingSectionId = null;
  let returnQuizPart = null;
  let activePlayerCleanup = null;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stopAnyVideo() {
    if (typeof activePlayerCleanup === "function") {
      activePlayerCleanup();
      activePlayerCleanup = null;
    }
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch {}
  }

  // ==================== ANIMATED MICRO-VIDEO SCENE GRAPHICS ====================
  function renderVideoStageSvg(visualKey) {
    const L = {
      hu: {
        th: "ELMÉLET", hy: "HIPOTÉZIS", ob: "ADAT / MEGFIGYELÉS", eg: "MINTÁZAT",
        ded: "DEDUKCIÓ", ind: "INDUKCIÓ",
        ice: "Fagylalteladás (X)", drw: "Vízbefulladás (Y)", heat: "Z: NYÁRI HŐSÉG",
        sameT: "Azonos hőmérséklet (30°C) → r ≈ 0",
        c1: "1. Korreláció", c2: "2. Idősorrend", c3: "3. Nem látszólagos",
        dist: "Megyei átlag (Csoport)", pers: "Egyéni szint", noJump: "✗ NE UGORJ CSOPORTBÓL EGYÉNRE!",
        scale: "Elállított mérleg: 75,0 kg", trueW: "Valódi: 70,0 kg", relOnly: "Megbízható, de NEM érvényes", bothOk: "Megbízható ÉS érvényes ✓",
        ld: "1936 Literary Digest (2,4M)", ldSub: "Torz keret → TÉVEDÉS ✗", gal: "Gallup (véletlen minta)", galSub: "Reprezentatív → TELITALÁLAT ✓",
        rand: "R: Véletlen besorolás", expG: "Kísérleti (+X)", ctrlG: "Kontroll (nincs X)", net: "Valódi hatás = ΔE − ΔC"
      },
      en: {
        th: "THEORY", hy: "HYPOTHESIS", ob: "OBSERVATION / DATA", eg: "PATTERN",
        ded: "DEDUCTION", ind: "INDUCTION",
        ice: "Ice Cream Sales (X)", drw: "Drownings (Y)", heat: "Z: SUMMER HEAT",
        sameT: "Hold Temp Constant (30°C) → r ≈ 0",
        c1: "1. Correlation", c2: "2. Time Order", c3: "3. Nonspurious",
        dist: "County Average (Group)", pers: "Individual Person", noJump: "✗ NEVER JUMP GROUP → INDIVIDUAL!",
        scale: "Miscalibrated Scale: 75.0 kg", trueW: "True Weight: 70.0 kg", relOnly: "Reliable, NOT Valid", bothOk: "Reliable AND Valid ✓",
        ld: "1936 Literary Digest (2.4M)", ldSub: "Biased Frame → WRONG ✗", gal: "Gallup (Probability Sample)", galSub: "Representative → CORRECT ✓",
        rand: "R: Random Assignment", expG: "Experimental (+X)", ctrlG: "Control (No X)", net: "True Effect = ΔE − ΔC"
      },
      zh: {
        th: "理论 Theory", hy: "假设 Hypothesis", ob: "经验观察 / 数据", eg: "经验概括 / 模式",
        ded: "演绎法", ind: "归纳法",
        ice: "冰淇淋销量 (X)", drw: "溺水人数 (Y)", heat: "Z：夏季高温",
        sameT: "固定气温（32°C）→ 相关性消失！",
        c1: "1. 经验相关", c2: "2. 时间顺序", c3: "3. 非虚假相关",
        dist: "地区汇总平均数（群体）", pers: "微观个体", noJump: "✗ 切勿从群体直接推断个体！",
        scale: "偏准体重秤：每次 75.0 kg", trueW: "真实体重：70.0 kg", relOnly: "高信度、低效度", bothOk: "高信度且高效度 ✓",
        ld: "1936《文学文摘》(240万)", ldSub: "抽样框偏误 → 预测惨败 ✗", gal: "盖洛普（概率抽样）", galSub: "无偏代表性 → 精准命中 ✓",
        rand: "R：随机分配分组", expG: "实验组（接受 X）", ctrlG: "对照组（无 X）", net: "净因果效应 = Δ实验组 − Δ对照组"
      }
    }[LANG];

    const animClass = "mv-fade-in";
    if (visualKey.startsWith("wheel-")) {
      const step = Number(visualKey.split("-")[1]);
      const hiTop = step === 2 || step === 4 ? "#6366f1" : "var(--border)";
      const hiRight = step === 2 || step === 4 ? "#6366f1" : "var(--border)";
      const hiBot = step >= 2 ? "#f59e0b" : "var(--border)";
      const hiLeft = step === 3 || step === 4 ? "#10b981" : "var(--border)";
      return `<svg viewBox="0 0 600 220" class="mv-svg ${animClass}">
        <circle cx="300" cy="110" r="78" fill="none" stroke="var(--border)" stroke-width="2" stroke-dasharray="6,6"/>
        ${step === 2 || step === 4 ? `<path d="M 300 32 A 78 78 0 0 1 300 188" fill="none" stroke="#6366f1" stroke-width="5" class="mv-draw"/>` : ""}
        ${step === 3 || step === 4 ? `<path d="M 300 188 A 78 78 0 0 1 300 32" fill="none" stroke="#10b981" stroke-width="5" class="mv-draw"/>` : ""}
        <rect x="215" y="10" width="170" height="38" rx="10" fill="var(--bg-card)" stroke="${hiTop}" stroke-width="2.5"/><text x="300" y="34" text-anchor="middle" fill="var(--text-strong)" font-size="12.5" font-weight="800">${L.th}</text>
        <rect x="415" y="90" width="165" height="38" rx="10" fill="var(--bg-card)" stroke="${hiRight}" stroke-width="2.5"/><text x="497" y="114" text-anchor="middle" fill="var(--text-strong)" font-size="12" font-weight="800">${L.hy}</text>
        <rect x="205" y="172" width="190" height="38" rx="10" fill="var(--bg-card)" stroke="${hiBot}" stroke-width="2.5"/><text x="300" y="196" text-anchor="middle" fill="var(--text-strong)" font-size="12" font-weight="800">${L.ob}</text>
        <rect x="20" y="90" width="165" height="38" rx="10" fill="var(--bg-card)" stroke="${hiLeft}" stroke-width="2.5"/><text x="102" y="114" text-anchor="middle" fill="var(--text-strong)" font-size="12" font-weight="800">${L.eg}</text>
        <text x="300" y="104" text-anchor="middle" fill="#6366f1" font-size="11.5" font-weight="800">${step === 2 ? L.ded + " ↓" : step === 3 ? "↑ " + L.ind : L.ded + " ↔ " + L.ind}</text>
      </svg>`;
    }

    if (visualKey.startsWith("cause-")) {
      const step = Number(visualKey.split("-")[1]);
      return `<svg viewBox="0 0 600 220" class="mv-svg ${animClass}">
        ${step >= 3 ? `
          <rect x="200" y="14" width="200" height="44" rx="12" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="2.5" class="mv-pop"/>
          <text x="300" y="41" text-anchor="middle" fill="var(--text-strong)" font-size="13" font-weight="800">☀ ${L.heat}</text>
          <line x1="250" y1="58" x2="145" y2="128" stroke="#10b981" stroke-width="3" class="mv-draw"/>
          <line x1="350" y1="58" x2="455" y2="128" stroke="#10b981" stroke-width="3" class="mv-draw"/>
        ` : ""}
        ${step === 2 ? `
          <rect x="35" y="22" width="165" height="44" rx="10" fill="rgba(99,102,241,0.18)" stroke="#6366f1"/><text x="117" y="49" text-anchor="middle" fill="var(--text-strong)" font-size="12" font-weight="800">${L.c1}</text>
          <rect x="218" y="22" width="165" height="44" rx="10" fill="rgba(16,185,129,0.18)" stroke="#10b981"/><text x="300" y="49" text-anchor="middle" fill="var(--text-strong)" font-size="12" font-weight="800">${L.c2}</text>
          <rect x="401" y="22" width="165" height="44" rx="10" fill="rgba(245,158,11,0.2)" stroke="#f59e0b"/><text x="483" y="49" text-anchor="middle" fill="var(--text-strong)" font-size="12" font-weight="800">${L.c3}</text>
        ` : ""}
        <rect x="40" y="132" width="190" height="48" rx="12" fill="var(--bg-card)" stroke="#6366f1" stroke-width="2"/><text x="135" y="161" text-anchor="middle" fill="var(--text-strong)" font-size="12.5" font-weight="800">🍦 ${L.ice}</text>
        <rect x="370" y="132" width="190" height="48" rx="12" fill="var(--bg-card)" stroke="#6366f1" stroke-width="2"/><text x="465" y="161" text-anchor="middle" fill="var(--text-strong)" font-size="12.5" font-weight="800">🏊 ${L.drw}</text>
        ${step < 4 ? `<line x1="232" y1="156" x2="368" y2="156" stroke="#f43f5e" stroke-width="3" stroke-dasharray="7,5"/>` : `<text x="300" y="160" text-anchor="middle" fill="#10b981" font-size="12" font-weight="800">✗ 0</text>`}
        ${step === 4 ? `<rect x="135" y="188" width="330" height="24" rx="8" fill="rgba(16,185,129,0.18)"/><text x="300" y="204" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="800">${L.sameT}</text>` : ""}
      </svg>`;
    }

    if (visualKey.startsWith("eco-")) {
      const step = Number(visualKey.split("-")[1]);
      return `<svg viewBox="0 0 600 220" class="mv-svg ${animClass}">
        <rect x="70" y="18" width="460" height="58" rx="12" fill="rgba(99,102,241,0.18)" stroke="#6366f1" stroke-width="2.2"/>
        <text x="300" y="52" text-anchor="middle" fill="var(--text-strong)" font-size="14" font-weight="800">🏙 ${L.dist}</text>
        <line x1="300" y1="78" x2="300" y2="138" stroke="${step >= 3 ? "#f43f5e" : "#f59e0b"}" stroke-width="4" stroke-dasharray="6,5"/>
        <rect x="125" y="92" width="350" height="32" rx="9" fill="var(--bg-card)" stroke="${step === 4 ? "#10b981" : "#f43f5e"}" stroke-width="2"/>
        <text x="300" y="112" text-anchor="middle" fill="${step === 4 ? "#10b981" : "#f43f5e"}" font-size="12" font-weight="800">${step === 4 ? "✓ Unit of Analysis = Individual → Collect Individual Data!" : L.noJump}</text>
        <rect x="70" y="144" width="460" height="58" rx="12" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="2.2"/>
        <text x="300" y="178" text-anchor="middle" fill="var(--text-strong)" font-size="14" font-weight="800">👤 ${L.pers}</text>
      </svg>`;
    }

    if (visualKey.startsWith("rel-")) {
      const step = Number(visualKey.split("-")[1]);
      const dots = step <= 2 ? [[26,-22],[32,-16],[22,-13],[30,-27],[19,-20]]
        : step === 3 ? [[-32,-18],[28,20],[-18,30],[34,-15],[-24,14]]
        : [[-3,-2],[4,3],[-2,4],[3,-4],[0,0]];
      const col = step <= 2 ? "#f59e0b" : step === 3 ? "#f43f5e" : "#10b981";
      const lbl = step === 1 ? L.scale + " (" + L.trueW + ")" : step === 2 ? L.relOnly : step === 3 ? "☕ ≠ Stress (Low Validity)" : L.bothOk;
      return `<svg viewBox="0 0 600 220" class="mv-svg ${animClass}">
        <circle cx="300" cy="95" r="74" fill="var(--bg)" stroke="var(--border)" stroke-width="2"/>
        <circle cx="300" cy="95" r="50" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.5"/>
        <circle cx="300" cy="95" r="26" fill="rgba(99,102,241,0.18)" stroke="#6366f1" stroke-width="1.5"/>
        <circle cx="300" cy="95" r="6" fill="#10b981"/>
        ${dots.map(([dx, dy]) => `<circle cx="${300 + dx}" cy="${95 + dy}" r="6" fill="${col}" class="mv-pop"/>`).join("")}
        <rect x="115" y="182" width="370" height="28" rx="9" fill="var(--bg-card)" stroke="${col}" stroke-width="1.8"/>
        <text x="300" y="200" text-anchor="middle" fill="var(--text-strong)" font-size="12" font-weight="800">${lbl}</text>
      </svg>`;
    }

    if (visualKey.startsWith("samp-")) {
      const step = Number(visualKey.split("-")[1]);
      if (step <= 2) {
        return `<svg viewBox="0 0 600 220" class="mv-svg ${animClass}">
          <rect x="35" y="42" width="245" height="125" rx="14" fill="rgba(244,63,94,0.14)" stroke="#f43f5e" stroke-width="2"/>
          <text x="157" y="82" text-anchor="middle" fill="var(--text-strong)" font-size="13" font-weight="800">${L.ld}</text>
          <text x="157" y="114" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">${L.ldSub}</text>
          <rect x="320" y="42" width="245" height="125" rx="14" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2.2"/>
          <text x="442" y="82" text-anchor="middle" fill="var(--text-strong)" font-size="13" font-weight="800">${L.gal}</text>
          <text x="442" y="114" text-anchor="middle" fill="#10b981" font-size="12" font-weight="800">${L.galSub}</text>
        </svg>`;
      }
      return `<svg viewBox="0 0 600 220" class="mv-svg ${animClass}">
        <text x="60" y="54" fill="var(--text-strong)" font-size="12.5" font-weight="700">n = 100</text>
        <rect x="145" y="38" width="380" height="24" rx="7" fill="rgba(244,63,94,0.28)" stroke="#f43f5e"/><text x="335" y="55" text-anchor="middle" fill="var(--text-strong)" font-size="12" font-weight="800">± 9.8%</text>
        <text x="60" y="106" fill="var(--text-strong)" font-size="12.5" font-weight="700">n = 400</text>
        <rect x="240" y="90" width="190" height="24" rx="7" fill="rgba(99,102,241,0.32)" stroke="#6366f1"/><text x="335" y="107" text-anchor="middle" fill="var(--text-strong)" font-size="12" font-weight="800">± 4.9%</text>
        <text x="60" y="158" fill="var(--text-strong)" font-size="12.5" font-weight="700">n = 1,000</text>
        <rect x="275" y="142" width="120" height="24" rx="7" fill="rgba(16,185,129,0.32)" stroke="#10b981"/><text x="335" y="159" text-anchor="middle" fill="var(--text-strong)" font-size="12" font-weight="800">± 3.1% ✓</text>
        <line x1="335" y1="22" x2="335" y2="195" stroke="#10b981" stroke-width="2" stroke-dasharray="5,4"/>
      </svg>`;
    }

    // exp-1..4
    const step = Number(visualKey.split("-")[1]);
    return `<svg viewBox="0 0 600 220" class="mv-svg ${animClass}">
      <rect x="24" y="76" width="115" height="60" rx="12" fill="rgba(99,102,241,0.2)" stroke="#6366f1" stroke-width="2.2"/>
      <text x="81" y="110" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800">${L.rand}</text>
      <rect x="175" y="34" width="380" height="52" rx="12" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="${step >= 3 ? 2.5 : 1.5}"/>
      <text x="365" y="65" text-anchor="middle" fill="var(--text-strong)" font-size="13" font-weight="800">${L.expG}:  O1 (68) → [ X ] → O2 (84)  [ΔE = +16]</text>
      <rect x="175" y="112" width="380" height="52" rx="12" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="${step >= 3 ? 2.2 : 1.2}"/>
      <text x="365" y="143" text-anchor="middle" fill="var(--text-muted)" font-size="13" font-weight="700">${L.ctrlG}:  O1 (68) → [ — ] → O2 (72)  [ΔC = +4]</text>
      ${step === 4 ? `<rect x="165" y="178" width="320" height="28" rx="9" fill="rgba(99,102,241,0.22)" stroke="#6366f1"/><text x="325" y="197" text-anchor="middle" fill="var(--text-strong)" font-size="12" font-weight="800">${L.net} = +12 pts ✓</text>` : ""}
    </svg>`;
  }

  // ==================== INTERACTIVE MICRO-VIDEO PLAYER ====================
  function buildVideoCardHtml(v, compact) {
    return `
      <div class="mv-player" data-video-id="${v.id}">
        <div class="mv-header">
          <div>
            <span class="mv-badge">▶ ${v.duration} • Ch. ${v.ch}</span>
            <h3 class="mv-title">${esc(v.title[LANG])}</h3>
          </div>
          ${compact ? "" : `<button class="ghost-btn mv-jump-ch" data-vch="${v.ch}">${T.jumpToLesson} (${v.ch})</button>`}
        </div>
        <div class="mv-stage" data-mv-stage></div>
        <div class="mv-subtitle" data-mv-sub></div>
        <div class="mv-progress-bar" data-mv-bar role="slider" aria-label="Progress">
          <div class="mv-progress-fill" data-mv-fill style="width:0%"></div>
        </div>
        <div class="mv-controls">
          <div class="mv-ctrl-group">
            <button type="button" class="btn mv-play-btn" data-mv-play>${T.play}</button>
            <button type="button" class="ghost-btn" data-mv-prev>${T.prevScene}</button>
            <button type="button" class="ghost-btn" data-mv-next>${T.nextScene}</button>
          </div>
          <div class="mv-ctrl-group">
            <span class="mv-scene-ind" data-mv-ind>1 / ${v.scenes.length}</span>
            <button type="button" class="ghost-btn" data-mv-speed>1.0×</button>
            <button type="button" class="ghost-btn" data-mv-voice>${T.voiceOff}</button>
          </div>
        </div>
      </div>
    `;
  }

  function bindVideoPlayer(container, videoObj) {
    let sceneIdx = 0;
    let playing = false;
    let speed = 1.0;
    let voiceOn = false;
    let elapsedInScene = 0;
    let tickHandle = null;

    const stageEl = container.querySelector("[data-mv-stage]");
    const subEl = container.querySelector("[data-mv-sub]");
    const fillEl = container.querySelector("[data-mv-fill]");
    const indEl = container.querySelector("[data-mv-ind]");
    const playBtn = container.querySelector("[data-mv-play]");
    const prevBtn = container.querySelector("[data-mv-prev]");
    const nextBtn = container.querySelector("[data-mv-next]");
    const speedBtn = container.querySelector("[data-mv-speed]");
    const voiceBtn = container.querySelector("[data-mv-voice]");
    const barEl = container.querySelector("[data-mv-bar]");
    const jumpBtn = container.querySelector("[data-vch]");

    const totalDur = videoObj.scenes.reduce((a, s) => a + s.dur, 0);

    function speakCaption(text) {
      if (!voiceOn || !("speechSynthesis" in window)) return;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text.replace(/^\d+\/\d+\s*•\s*/, ""));
        u.lang = SPEECH_LANG;
        u.rate = speed;
        window.speechSynthesis.speak(u);
      } catch {}
    }

    function updateProgressBar() {
      let prior = 0;
      for (let i = 0; i < sceneIdx; i++) prior += videoObj.scenes[i].dur;
      const pct = Math.min(100, ((prior + elapsedInScene) / totalDur) * 100);
      fillEl.style.width = `${pct.toFixed(1)}%`;
    }

    function renderScene(shouldSpeak) {
      const sc = videoObj.scenes[sceneIdx];
      stageEl.innerHTML = renderVideoStageSvg(sc.visual);
      subEl.textContent = sc.caption[LANG];
      indEl.textContent = `${sceneIdx + 1} / ${videoObj.scenes.length}`;
      updateProgressBar();
      if (shouldSpeak) speakCaption(sc.caption[LANG]);
    }

    function stopPlayback() {
      playing = false;
      if (tickHandle) { clearInterval(tickHandle); tickHandle = null; }
      playBtn.textContent = T.play;
      try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch {}
    }

    function startPlayback() {
      stopAnyVideo();
      activePlayerCleanup = stopPlayback;
      playing = true;
      playBtn.textContent = T.pause;
      speakCaption(videoObj.scenes[sceneIdx].caption[LANG]);
      tickHandle = setInterval(() => {
        elapsedInScene += 0.25 * speed;
        const curDur = videoObj.scenes[sceneIdx].dur;
        if (elapsedInScene >= curDur) {
          elapsedInScene = 0;
          if (sceneIdx < videoObj.scenes.length - 1) {
            sceneIdx++;
            renderScene(true);
          } else {
            stopPlayback();
            sceneIdx = 0;
            elapsedInScene = 0;
            fillEl.style.width = "100%";
          }
        } else {
          updateProgressBar();
        }
      }, 250);
    }

    playBtn.onclick = () => {
      if (playing) stopPlayback();
      else startPlayback();
    };
    prevBtn.onclick = () => {
      sceneIdx = Math.max(0, sceneIdx - 1);
      elapsedInScene = 0;
      renderScene(playing);
    };
    nextBtn.onclick = () => {
      sceneIdx = Math.min(videoObj.scenes.length - 1, sceneIdx + 1);
      elapsedInScene = 0;
      renderScene(playing);
    };
    speedBtn.onclick = () => {
      speed = speed === 1.0 ? 1.25 : speed === 1.25 ? 0.8 : 1.0;
      speedBtn.textContent = `${speed}×`;
    };
    voiceBtn.onclick = () => {
      voiceOn = !voiceOn;
      voiceBtn.textContent = voiceOn ? T.voiceOn : T.voiceOff;
      voiceBtn.classList.toggle("active-toggle", voiceOn);
      if (voiceOn && playing) speakCaption(videoObj.scenes[sceneIdx].caption[LANG]);
      else if (!voiceOn) try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch {}
    };
    barEl.onclick = (e) => {
      const rect = barEl.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      let target = ratio * totalDur;
      let acc = 0;
      for (let i = 0; i < videoObj.scenes.length; i++) {
        if (target <= acc + videoObj.scenes[i].dur || i === videoObj.scenes.length - 1) {
          sceneIdx = i;
          elapsedInScene = Math.max(0, target - acc);
          break;
        }
        acc += videoObj.scenes[i].dur;
      }
      renderScene(playing);
    };
    if (jumpBtn) {
      jumpBtn.onclick = () => {
        stopPlayback();
        window.SRA_BRIDGE && window.SRA_BRIDGE.navigate({ type: "chapter", id: Number(jumpBtn.dataset.vch) });
      };
    }

    renderScene(false);
  }

  // ==================== JUMP TO EXACT LESSON SECTION ====================
  function jumpToChapterSection(chNum, secId, fromQuizPart) {
    pendingSectionId = secId ? `sec-${secId}` : null;
    returnQuizPart = fromQuizPart !== undefined ? fromQuizPart : null;
    window.SRA_BRIDGE && window.SRA_BRIDGE.navigate({ type: "chapter", id: Number(chNum) });
  }

  function scrollToPendingSection() {
    if (!pendingSectionId) return;
    const id = pendingSectionId;
    pendingSectionId = null;
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      target.classList.add("sec-highlight");
      setTimeout(() => target.classList.remove("sec-highlight"), 2800);
    });
  }

  // ==================== QUICK GLOSSARY MODAL ====================
  function openGlossaryModal() {
    let modal = document.getElementById("sraGlossaryModal");
    if (modal) modal.remove();
    modal = document.createElement("div");
    modal.id = "sraGlossaryModal";
    modal.className = "sra-modal-backdrop";
    modal.innerHTML = `
      <div class="sra-modal" role="dialog" aria-modal="true">
        <div class="sra-modal-head">
          <h3>≡ ${T.tabGlossary}</h3>
          <button type="button" class="icon-btn" id="closeGlossModal" aria-label="${T.close}">✕</button>
        </div>
        ${T.langNote ? `<div class="lang-polish-note">✓ ${esc(T.langNote)}</div>` : ""}
        <input type="search" id="glossModalSearch" class="gloss-search-input" placeholder="${esc(T.glossaryPlaceholder)}" />
        <div id="glossModalList" class="gloss-list"></div>
      </div>
    `;
    document.body.appendChild(modal);
    const listEl = modal.querySelector("#glossModalList");
    const searchEl = modal.querySelector("#glossModalSearch");

    const renderList = (q) => {
      const term = (q || "").trim().toLowerCase();
      const filtered = DATA.glossary.filter(g =>
        !term ||
        g.en.toLowerCase().includes(term) ||
        g.zh.toLowerCase().includes(term) ||
        g.hu.toLowerCase().includes(term) ||
        g.def[LANG].toLowerCase().includes(term)
      );
      listEl.innerHTML = filtered.map(g => `
        <div class="gloss-card">
          <div class="gloss-terms">
            <strong>${esc(LANG === "zh" ? g.zh : LANG === "en" ? g.en : g.hu)}</strong>
            <span class="gloss-alt">${esc(LANG === "zh" ? `${g.en} · ${g.hu}` : LANG === "en" ? `${g.zh} · ${g.hu}` : `${g.en} · ${g.zh}`)}</span>
          </div>
          <p class="gloss-def">${esc(g.def[LANG])}</p>
          <button type="button" class="ghost-btn gloss-jump" data-gch="${g.ch}" data-gsec="${g.sec}">${T.jumpToSection} (Ch. ${g.ch})</button>
        </div>
      `).join("");
      listEl.querySelectorAll(".gloss-jump").forEach(btn => {
        btn.onclick = () => {
          modal.remove();
          jumpToChapterSection(Number(btn.dataset.gch), btn.dataset.gsec, null);
        };
      });
    };

    renderList("");
    searchEl.oninput = () => renderList(searchEl.value);
    modal.querySelector("#closeGlossModal").onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  }

  // ==================== NEW VIEW: MEDIA (VIDEOS + DIAGRAMS + GLOSSARY) ====================
  function renderMediaView(main) {
    let activeTab = "videos";
    const renderInner = () => {
      stopAnyVideo();
      main.innerHTML = `
        <div class="hero">
          <div class="hero-badge">${esc(T.mediaBadge)}</div>
          <h1>${esc(T.mediaTitle)}</h1>
          <p>${esc(T.mediaSub)}</p>
          ${T.langNote ? `<div class="lang-polish-note">✓ ${esc(T.langNote)}</div>` : ""}
          <div class="pill-tabs" style="margin-bottom:0;margin-top:12px;">
            <button class="pill-tab ${activeTab === "videos" ? "active" : ""}" data-mt="videos">${T.tabVideos}</button>
            <button class="pill-tab ${activeTab === "diagrams" ? "active" : ""}" data-mt="diagrams">${T.tabDiagrams}</button>
            <button class="pill-tab ${activeTab === "glossary" ? "active" : ""}" data-mt="glossary">${T.tabGlossary}</button>
          </div>
        </div>
        <div id="mediaBody"></div>
      `;

      main.querySelectorAll("[data-mt]").forEach(btn => {
        btn.onclick = () => { activeTab = btn.dataset.mt; renderInner(); };
      });

      const body = main.querySelector("#mediaBody");
      if (activeTab === "videos") {
        body.innerHTML = `<div class="mv-grid">${DATA.videos.map(v => buildVideoCardHtml(v, false)).join("")}</div>`;
        DATA.videos.forEach(v => {
          const card = body.querySelector(`[data-video-id="${v.id}"]`);
          if (card) bindVideoPlayer(card, v);
        });
      } else if (activeTab === "diagrams") {
        body.innerHTML = `<div class="diagram-stack">${DATA.diagrams.map(d => `
          <section class="card diagram-card">
            <div class="diagram-head">
              <div>
                <span class="mv-badge">Ch. ${d.ch}</span>
                <h3>${esc(d.title[LANG])}</h3>
              </div>
              <button type="button" class="ghost-btn" data-dch="${d.ch}">${T.jumpToLesson} (${d.ch})</button>
            </div>
            <div class="svg-stage">${d.renderSvg(LANG)}</div>
            <p class="diagram-caption">${esc(d.caption[LANG])}</p>
          </section>
        `).join("")}</div>`;
        body.querySelectorAll("[data-dch]").forEach(btn => {
          btn.onclick = () => window.SRA_BRIDGE && window.SRA_BRIDGE.navigate({ type: "chapter", id: Number(btn.dataset.dch) });
        });
      } else {
        body.innerHTML = `
          <div class="card">
            <input type="search" id="glossPageSearch" class="gloss-search-input" placeholder="${esc(T.glossaryPlaceholder)}" />
            <div id="glossPageList" class="gloss-grid"></div>
          </div>
        `;
        const gList = body.querySelector("#glossPageList");
        const gInput = body.querySelector("#glossPageSearch");
        const paint = (q) => {
          const term = (q || "").trim().toLowerCase();
          const items = DATA.glossary.filter(g =>
            !term || g.en.toLowerCase().includes(term) || g.zh.toLowerCase().includes(term) || g.hu.toLowerCase().includes(term) || g.def[LANG].toLowerCase().includes(term)
          );
          gList.innerHTML = items.map(g => `
            <div class="gloss-card">
              <div class="gloss-terms">
                <strong>${esc(LANG === "zh" ? g.zh : LANG === "en" ? g.en : g.hu)}</strong>
                <span class="gloss-alt">${esc(LANG === "zh" ? `${g.en} · ${g.hu}` : LANG === "en" ? `${g.zh} · ${g.hu}` : `${g.en} · ${g.zh}`)}</span>
              </div>
              <p class="gloss-def">${esc(g.def[LANG])}</p>
              <button type="button" class="ghost-btn gloss-jump" data-gch="${g.ch}" data-gsec="${g.sec}">${T.jumpToSection} (Ch. ${g.ch})</button>
            </div>
          `).join("");
          gList.querySelectorAll(".gloss-jump").forEach(btn => {
            btn.onclick = () => jumpToChapterSection(Number(btn.dataset.gch), btn.dataset.gsec, null);
          });
        };
        paint("");
        gInput.oninput = () => paint(gInput.value);
      }
    };
    renderInner();
  }

  // ==================== ENHANCE EXISTING VIEWS ====================
  function enhanceHomeView(main) {
    const btnRow = main.querySelector(".hero > div:last-child");
    if (btnRow && !btnRow.querySelector("#goMediaBtn")) {
      const btn = document.createElement("button");
      btn.id = "goMediaBtn";
      btn.className = "btn emerald";
      btn.textContent = T.homeMediaBtn;
      btn.onclick = () => window.SRA_BRIDGE && window.SRA_BRIDGE.navigate({ type: "media" });
      btnRow.appendChild(btn);
    }
    if (T.langNote && !main.querySelector(".lang-polish-note")) {
      const hero = main.querySelector(".hero");
      if (hero) {
        const note = document.createElement("div");
        note.className = "lang-polish-note";
        note.textContent = `✓ ${T.langNote}`;
        hero.appendChild(note);
      }
    }
  }

  function enhanceChapterView(main, chNum) {
    // 1. Add Quick Glossary button in chapter top bar
    const topBar = main.firstElementChild;
    if (topBar && !topBar.querySelector("#openGlossBtn")) {
      const gBtn = document.createElement("button");
      gBtn.id = "openGlossBtn";
      gBtn.className = "ghost-btn";
      gBtn.textContent = T.chGlossaryBtn;
      gBtn.onclick = openGlossaryModal;
      topBar.appendChild(gBtn);
    }

    // 2. If user jumped here from a Quiz, show a crisp Return-to-Quiz banner
    if (returnQuizPart !== null) {
      const retPart = returnQuizPart;
      const bar = document.createElement("div");
      bar.className = "quiz-return-bar";
      bar.innerHTML = `
        <span>${T.jumpToSection}</span>
        <button type="button" class="btn emerald" id="returnQuizBtn">${T.backToQuiz}</button>
      `;
      main.insertBefore(bar, main.firstChild);
      bar.querySelector("#returnQuizBtn").onclick = () => {
        returnQuizPart = null;
        window.SRA_BRIDGE && window.SRA_BRIDGE.navigate({ type: "quiz", id: retPart });
      };
    }

    const article = main.querySelector("article.md-body");
    if (!article) return;

    // 3. Inject Chapter Animated Micro-Video (if this chapter has one)
    const chVideos = DATA.videos.filter(v => v.ch === chNum);
    if (chVideos.length) {
      const vWrap = document.createElement("section");
      vWrap.className = "ch-enhance-block";
      vWrap.innerHTML = `<div class="ch-enhance-label">${esc(T.chVideoHeading)}</div>${chVideos.map(v => buildVideoCardHtml(v, true)).join("")}`;
      article.parentNode.insertBefore(vWrap, article);
      chVideos.forEach(v => {
        const card = vWrap.querySelector(`[data-video-id="${v.id}"]`);
        if (card) bindVideoPlayer(card, v);
      });
    }

    // 4. Inject Chapter Visual Concept Diagrams (if this chapter has any)
    const chDiagrams = DATA.diagrams.filter(d => d.ch === chNum);
    if (chDiagrams.length) {
      const dWrap = document.createElement("section");
      dWrap.className = "ch-enhance-block";
      dWrap.innerHTML = `<div class="ch-enhance-label">${esc(T.chDiagramHeading)}</div>` + chDiagrams.map(d => `
        <div class="card diagram-card">
          <h3>${esc(d.title[LANG])}</h3>
          <div class="svg-stage">${d.renderSvg(LANG)}</div>
          <p class="diagram-caption">${esc(d.caption[LANG])}</p>
        </div>
      `).join("");
      article.parentNode.insertBefore(dWrap, article);
    }

    // 5. Inject Practical Real-World Examples (ALL 15 Chapters!)
    const exList = DATA.examples[chNum];
    if (exList && exList.length) {
      const exWrap = document.createElement("section");
      exWrap.className = "ch-examples-box card";
      exWrap.innerHTML = `
        <div class="ch-enhance-label" style="margin-bottom:10px;">${esc(T.chExamplesHeading)} (${exList.length})</div>
        <div class="examples-grid">
          ${exList.map((ex, i) => `
            <div class="example-card">
              <h4>${i + 1}. ${esc(ex.title[LANG])}</h4>
              <p class="example-scenario"><strong>${esc(T.exampleScenario)}:</strong> ${esc(ex.scenario[LANG])}</p>
              <p class="example-takeaway"><strong>✓ ${esc(T.exampleLesson)}:</strong> ${esc(ex.takeaway[LANG])}</p>
            </div>
          `).join("")}
        </div>
      `;
      const footer = main.querySelector(".ch-footer");
      if (footer) main.insertBefore(exWrap, footer);
      else main.appendChild(exWrap);
    }

    // 6. Scroll & highlight target subsection if jumped from a quiz
    scrollToPendingSection();
  }

  function enhanceQuizView(main, filterPart) {
    // Re-run whenever quiz re-renders after answering a question via MutationObserver on main
    const upgradeQuizButtons = () => {
      // Upgrade every quiz explanation jump button to exact subsection!
      main.querySelectorAll(".quiz-card").forEach(card => {
        const firstOpt = card.querySelector("[data-qid]");
        const jumpBtn = card.querySelector("[data-jump-ch]");
        if (!firstOpt || !jumpBtn || jumpBtn.dataset.secUpgraded) return;
        const qid = firstOpt.dataset.qid;
        const map = DATA.quizSectionMap[qid];
        if (!map) return;
        jumpBtn.dataset.secUpgraded = "1";
        jumpBtn.textContent = `${T.jumpToSection}: ${map.label[LANG]}`;
        jumpBtn.classList.add("quiz-jump-pill");
        jumpBtn.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          const activeTabBtn = main.querySelector(".pill-tab.active[data-qp]");
          const curPart = activeTabBtn ? Number(activeTabBtn.dataset.qp) : (filterPart || 0);
          jumpToChapterSection(map.ch, map.sec, curPart);
        };
      });

      // Add jump-to-lesson buttons to Case Study model solutions
      main.querySelectorAll("[id^='caseSol']").forEach((solBox) => {
        if (solBox.querySelector(".case-jump-btn")) return;
        const activeTabBtn = main.querySelector(".pill-tab.active[data-qp]");
        const curPart = activeTabBtn ? Number(activeTabBtn.dataset.qp) : (filterPart || 0);
        const idx = Number(solBox.id.replace("caseSol", ""));
        const caseKey = curPart > 0 ? curPart - 1 : idx;
        const map = DATA.caseSectionMap[caseKey];
        if (!map) return;
        const wrap = document.createElement("div");
        wrap.style.marginTop = "10px";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ghost-btn quiz-jump-pill case-jump-btn";
        btn.textContent = `${T.jumpToSection}: ${map.label[LANG]}`;
        btn.onclick = () => jumpToChapterSection(map.ch, map.sec, curPart);
        wrap.appendChild(btn);
        solBox.appendChild(wrap);
      });
    };

    upgradeQuizButtons();
    if (main._quizObs) main._quizObs.disconnect();
    const obs = new MutationObserver(() => upgradeQuizButtons());
    obs.observe(main, { childList: true, subtree: true });
    main._quizObs = obs;
  }

  // ==================== SMARTPHONE / MOBILE UX ENHANCEMENTS ====================
  function initMobileUX() {
    // 1. Sidebar backdrop overlay for touch close
    const sidebar = document.getElementById("sidebar");
    const toggleBtn = document.getElementById("sidebarToggle");
    let backdrop = document.getElementById("sidebarBackdrop");
    if (!backdrop && sidebar) {
      backdrop = document.createElement("div");
      backdrop.id = "sidebarBackdrop";
      backdrop.className = "sidebar-backdrop";
      document.body.appendChild(backdrop);

      const syncBackdrop = () => {
        const isOpen = sidebar.classList.contains("open");
        backdrop.classList.toggle("visible", isOpen);
        document.body.classList.toggle("drawer-open", isOpen);
      };
      backdrop.onclick = () => {
        sidebar.classList.remove("open");
        syncBackdrop();
      };
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => setTimeout(syncBackdrop, 0));
      }
      const sObs = new MutationObserver(syncBackdrop);
      sObs.observe(sidebar, { attributes: true, attributeFilter: ["class"] });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && sidebar.classList.contains("open")) {
          sidebar.classList.remove("open");
          syncBackdrop();
        }
      });
    }

    // 2. Mobile Search Toggle Bar (so smartphone users get full search!)
    const mobileSearchBtn = document.getElementById("mobileSearchBtn");
    const topbarCenter = document.querySelector(".topbar-center");
    const globalSearch = document.getElementById("globalSearch");
    if (mobileSearchBtn && topbarCenter) {
      mobileSearchBtn.onclick = () => {
        const opened = topbarCenter.classList.toggle("mobile-search-open");
        if (opened && globalSearch) setTimeout(() => globalSearch.focus(), 50);
      };
    }

    // 3. Floating "Back to Top" button for long chapters on smartphones
    if (!document.getElementById("sraTopBtn")) {
      const topBtn = document.createElement("button");
      topBtn.id = "sraTopBtn";
      topBtn.type = "button";
      topBtn.className = "floating-top-btn";
      topBtn.textContent = T.topBtn;
      topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
      document.body.appendChild(topBtn);
      window.addEventListener("scroll", () => {
        topBtn.classList.toggle("visible", window.scrollY > 420);
      }, { passive: true });
    }
  }

  // ==================== PUBLIC HOOK FOR APP*.JS ====================
  window.SRA_ENHANCEMENTS = {
    renderMediaView,
    onViewRendered(view, main) {
      stopAnyVideo();
      if (main._quizObs && view.type !== "quiz") {
        main._quizObs.disconnect();
        main._quizObs = null;
      }
      if (view.type !== "chapter") returnQuizPart = null;

      if (view.type === "home") enhanceHomeView(main);
      else if (view.type === "chapter") enhanceChapterView(main, view.id);
      else if (view.type === "quiz") enhanceQuizView(main, view.id);
    }
  };

  document.addEventListener("DOMContentLoaded", initMobileUX);
})();
