/**
 * Topic 4.1 Interactive Selection Statement Visual Simulator & Practice Studio
 * Teaches if, if-else, else-if ladder, and switch-case (including break; fall-through trap)
 * with live SVG flowchart path highlighting, synchronized C code line highlighting,
 * and an interactive trace challenge logged to DJMTracker.
 */
(function () {
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderCodeLines(lines, activeIndices, faultIndices) {
    const activeSet = new Set(activeIndices || []);
    const faultSet = new Set(faultIndices || []);
    return lines.map((line, idx) => {
      let bg = 'transparent';
      let border = '3px solid transparent';
      let color = '#D6E2F0';
      if (faultSet.has(idx)) {
        bg = 'rgba(220, 38, 38, 0.25)';
        border = '3px solid #EF4444';
        color = '#FECACA';
      } else if (activeSet.has(idx)) {
        bg = 'rgba(34, 197, 94, 0.22)';
        border = '3px solid #22C55E';
        color = '#FFFFFF';
      }
      return `<div style="padding:2px 8px;background:${bg};border-left:${border};color:${color};font-family:Consolas,'Courier New',monospace;font-size:0.86rem;white-space:pre;line-height:1.5;">${escHtml(line)}</div>`;
    }).join('');
  }

  function initSelectionLab(host) {
    host.innerHTML = `
      <div class="sel-lab-box" style="background:#FFFFFF;border:1.5px solid #C9DCEB;border-top:4px solid #1E69AA;border-radius:10px;padding:1.15rem 1.25rem;margin:1.15rem 0;box-shadow:0 4px 14px rgba(20,48,78,0.07);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.75rem;">
          <div>
            <span style="display:inline-block;background:#14304E;color:#FFE4A3;font-size:0.75rem;font-weight:700;padding:2px 9px;border-radius:999px;text-transform:uppercase;">Interactive Visual Studio • Topic 4.1</span>
            <h4 style="margin:0.35rem 0 0;color:#14304E;font-size:1.08rem;">🔀 Selection Statements Live Path Simulator (<code>if</code>, <code>if-else</code>, <code>else-if</code>, <code>switch</code>)</h4>
          </div>
        </div>
        <div style="background:#EFF6FB;border:1px solid #C9DCEB;border-radius:6px;padding:0.6rem 0.85rem;font-size:0.86rem;color:#14304E;margin-bottom:0.9rem;">
          <strong>🎯 Activity Instructions:</strong> Pick a tab below, drag the input slider or switch modes, and watch which <strong>flowchart path</strong> and <strong>green C code lines</strong> execute. In the <code>switch</code> tab, try turning <strong><code>break;</code> OFF</strong> to see the famous fall-through bug! Finally, test yourself in <strong>🎯 Practice Quiz</strong>.
        </div>

        <div class="sel-tabs" style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.95rem;">
          <button type="button" class="sel-tab active" data-mode="if">1. Simple <code>if</code></button>
          <button type="button" class="sel-tab" data-mode="ifelse">2. <code>if-else</code></button>
          <button type="button" class="sel-tab" data-mode="elseif">3. <code>else-if</code> Ladder</button>
          <button type="button" class="sel-tab" data-mode="switch">4. <code>switch-case</code></button>
          <button type="button" class="sel-tab" data-mode="practice">🎯 Practice Challenge</button>
        </div>

        <div id="sel-stage"></div>
      </div>
    `;

    // Inject lightweight tab button styles once
    if (!document.getElementById('sel-lab-style')) {
      const st = document.createElement('style');
      st.id = 'sel-lab-style';
      st.textContent = `
        .sel-tab { background:#F8FAFC; color:#14304E; border:1.5px solid #C9DCEB; padding:0.45rem 0.8rem; border-radius:6px; font-weight:700; font-size:0.84rem; cursor:pointer; }
        .sel-tab:hover { background:#EFF6FB; }
        .sel-tab.active { background:#14304E; color:#FFE4A3; border-color:#14304E; }
        .sel-tab.active code { background:rgba(255,255,255,0.16); color:#FFE4A3; }
        .sel-grid { display:grid; grid-template-columns:1fr 1.15fr; gap:1rem; align-items:start; }
        @media (max-width: 820px) { .sel-grid { grid-template-columns:1fr; } }
        .sel-svg-card { background:#F8FBFE; border:1px solid #C9DCEB; border-radius:8px; padding:0.75rem; text-align:center; }
        .sel-code-card { background:#18222E; border-radius:8px; padding:0.65rem 0.35rem; overflow-x:auto; }
        .sel-console { background:#0F172A; color:#86EFAC; font-family:Consolas,monospace; font-size:0.86rem; padding:0.6rem 0.8rem; border-radius:6px; margin-top:0.65rem; border:1px solid #334155; }
        .sel-note { margin-top:0.65rem; padding:0.6rem 0.8rem; border-radius:6px; font-size:0.86rem; line-height:1.45; }
        .sel-note.ok { background:#E8F6EC; color:#14532D; border:1px solid #86EFAC; }
        .sel-note.warn { background:#FFF8E6; color:#7A5200; border:1px solid #E1AB37; }
        .sel-note.err { background:#FEF2F2; color:#991B1B; border:1px solid #FCA5A5; }
      `;
      document.head.appendChild(st);
    }

    const stage = host.querySelector('#sel-stage');
    const tabs = host.querySelectorAll('.sel-tab');

    // ---------------- TAB 1: SIMPLE IF ----------------
    function renderIf() {
      stage.innerHTML = `
        <div style="display:flex;align-items:center;gap:0.8rem;flex-wrap:wrap;margin-bottom:0.8rem;background:#F8FAFC;padding:0.65rem 0.85rem;border-radius:6px;border:1px solid #E2E8F0;">
          <label for="sel-if-temp" style="font-weight:700;color:#14304E;">Sensor Temperature (<code>temp_C</code>): <strong id="sel-if-val" style="color:#1E69AA;">85 °C</strong></label>
          <input type="range" id="sel-if-temp" min="20" max="100" value="85" style="flex:1;min-width:180px;">
        </div>
        <div class="sel-grid">
          <div class="sel-svg-card" id="sel-if-svg"></div>
          <div>
            <div class="sel-code-card" id="sel-if-code"></div>
            <div class="sel-console" id="sel-if-out"></div>
            <div class="sel-note" id="sel-if-note"></div>
          </div>
        </div>
      `;
      const slider = stage.querySelector('#sel-if-temp');
      function update() {
        const t = Number(slider.value);
        const isTrue = t >= 80;
        stage.querySelector('#sel-if-val').textContent = `${t} °C`;
        const lines = [
          `int temp_C = ${t};`,
          `if (temp_C >= 80) {`,
          `    printf("WARNING: High Temp!\\n");`,
          `}`,
          `printf("Monitoring continues...\\n");`
        ];
        const active = isTrue ? [0, 1, 2, 3, 4] : [0, 1, 4];
        stage.querySelector('#sel-if-code').innerHTML = renderCodeLines(lines, active);
        stage.querySelector('#sel-if-out').innerHTML = isTrue
          ? `<strong>Program Output:</strong><br>WARNING: High Temp!<br>Monitoring continues...`
          : `<strong>Program Output:</strong><br>Monitoring continues...`;
        const note = stage.querySelector('#sel-if-note');
        note.className = 'sel-note ' + (isTrue ? 'ok' : 'warn');
        note.innerHTML = isTrue
          ? `<strong>TRUE (${t} &gt;= 80):</strong> C enters the <code>if { ... }</code> block, prints the warning, and then continues to the next statement.`
          : `<strong>FALSE (${t} &lt; 80):</strong> C <strong>skips</strong> the <code>if { ... }</code> block completely and jumps straight to <code>"Monitoring continues..."</code>. Simple <code>if</code> has no alternate branch!`;

        const cTrue = isTrue ? '#15803D' : '#94A3B8';
        const cFalse = !isTrue ? '#1E69AA' : '#94A3B8';
        stage.querySelector('#sel-if-svg').innerHTML = `
          <svg viewBox="0 0 320 290" width="100%" style="max-width:320px;height:auto;">
            <!-- START Terminator -->
            <rect x="115" y="4" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="160" y="20" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">START</text>
            <line x1="160" y1="28" x2="160" y2="42" stroke="#14304E" stroke-width="2"/>
            <!-- Input Parallelogram -->
            <polygon points="108,42 222,42 212,66 98,66" fill="#EFF6FB" stroke="#1E69AA" stroke-width="1.8"/>
            <text x="160" y="58" fill="#14304E" font-size="10.5" font-weight="700" text-anchor="middle">Input temp_C = ${t}</text>
            <line x1="160" y1="66" x2="160" y2="80" stroke="#14304E" stroke-width="2"/>
            <!-- Decision Diamond -->
            <polygon points="160,80 234,112 160,144 86,112" fill="${isTrue ? '#DCFCE7' : '#FEF3C7'}" stroke="${isTrue ? '#15803D' : '#D97706'}" stroke-width="2.5"/>
            <text x="160" y="116" fill="#14304E" font-size="10.5" font-weight="700" text-anchor="middle">temp_C &gt;= 80?</text>
            <!-- TRUE branch -->
            <line x1="234" y1="112" x2="274" y2="112" stroke="${cTrue}" stroke-width="${isTrue ? 3 : 1.5}"/>
            <line x1="274" y1="112" x2="274" y2="162" stroke="${cTrue}" stroke-width="${isTrue ? 3 : 1.5}"/>
            <text x="254" y="105" fill="${cTrue}" font-size="9.5" font-weight="700">TRUE</text>
            <rect x="208" y="162" width="106" height="30" rx="5" fill="${isTrue ? '#DCFCE7' : '#F1F5F9'}" stroke="${cTrue}" stroke-width="${isTrue ? 2.5 : 1.5}"/>
            <text x="261" y="181" fill="#14304E" font-size="9.8" font-weight="700" text-anchor="middle">Print WARNING</text>
            <line x1="261" y1="192" x2="261" y2="218" stroke="${cTrue}" stroke-width="${isTrue ? 2.5 : 1.5}"/>
            <line x1="261" y1="218" x2="218" y2="218" stroke="${cTrue}" stroke-width="${isTrue ? 2.5 : 1.5}"/>
            <!-- FALSE branch -->
            <line x1="86" y1="112" x2="44" y2="112" stroke="${cFalse}" stroke-width="${!isTrue ? 3 : 1.5}"/>
            <line x1="44" y1="112" x2="44" y2="218" stroke="${cFalse}" stroke-width="${!isTrue ? 3 : 1.5}"/>
            <line x1="44" y1="218" x2="102" y2="218" stroke="${cFalse}" stroke-width="${!isTrue ? 3 : 1.5}"/>
            <text x="58" y="105" fill="${cFalse}" font-size="9.5" font-weight="700">FALSE (Skip)</text>
            <!-- Next Statement -->
            <rect x="102" y="204" width="116" height="28" rx="5" fill="#EFF6FB" stroke="#1E69AA" stroke-width="2"/>
            <text x="160" y="222" fill="#14304E" font-size="9.8" font-weight="700" text-anchor="middle">Continue Program</text>
            <line x1="160" y1="232" x2="160" y2="254" stroke="#14304E" stroke-width="2"/>
            <!-- END Terminator -->
            <rect x="115" y="254" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="160" y="270" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">END</text>
          </svg>
        `;
      }
      slider.addEventListener('input', update);
      update();
    }

    // ---------------- TAB 2: IF-ELSE ----------------
    function renderIfElse() {
      stage.innerHTML = `
        <div style="display:flex;align-items:center;gap:0.8rem;flex-wrap:wrap;margin-bottom:0.8rem;background:#F8FAFC;padding:0.65rem 0.85rem;border-radius:6px;border:1px solid #E2E8F0;">
          <label for="sel-ie-mark" style="font-weight:700;color:#14304E;">Student Test Mark (<code>mark</code>): <strong id="sel-ie-val" style="color:#1E69AA;">62</strong></label>
          <input type="range" id="sel-ie-mark" min="0" max="100" value="62" style="flex:1;min-width:180px;">
        </div>
        <div class="sel-grid">
          <div class="sel-svg-card" id="sel-ie-svg"></div>
          <div>
            <div class="sel-code-card" id="sel-ie-code"></div>
            <div class="sel-console" id="sel-ie-out"></div>
            <div class="sel-note" id="sel-ie-note"></div>
          </div>
        </div>
      `;
      const slider = stage.querySelector('#sel-ie-mark');
      function update() {
        const m = Number(slider.value);
        const pass = m >= 50;
        stage.querySelector('#sel-ie-val').textContent = `${m} / 100`;
        const lines = [
          `int mark = ${m};`,
          `if (mark >= 50) {`,
          `    printf("Result: PASS\\n");`,
          `} else {`,
          `    printf("Result: FAIL (Retry)\\n");`,
          `}`
        ];
        const active = pass ? [0, 1, 2] : [0, 1, 3, 4, 5];
        stage.querySelector('#sel-ie-code').innerHTML = renderCodeLines(lines, active);
        stage.querySelector('#sel-ie-out').innerHTML = pass
          ? `<strong>Program Output:</strong><br>Result: PASS`
          : `<strong>Program Output:</strong><br>Result: FAIL (Retry)`;
        const note = stage.querySelector('#sel-ie-note');
        note.className = 'sel-note ' + (pass ? 'ok' : 'warn');
        note.innerHTML = pass
          ? `<strong>2-Way Fork (TRUE Branch):</strong> Because <code>${m} &gt;= 50</code> is TRUE, C runs the <code>if</code> block and <strong>completely skips</strong> the <code>else</code> block.`
          : `<strong>2-Way Fork (FALSE Branch):</strong> Because <code>${m} &gt;= 50</code> is FALSE, C skips the <code>if</code> block and <strong>always runs</strong> the <code>else</code> block. Exactly ONE path executes, never both!`;

        const cT = pass ? '#15803D' : '#94A3B8';
        const cF = !pass ? '#B91C1C' : '#94A3B8';
        stage.querySelector('#sel-ie-svg').innerHTML = `
          <svg viewBox="0 0 320 275" width="100%" style="max-width:320px;height:auto;">
            <!-- START Terminator -->
            <rect x="115" y="4" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="160" y="20" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">START</text>
            <line x1="160" y1="28" x2="160" y2="42" stroke="#14304E" stroke-width="2"/>
            <!-- Input Parallelogram -->
            <polygon points="112,42 218,42 208,66 102,66" fill="#EFF6FB" stroke="#1E69AA" stroke-width="1.8"/>
            <text x="160" y="58" fill="#14304E" font-size="10.5" font-weight="700" text-anchor="middle">Input mark = ${m}</text>
            <line x1="160" y1="66" x2="160" y2="80" stroke="#14304E" stroke-width="2"/>
            <!-- Decision Diamond -->
            <polygon points="160,80 228,112 160,144 92,112" fill="#EFF6FB" stroke="#1E69AA" stroke-width="2.5"/>
            <text x="160" y="116" fill="#14304E" font-size="10.5" font-weight="700" text-anchor="middle">mark &gt;= 50?</text>
            <!-- TRUE branch -->
            <line x1="228" y1="112" x2="265" y2="112" stroke="${cT}" stroke-width="${pass ? 3 : 1.5}"/>
            <line x1="265" y1="112" x2="265" y2="164" stroke="${cT}" stroke-width="${pass ? 3 : 1.5}"/>
            <text x="247" y="105" fill="${cT}" font-size="9.5" font-weight="700">TRUE</text>
            <rect x="208" y="164" width="102" height="32" rx="5" fill="${pass ? '#DCFCE7' : '#F1F5F9'}" stroke="${cT}" stroke-width="${pass ? 2.5 : 1.5}"/>
            <text x="259" y="184" fill="#14304E" font-size="10" font-weight="700" text-anchor="middle">Print PASS</text>
            <!-- FALSE branch -->
            <line x1="92" y1="112" x2="55" y2="112" stroke="${cF}" stroke-width="${!pass ? 3 : 1.5}"/>
            <line x1="55" y1="112" x2="55" y2="164" stroke="${cF}" stroke-width="${!pass ? 3 : 1.5}"/>
            <text x="66" y="105" fill="${cF}" font-size="9.5" font-weight="700">FALSE</text>
            <rect x="10" y="164" width="102" height="32" rx="5" fill="${!pass ? '#FEE2E2' : '#F1F5F9'}" stroke="${cF}" stroke-width="${!pass ? 2.5 : 1.5}"/>
            <text x="61" y="184" fill="#14304E" font-size="10" font-weight="700" text-anchor="middle">Print FAIL</text>
            <!-- Merge to END -->
            <line x1="61" y1="196" x2="61" y2="220" stroke="${cF}" stroke-width="${!pass ? 2.5 : 1.5}"/>
            <line x1="259" y1="196" x2="259" y2="220" stroke="${cT}" stroke-width="${pass ? 2.5 : 1.5}"/>
            <line x1="61" y1="220" x2="259" y2="220" stroke="#14304E" stroke-width="1.8"/>
            <line x1="160" y1="220" x2="160" y2="240" stroke="#14304E" stroke-width="2"/>
            <!-- END Terminator -->
            <rect x="115" y="240" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="160" y="256" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">END</text>
          </svg>
        `;
      }
      slider.addEventListener('input', update);
      update();
    }

    // ---------------- TAB 3: ELSE-IF LADDER ----------------
    function renderElseIf() {
      stage.innerHTML = `
        <div style="display:flex;align-items:center;gap:0.8rem;flex-wrap:wrap;margin-bottom:0.8rem;background:#F8FAFC;padding:0.65rem 0.85rem;border-radius:6px;border:1px solid #E2E8F0;">
          <label for="sel-ei-val-in" style="font-weight:700;color:#14304E;">Motor Temp (<code>temp</code>): <strong id="sel-ei-val" style="color:#1E69AA;">65 °C</strong></label>
          <input type="range" id="sel-ei-val-in" min="15" max="100" value="65" style="flex:1;min-width:180px;">
        </div>
        <div class="sel-grid">
          <div class="sel-svg-card" id="sel-ei-svg"></div>
          <div>
            <div class="sel-code-card" id="sel-ei-code"></div>
            <div class="sel-console" id="sel-ei-out"></div>
            <div class="sel-note" id="sel-ei-note"></div>
          </div>
        </div>
      `;
      const slider = stage.querySelector('#sel-ei-val-in');
      function update() {
        const t = Number(slider.value);
        stage.querySelector('#sel-ei-val').textContent = `${t} °C`;
        let branch = 3, outTxt = 'STANDBY (Cool)', active = [0, 1, 3, 5, 7, 8];
        if (t >= 80) { branch = 0; outTxt = 'CRITICAL: Shutdown!'; active = [0, 1, 2]; }
        else if (t >= 60) { branch = 1; outTxt = 'WARNING: Fan High'; active = [0, 1, 3, 4]; }
        else if (t >= 40) { branch = 2; outTxt = 'NORMAL: Running'; active = [0, 1, 3, 5, 6]; }

        const lines = [
          `int temp = ${t};`,
          `if (temp >= 80) {`,
          `    printf("CRITICAL: Shutdown!\\n");`,
          `} else if (temp >= 60) {`,
          `    printf("WARNING: Fan High\\n");`,
          `} else if (temp >= 40) {`,
          `    printf("NORMAL: Running\\n");`,
          `} else {`,
          `    printf("STANDBY (Cool)\\n");`,
          `}`
        ];
        stage.querySelector('#sel-ei-code').innerHTML = renderCodeLines(lines, active);
        stage.querySelector('#sel-ei-out').innerHTML = `<strong>Program Output:</strong><br>${outTxt}`;
        const note = stage.querySelector('#sel-ei-note');
        note.className = 'sel-note ok';
        const checks = branch === 0 ? 'The 1st condition matched immediately, so all remaining branches were SKIPPED!' :
                       branch === 1 ? 'The 1st condition was FALSE and the 2nd matched, so the 3rd and else branches were SKIPPED!' :
                       branch === 2 ? 'The 1st and 2nd conditions were FALSE and the 3rd matched, so the else branch was SKIPPED!' :
                       'All 3 conditions were FALSE, so the fallback else branch executed!';
        note.innerHTML = `<strong>Top-to-Bottom Ladder:</strong> ${checks} <em>Key rule: always order ranges from highest to lowest (or lowest to highest) so an earlier branch doesn't accidentally catch everything!</em>`;

        const steps = [
          { y: 44, cond: 'temp >= 80?', res: 'CRITICAL', hit: branch === 0, tested: true },
          { y: 94, cond: 'temp >= 60?', res: 'WARNING', hit: branch === 1, tested: branch >= 1 },
          { y: 144, cond: 'temp >= 40?', res: 'NORMAL', hit: branch === 2, tested: branch >= 2 }
        ];
        const svgRows = steps.map((s, i) => `
          <polygon points="72,${s.y} 130,${s.y + 17} 72,${s.y + 34} 14,${s.y + 17}" fill="${s.hit ? '#DCFCE7' : (s.tested ? '#FEF3C7' : '#F1F5F9')}" stroke="${s.hit ? '#15803D' : (s.tested ? '#D97706' : '#CBD5E1')}" stroke-width="${s.hit ? 2.5 : 1.5}"/>
          <text x="72" y="${s.y + 20}" fill="#14304E" font-size="9.5" font-weight="700" text-anchor="middle">${s.cond}</text>
          <line x1="130" y1="${s.y + 17}" x2="186" y2="${s.y + 17}" stroke="${s.hit ? '#15803D' : '#CBD5E1'}" stroke-width="${s.hit ? 3 : 1.5}"/>
          <text x="158" y="${s.y + 12}" fill="${s.hit ? '#15803D' : '#94A3B8'}" font-size="8.5" font-weight="700" text-anchor="middle">TRUE</text>
          <rect x="186" y="${s.y + 2}" width="116" height="30" rx="5" fill="${s.hit ? '#DCFCE7' : '#F8FAFC'}" stroke="${s.hit ? '#15803D' : '#CBD5E1'}" stroke-width="${s.hit ? 2.5 : 1.2}"/>
          <text x="244" y="${s.y + 21}" fill="#14304E" font-size="9.8" font-weight="700" text-anchor="middle">${s.res}</text>
          <line x1="72" y1="${s.y + 34}" x2="72" y2="${s.y + 50}" stroke="${branch > i ? '#D97706' : '#CBD5E1'}" stroke-width="${branch > i ? 2.5 : 1.5}"/>
          <text x="92" y="${s.y + 45}" fill="${branch > i ? '#D97706' : '#94A3B8'}" font-size="8" font-weight="700">FALSE</text>
        `).join('');
        stage.querySelector('#sel-ei-svg').innerHTML = `
          <svg viewBox="0 0 320 282" width="100%" style="max-width:320px;height:auto;">
            <!-- START Terminator -->
            <rect x="27" y="4" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="72" y="20" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">START (${t}C)</text>
            <line x1="72" y1="28" x2="72" y2="44" stroke="#14304E" stroke-width="2"/>
            ${svgRows}
            <rect x="14" y="196" width="288" height="30" rx="5" fill="${branch === 3 ? '#DCFCE7' : '#F8FAFC'}" stroke="${branch === 3 ? '#15803D' : '#CBD5E1'}" stroke-width="${branch === 3 ? 2.5 : 1.2}"/>
            <text x="158" y="215" fill="#14304E" font-size="10" font-weight="700" text-anchor="middle">else &rarr; STANDBY (Cool)</text>
            <line x1="158" y1="226" x2="158" y2="248" stroke="#14304E" stroke-width="2"/>
            <!-- END Terminator -->
            <rect x="113" y="248" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="158" y="264" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">END</text>
          </svg>
        `;
      }
      slider.addEventListener('input', update);
      update();
    }

    // ---------------- TAB 4: SWITCH-CASE + BREAK FALL-THROUGH TRAP ----------------
    function renderSwitch() {
      stage.innerHTML = `
        <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;margin-bottom:0.8rem;background:#F8FAFC;padding:0.65rem 0.85rem;border-radius:6px;border:1px solid #E2E8F0;">
          <label style="font-weight:700;color:#14304E;">Select Mode (<code>mode</code>):
            <select id="sel-sw-mode" style="margin-left:6px;padding:4px 8px;border:1.5px solid #1E69AA;border-radius:5px;font-weight:700;">
              <option value="1">1 (Manual)</option>
              <option value="2">2 (Auto)</option>
              <option value="3">3 (Maintenance)</option>
              <option value="9">9 (Invalid / Default)</option>
            </select>
          </label>
          <label style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:#991B1B;cursor:pointer;">
            <input type="checkbox" id="sel-sw-break" checked>
            <span>Include <code>break;</code> statements (uncheck to see Fall-Through Bug!)</span>
          </label>
        </div>
        <div class="sel-grid">
          <div class="sel-svg-card" id="sel-sw-svg"></div>
          <div>
            <div class="sel-code-card" id="sel-sw-code"></div>
            <div class="sel-console" id="sel-sw-out"></div>
            <div class="sel-note" id="sel-sw-note"></div>
          </div>
        </div>
      `;
      const selMode = stage.querySelector('#sel-sw-mode');
      const chkBreak = stage.querySelector('#sel-sw-break');

      function update() {
        const m = Number(selMode.value);
        const hasBreak = chkBreak.checked;
        const brkLine = hasBreak ? '        break;' : '        // (missing break! falls through!)';
        const lines = [
          `int mode = ${m};`,
          `switch (mode) {`,
          `    case 1:`,
          `        printf("Mode: MANUAL\\n");`,
          brkLine,
          `    case 2:`,
          `        printf("Mode: AUTO\\n");`,
          brkLine,
          `    case 3:`,
          `        printf("Mode: MAINTENANCE\\n");`,
          brkLine,
          `    default:`,
          `        printf("Error: Unknown Mode\\n");`,
          `}`
        ];

        const active = [0, 1];
        const faults = [];
        const outputs = [];
        const hitCases = [];

        if (m === 1) {
          active.push(2, 3, 4); outputs.push('Mode: MANUAL'); hitCases.push(1);
          if (!hasBreak) { faults.push(4, 5, 6, 7, 8, 9, 10, 11, 12); outputs.push('Mode: AUTO', 'Mode: MAINTENANCE', 'Error: Unknown Mode'); hitCases.push(2, 3, 9); }
        } else if (m === 2) {
          active.push(5, 6, 7); outputs.push('Mode: AUTO'); hitCases.push(2);
          if (!hasBreak) { faults.push(7, 8, 9, 10, 11, 12); outputs.push('Mode: MAINTENANCE', 'Error: Unknown Mode'); hitCases.push(3, 9); }
        } else if (m === 3) {
          active.push(8, 9, 10); outputs.push('Mode: MAINTENANCE'); hitCases.push(3);
          if (!hasBreak) { faults.push(10, 11, 12); outputs.push('Error: Unknown Mode'); hitCases.push(9); }
        } else {
          active.push(11, 12); outputs.push('Error: Unknown Mode'); hitCases.push(9);
        }

        stage.querySelector('#sel-sw-code').innerHTML = renderCodeLines(lines, active, faults);
        stage.querySelector('#sel-sw-out').innerHTML = `<strong>Program Output:</strong><br>${outputs.join('<br>')}`;

        const note = stage.querySelector('#sel-sw-note');
        if (!hasBreak && m !== 9) {
          note.className = 'sel-note err';
          note.innerHTML = `<strong>💥 FALL-THROUGH BUG!</strong> Without <code>break;</code>, C enters <code>case ${m}:</code> and keeps running EVERY case below it, even printing <code>Error: Unknown Mode</code>! Always end each case with <code>break;</code>.`;
        } else {
          note.className = 'sel-note ok';
          note.innerHTML = `<strong>Clean <code>switch</code> Dispatch:</strong> C jumps directly to <code>${m === 9 ? 'default' : 'case ' + m}</code> and exits immediately at <code>break;</code>. Remember: <code>switch</code> works ONLY with exact <code>int</code> or <code>char</code> values (not <code>float</code> or ranges like <code>&gt;= 80</code>).`;
        }

        const boxes = [
          { id: 1, y: 46, lbl: 'case 1 -> MANUAL' },
          { id: 2, y: 92, lbl: 'case 2 -> AUTO' },
          { id: 3, y: 138, lbl: 'case 3 -> MAINT.' },
          { id: 9, y: 184, lbl: 'default -> ERROR' }
        ];
        stage.querySelector('#sel-sw-svg').innerHTML = `
          <svg viewBox="0 0 320 278" width="100%" style="max-width:320px;height:auto;">
            <!-- START Terminator -->
            <rect x="12" y="4" width="84" height="24" rx="12" fill="#14304E"/>
            <text x="54" y="20" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">START</text>
            <line x1="54" y1="28" x2="54" y2="104" stroke="#14304E" stroke-width="2"/>
            <!-- Switch Decision Diamond -->
            <polygon points="54,104 102,134 54,164 6,134" fill="#EFF6FB" stroke="#1E69AA" stroke-width="2.2"/>
            <text x="54" y="131" fill="#14304E" font-size="9.5" font-weight="700" text-anchor="middle">switch</text>
            <text x="54" y="143" fill="#1E69AA" font-size="9.5" font-weight="700" text-anchor="middle">mode=${m}</text>
            ${boxes.map((b, i) => {
              const isStart = b.id === m;
              const isFall = !isStart && hitCases.includes(b.id);
              const stroke = isStart ? '#15803D' : (isFall ? '#DC2626' : '#CBD5E1');
              const fill = isStart ? '#DCFCE7' : (isFall ? '#FEE2E2' : '#F8FAFC');
              const fallArrow = (isFall && i > 0) ? `<line x1="216" y1="${boxes[i - 1].y + 32}" x2="216" y2="${b.y}" stroke="#DC2626" stroke-width="3"/>` : '';
              return `
                ${isStart ? `<line x1="102" y1="134" x2="132" y2="${b.y + 16}" stroke="#15803D" stroke-width="3"/>` : ''}
                ${fallArrow}
                <rect x="132" y="${b.y}" width="172" height="32" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${(isStart || isFall) ? 2.5 : 1.2}"/>
                <text x="218" y="${b.y + 20}" fill="#14304E" font-size="10" font-weight="700" text-anchor="middle">${b.lbl}${isFall ? ' (FALL!)' : ''}</text>
              `;
            }).join('')}
            <line x1="218" y1="216" x2="218" y2="242" stroke="#14304E" stroke-width="2"/>
            <!-- END Terminator -->
            <rect x="173" y="242" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="218" y="258" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">END</text>
          </svg>
        `;
      }
      selMode.addEventListener('change', update);
      chkBreak.addEventListener('change', update);
      update();
    }

    // ---------------- TAB 5: PRACTICE CHALLENGE ----------------
    function renderPractice() {
      const bank = [
        {
          q: 'int x = 75;\nif (x >= 80) printf("A");\nelse if (x >= 60) printf("B");\nelse if (x >= 40) printf("C");\nelse printf("F");',
          ask: 'What is printed by this else-if ladder?',
          opts: ['A', 'B', 'BC', 'F'],
          ans: 1,
          why: '75 >= 80 is FALSE, then 75 >= 60 is TRUE -> prints "B" and immediately skips all remaining else-if/else branches.'
        },
        {
          q: 'int code = 2;\nswitch (code) {\n  case 1: printf("X"); break;\n  case 2: printf("Y");\n  case 3: printf("Z"); break;\n  default: printf("D");\n}',
          ask: 'Notice case 2 is missing break;! What is printed?',
          opts: ['Y', 'YZ', 'YZD', 'Z'],
          ans: 1,
          why: 'case 2 prints "Y", then falls through into case 3 (prints "Z"), and finally stops at case 3\'s break; -> "YZ".'
        },
        {
          q: 'int v = 12;\nif (v > 20) {\n  printf("HIGH");\n}\nprintf("DONE");',
          ask: 'What is printed by this simple if statement?',
          opts: ['HIGH', 'HIGHDONE', 'DONE', 'Nothing'],
          ans: 2,
          why: '12 > 20 is FALSE, so C skips "HIGH" and continues to printf("DONE").'
        },
        {
          q: 'Which selection statement CANNOT be used directly to test a floating-point range like (temp >= 36.5 && temp <= 37.5)?',
          ask: 'Choose the correct statement:',
          opts: ['if', 'if-else', 'else-if ladder', 'switch'],
          ans: 3,
          why: 'C switch statements ONLY accept exact integer/char constant expressions; use if / else-if for ranges or floating-point values.'
        }
      ];
      let idx = 0, score = 0;

      function drawQ() {
        const item = bank[idx];
        stage.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.6rem;">
            <strong style="color:#14304E;">Question ${idx + 1} of ${bank.length}</strong>
            <span style="font-size:0.84rem;font-weight:700;color:#1E69AA;">Score: ${score}/${bank.length}</span>
          </div>
          <pre style="background:#18222E;color:#E2E8F0;padding:0.75rem 0.9rem;border-radius:6px;font-family:Consolas,monospace;font-size:0.86rem;overflow-x:auto;margin-bottom:0.7rem;">${escHtml(item.q)}</pre>
          <p style="font-weight:700;color:#14304E;margin-bottom:0.6rem;">${item.ask}</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.5rem;" id="sel-pr-opts">
            ${item.opts.map((o, i) => `<button type="button" class="sel-tab" data-opt="${i}" style="text-align:left;">${String.fromCharCode(65 + i)}. ${escHtml(o)}</button>`).join('')}
          </div>
          <div id="sel-pr-fb" class="sel-note" style="display:none;"></div>
          <div style="margin-top:0.7rem;display:none;" id="sel-pr-next-wrap">
            <button type="button" class="sel-tab active" id="sel-pr-next">${idx + 1 < bank.length ? 'Next Question &rarr;' : 'Finish &amp; Record Score'}</button>
          </div>
        `;
        stage.querySelectorAll('[data-opt]').forEach(btn => {
          btn.addEventListener('click', () => {
            const chosen = Number(btn.getAttribute('data-opt'));
            stage.querySelectorAll('[data-opt]').forEach(b => b.disabled = true);
            const ok = chosen === item.ans;
            if (ok) score++;
            const fb = stage.querySelector('#sel-pr-fb');
            fb.style.display = 'block';
            fb.className = 'sel-note ' + (ok ? 'ok' : 'err');
            fb.innerHTML = `<strong>${ok ? '✅ Correct!' : '❌ Not quite.'}</strong> ${escHtml(item.why)}`;
            stage.querySelector('#sel-pr-next-wrap').style.display = 'block';
          });
        });
        stage.querySelector('#sel-pr-next').addEventListener('click', () => {
          if (idx + 1 < bank.length) {
            idx++;
            drawQ();
          } else {
            if (typeof DJMTracker !== 'undefined' && DJMTracker.logRecord) {
              DJMTracker.logRecord('Selection Practice', 4, `${score}/${bank.length}`, 'Topic 4.1 Interactive Selection Statement Practice');
            }
            stage.innerHTML = `
              <div class="sel-note ok" style="font-size:0.95rem;">
                <strong>🎉 Selection Practice Completed! Score: ${score} / ${bank.length} (${Math.round((score / bank.length) * 100)}%)</strong><br>
                Your practice score has been logged to your self-study record.
              </div>
              <button type="button" class="sel-tab active" id="sel-pr-retry" style="margin-top:0.7rem;">🔄 Try Again</button>
            `;
            stage.querySelector('#sel-pr-retry').addEventListener('click', () => { idx = 0; score = 0; drawQ(); });
          }
        });
      }
      drawQ();
    }

    function switchTab(mode) {
      tabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-mode') === mode));
      if (mode === 'if') renderIf();
      else if (mode === 'ifelse') renderIfElse();
      else if (mode === 'elseif') renderElseIf();
      else if (mode === 'switch') renderSwitch();
      else renderPractice();
    }

    tabs.forEach(t => t.addEventListener('click', () => switchTab(t.getAttribute('data-mode'))));
    switchTab('if');
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-djj-selection-lab]').forEach(initSelectionLab);
  });
})();
