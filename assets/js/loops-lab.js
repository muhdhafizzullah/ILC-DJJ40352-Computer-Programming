/**
 * Topic 4.2 Interactive Loops & Increment Visual Simulator
 * Teaches for, while (pre-test), do-while (post-test), Nested Loops (2D grid),
 * and Pre-Increment (++i) vs Post-Increment (i++) with ANSI START/END flowcharts
 * and synchronized C code line highlighting.
 */
(function () {
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderCode(lines, activeIndices) {
    const set = new Set(activeIndices || []);
    return lines.map((line, i) => {
      const on = set.has(i);
      const bg = on ? 'rgba(34,197,94,0.22)' : 'transparent';
      const bd = on ? '3px solid #22C55E' : '3px solid transparent';
      const cl = on ? '#FFFFFF' : '#D6E2F0';
      return `<div style="padding:2px 8px;background:${bg};border-left:${bd};color:${cl};font-family:Consolas,'Courier New',monospace;font-size:0.85rem;white-space:pre;line-height:1.5;">${escHtml(line)}</div>`;
    }).join('');
  }

  function initLoopsLab(host) {
    host.innerHTML = `
      <div style="background:#FFFFFF;border:1.5px solid #C9DCEB;border-top:4px solid #1E69AA;border-radius:10px;padding:1.15rem 1.25rem;margin:1.15rem 0;box-shadow:0 4px 14px rgba(20,48,78,0.07);">
        <span style="display:inline-block;background:#14304E;color:#FFE4A3;font-size:0.75rem;font-weight:700;padding:2px 9px;border-radius:999px;text-transform:uppercase;">Interactive Visual Studio • Topic 4.2</span>
        <h4 style="margin:0.35rem 0 0.65rem;color:#14304E;font-size:1.08rem;">🔁 Loops, Nested Loops &amp; <code>++i</code> vs <code>i++</code> Live Simulator</h4>
        <div style="background:#EFF6FB;border:1px solid #C9DCEB;border-radius:6px;padding:0.6rem 0.85rem;font-size:0.86rem;color:#14304E;margin-bottom:0.9rem;">
          <strong>🎯 Activity Instructions:</strong> Step through each loop type to watch the <strong>ANSI START &rarr; END flowchart</strong> and <strong>C code</strong> execute together. Try setting <code>start = 6</code> in <code>while</code> vs <code>do-while</code> to see the 0-run vs 1-run difference, explore the <strong>Nested Loop 2D grid</strong>, and compare <strong><code>++i</code> vs <code>i++</code></strong>!
        </div>

        <div class="lp-tabs" style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.95rem;">
          <button type="button" class="sel-tab active" data-ltab="for">1. <code>for</code> Loop</button>
          <button type="button" class="sel-tab" data-ltab="while">2. <code>while</code> (Pre-Test)</button>
          <button type="button" class="sel-tab" data-ltab="dowhile">3. <code>do-while</code> (Post-Test)</button>
          <button type="button" class="sel-tab" data-ltab="nested">4. Nested Loops</button>
          <button type="button" class="sel-tab" data-ltab="inc">5. <code>++i</code> vs <code>i++</code></button>
          <button type="button" class="sel-tab" data-ltab="practice">🎯 Practice</button>
        </div>
        <div id="lp-stage"></div>
      </div>
    `;

    const stage = host.querySelector('#lp-stage');
    const tabs = host.querySelectorAll('[data-ltab]');

    // ---------------- TAB 1: FOR LOOP ----------------
    function renderFor() {
      let N = 3, i = 1, sum = 0, phase = 'init', output = [];
      stage.innerHTML = `
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;align-items:center;margin-bottom:0.8rem;background:#F8FAFC;padding:0.6rem 0.85rem;border-radius:6px;border:1px solid #E2E8F0;">
          <label style="font-weight:700;color:#14304E;">Limit <code>N</code>:
            <select id="lp-for-n" style="margin-left:5px;padding:3px 7px;border:1.5px solid #1E69AA;border-radius:4px;font-weight:700;">
              <option value="2">2</option><option value="3" selected>3</option><option value="4">4</option><option value="5">5</option>
            </select>
          </label>
          <button type="button" class="sel-tab active" id="lp-for-step">▶ Next Step</button>
          <button type="button" class="sel-tab" id="lp-for-reset">🔄 Reset</button>
          <span id="lp-for-vars" style="font-family:Consolas,monospace;font-weight:700;color:#1E69AA;"></span>
        </div>
        <div class="sel-grid">
          <div class="sel-svg-card" id="lp-for-svg"></div>
          <div>
            <div class="sel-code-card" id="lp-for-code"></div>
            <div class="sel-console" id="lp-for-out"></div>
            <div class="sel-note ok" id="lp-for-note"></div>
          </div>
        </div>
      `;

      function draw() {
        stage.querySelector('#lp-for-vars').textContent = `i = ${phase === 'init' ? '?' : i} | sum = ${sum}`;
        const lines = [
          `int sum = 0;`,
          `for (int i = 1; i <= ${N}; i++) {`,
          `    sum += i;`,
          `    printf("%d ", i);`,
          `}`,
          `printf("Total = %d\\n", sum);`
        ];
        const actMap = { init: [0, 1], test: [1], body: [2, 3], update: [1], done: [5] };
        stage.querySelector('#lp-for-code').innerHTML = renderCode(lines, actMap[phase]);
        stage.querySelector('#lp-for-out').innerHTML = `<strong>Output:</strong> ${output.length ? output.join(' ') : '(none yet)'}${phase === 'done' ? '<br>Total = ' + sum : ''}`;

        const msgMap = {
          init: `<strong>Step 1 (Initialize):</strong> Set <code>sum = 0</code> and <code>i = 1</code> (runs ONCE before loop starts).`,
          test: `<strong>Step 2 (Pre-Test Condition):</strong> Is <code>${i} &lt;= ${N}</code>? <strong>${i <= N ? 'TRUE (enter body)' : 'FALSE (exit loop!)'}</strong>.`,
          body: `<strong>Step 3 (Loop Body):</strong> Added <code>i = ${i}</code> to <code>sum</code> (now <code>${sum}</code>) and printed <code>${i}</code>.`,
          update: `<strong>Step 4 (Update Counter):</strong> Executed <code>i++</code> &rarr; <code>i</code> becomes <code>${i}</code>, looping back to re-test condition.`,
          done: `<strong>Finished!</strong> Condition <code>${i} &lt;= ${N}</code> was FALSE, so C exited the loop and printed <code>Total = ${sum}</code>.`
        };
        stage.querySelector('#lp-for-note').innerHTML = msgMap[phase];

        const hl = (p) => phase === p ? '#DCFCE7' : '#F8FAFC';
        const st = (p) => phase === p ? '#15803D' : '#CBD5E1';
        stage.querySelector('#lp-for-svg').innerHTML = `
          <svg viewBox="0 0 320 295" width="100%" style="max-width:320px;height:auto;">
            <rect x="115" y="4" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="160" y="20" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">START</text>
            <line x1="160" y1="28" x2="160" y2="42" stroke="#14304E" stroke-width="2"/>
            <rect x="92" y="42" width="136" height="28" rx="5" fill="${hl('init')}" stroke="${st('init')}" stroke-width="2"/>
            <text x="160" y="60" fill="#14304E" font-size="10" font-weight="700" text-anchor="middle">sum = 0; i = 1</text>
            <line x1="160" y1="70" x2="160" y2="86" stroke="#14304E" stroke-width="2"/>
            <polygon points="160,86 226,114 160,142 94,114" fill="${hl('test')}" stroke="${st('test')}" stroke-width="2.2"/>
            <text x="160" y="118" fill="#14304E" font-size="10.5" font-weight="700" text-anchor="middle">i &lt;= ${N}?</text>
            <!-- TRUE down to body -->
            <line x1="160" y1="142" x2="160" y2="162" stroke="${phase === 'body' ? '#15803D' : '#14304E'}" stroke-width="2"/>
            <text x="176" y="155" fill="#15803D" font-size="9" font-weight="700">TRUE</text>
            <rect x="86" y="162" width="148" height="30" rx="5" fill="${hl('body')}" stroke="${st('body')}" stroke-width="2"/>
            <text x="160" y="181" fill="#14304E" font-size="9.8" font-weight="700" text-anchor="middle">sum += i; print i</text>
            <line x1="160" y1="192" x2="160" y2="210" stroke="#14304E" stroke-width="2"/>
            <rect x="108" y="210" width="104" height="26" rx="5" fill="${hl('update')}" stroke="${st('update')}" stroke-width="2"/>
            <text x="160" y="227" fill="#14304E" font-size="10" font-weight="700" text-anchor="middle">Update: i++</text>
            <!-- Loop back arrow on left -->
            <line x1="108" y1="223" x2="38" y2="223" stroke="${phase === 'update' ? '#15803D' : '#1E69AA'}" stroke-width="2"/>
            <line x1="38" y1="223" x2="38" y2="114" stroke="${phase === 'update' ? '#15803D' : '#1E69AA'}" stroke-width="2"/>
            <line x1="38" y1="114" x2="94" y2="114" stroke="${phase === 'update' ? '#15803D' : '#1E69AA'}" stroke-width="2"/>
            <!-- FALSE exit on right -->
            <line x1="226" y1="114" x2="282" y2="114" stroke="${phase === 'done' ? '#B91C1C' : '#94A3B8'}" stroke-width="2"/>
            <line x1="282" y1="114" x2="282" y2="274" stroke="${phase === 'done' ? '#B91C1C' : '#94A3B8'}" stroke-width="2"/>
            <line x1="282" y1="274" x2="205" y2="274" stroke="${phase === 'done' ? '#B91C1C' : '#94A3B8'}" stroke-width="2"/>
            <text x="255" y="107" fill="#B91C1C" font-size="9" font-weight="700">FALSE</text>
            <!-- END Terminator -->
            <rect x="115" y="262" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="160" y="278" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">END</text>
          </svg>
        `;
      }

      stage.querySelector('#lp-for-step').addEventListener('click', () => {
        if (phase === 'init') { i = 1; sum = 0; output = []; phase = 'test'; }
        else if (phase === 'test') { if (i <= N) { sum += i; output.push(i); phase = 'body'; } else { phase = 'done'; } }
        else if (phase === 'body') { i++; phase = 'update'; }
        else if (phase === 'update') { phase = 'test'; }
        else { i = 1; sum = 0; output = []; phase = 'init'; }
        draw();
      });
      stage.querySelector('#lp-for-reset').addEventListener('click', () => { i = 1; sum = 0; output = []; phase = 'init'; draw(); });
      stage.querySelector('#lp-for-n').addEventListener('change', (e) => { N = Number(e.target.value); i = 1; sum = 0; output = []; phase = 'init'; draw(); });
      draw();
    }

    // ---------------- TAB 2 & 3: WHILE vs DO-WHILE ----------------
    function renderWhileOrDo(isDoWhile) {
      stage.innerHTML = `
        <div style="display:flex;gap:0.8rem;flex-wrap:wrap;align-items:center;margin-bottom:0.8rem;background:#F8FAFC;padding:0.6rem 0.85rem;border-radius:6px;border:1px solid #E2E8F0;">
          <label style="font-weight:700;color:#14304E;">Initial Value <code>x</code> (condition: <code>x &lt;= 3</code>):
            <select id="lp-wd-start" style="margin-left:6px;padding:4px 8px;border:1.5px solid #1E69AA;border-radius:5px;font-weight:700;">
              <option value="1">x = 1 (TRUE &rarr; runs 3 times)</option>
              <option value="3">x = 3 (TRUE &rarr; runs 1 time)</option>
              <option value="6" selected>x = 6 (FALSE upfront! Compare while vs do-while)</option>
            </select>
          </label>
        </div>
        <div class="sel-grid">
          <div class="sel-svg-card" id="lp-wd-svg"></div>
          <div>
            <div class="sel-code-card" id="lp-wd-code"></div>
            <div class="sel-console" id="lp-wd-out"></div>
            <div class="sel-note" id="lp-wd-note"></div>
          </div>
        </div>
      `;
      const sel = stage.querySelector('#lp-wd-start');
      function update() {
        const startX = Number(sel.value);
        const outs = [];
        let x = startX;
        if (isDoWhile) {
          do { outs.push(`x=${x}`); x++; } while (x <= 3);
        } else {
          while (x <= 3) { outs.push(`x=${x}`); x++; }
        }
        const ran = outs.length > 0;
        const lines = isDoWhile
          ? [`int x = ${startX};`, `do {`, `    printf("x=%d ", x);`, `    x++;`, `} while (x <= 3);`, `// Runs AT LEAST ONCE!`]
          : [`int x = ${startX};`, `while (x <= 3) {`, `    printf("x=%d ", x);`, `    x++;`, `}`, `// May run 0 times!`];
        const active = isDoWhile ? [0, 1, 2, 3, 4] : (ran ? [0, 1, 2, 3, 4] : [0, 1]);
        stage.querySelector('#lp-wd-code').innerHTML = renderCode(lines, active);
        stage.querySelector('#lp-wd-out').innerHTML = `<strong>Executions: ${outs.length} time(s)</strong><br>Output: ${ran ? outs.join(' ') : '(nothing printed because the loop body was skipped!)'}`;
        const note = stage.querySelector('#lp-wd-note');
        note.className = 'sel-note ' + (isDoWhile && startX > 3 ? 'warn' : 'ok');
        note.innerHTML = isDoWhile
          ? `<strong>Post-Test (<code>do-while</code>):</strong> Body runs <strong>FIRST</strong> (printed <code>${outs.join(', ')}</code>), THEN checks <code>x &lt;= 3</code> at the bottom. Even when <code>x = 6</code> is FALSE immediately, the body still ran <strong>1 time</strong>!`
          : (ran
            ? `<strong>Pre-Test (<code>while</code>):</strong> Checks <code>${startX} &lt;= 3</code> FIRST (TRUE) before entering the body, running ${outs.length} time(s).`
            : `<strong>Pre-Test (<code>while</code>):</strong> Checks <code>${startX} &lt;= 3</code> FIRST &rarr; <strong>FALSE!</strong> Body is skipped completely (<strong>0 executions</strong>). Switch to Tab 3 (<code>do-while</code>) with <code>x = 6</code> to see the difference!`);

        stage.querySelector('#lp-wd-svg').innerHTML = isDoWhile ? `
          <svg viewBox="0 0 320 278" width="100%" style="max-width:320px;height:auto;">
            <rect x="115" y="4" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="160" y="20" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">START (x=${startX})</text>
            <line x1="160" y1="28" x2="160" y2="54" stroke="#14304E" stroke-width="2"/>
            <rect x="84" y="54" width="152" height="36" rx="5" fill="#DCFCE7" stroke="#15803D" stroke-width="2.5"/>
            <text x="160" y="76" fill="#14304E" font-size="10" font-weight="700" text-anchor="middle">Body: print x; x++</text>
            <line x1="160" y1="90" x2="160" y2="118" stroke="#15803D" stroke-width="2"/>
            <polygon points="160,118 228,148 160,178 92,148" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
            <text x="160" y="152" fill="#14304E" font-size="10.5" font-weight="700" text-anchor="middle">x &lt;= 3?</text>
            <line x1="92" y1="148" x2="42" y2="148" stroke="#15803D" stroke-width="2"/>
            <line x1="42" y1="148" x2="42" y2="72" stroke="#15803D" stroke-width="2"/>
            <line x1="42" y1="72" x2="84" y2="72" stroke="#15803D" stroke-width="2"/>
            <text x="64" y="141" fill="#15803D" font-size="9" font-weight="700">TRUE</text>
            <line x1="160" y1="178" x2="160" y2="236" stroke="#B91C1C" stroke-width="2"/>
            <text x="176" y="210" fill="#B91C1C" font-size="9" font-weight="700">FALSE</text>
            <rect x="115" y="236" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="160" y="252" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">END</text>
          </svg>
        ` : `
          <svg viewBox="0 0 320 278" width="100%" style="max-width:320px;height:auto;">
            <rect x="115" y="4" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="160" y="20" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">START (x=${startX})</text>
            <line x1="160" y1="28" x2="160" y2="52" stroke="#14304E" stroke-width="2"/>
            <polygon points="160,52 228,84 160,116 92,84" fill="${ran ? '#DCFCE7' : '#FEE2E2'}" stroke="${ran ? '#15803D' : '#DC2626'}" stroke-width="2.5"/>
            <text x="160" y="88" fill="#14304E" font-size="10.5" font-weight="700" text-anchor="middle">x &lt;= 3?</text>
            <line x1="160" y1="116" x2="160" y2="148" stroke="${ran ? '#15803D' : '#CBD5E1'}" stroke-width="2"/>
            <text x="176" y="136" fill="${ran ? '#15803D' : '#94A3B8'}" font-size="9" font-weight="700">TRUE</text>
            <rect x="84" y="148" width="152" height="34" rx="5" fill="${ran ? '#DCFCE7' : '#F1F5F9'}" stroke="${ran ? '#15803D' : '#CBD5E1'}" stroke-width="2"/>
            <text x="160" y="169" fill="#14304E" font-size="10" font-weight="700" text-anchor="middle">Body: print x; x++</text>
            <line x1="84" y1="165" x2="40" y2="165" stroke="${ran ? '#15803D' : '#CBD5E1'}" stroke-width="2"/>
            <line x1="40" y1="165" x2="40" y2="84" stroke="${ran ? '#15803D' : '#CBD5E1'}" stroke-width="2"/>
            <line x1="40" y1="84" x2="92" y2="84" stroke="${ran ? '#15803D' : '#CBD5E1'}" stroke-width="2"/>
            <line x1="228" y1="84" x2="280" y2="84" stroke="#DC2626" stroke-width="2.5"/>
            <line x1="280" y1="84" x2="280" y2="248" stroke="#DC2626" stroke-width="2.5"/>
            <line x1="280" y1="248" x2="205" y2="248" stroke="#DC2626" stroke-width="2.5"/>
            <text x="255" y="77" fill="#DC2626" font-size="9" font-weight="700">FALSE</text>
            <rect x="115" y="236" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="160" y="252" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">END</text>
          </svg>
        `;
      }
      sel.addEventListener('change', update);
      update();
    }

    // ---------------- TAB 4: NESTED LOOPS (2D GRID VISUALIZER) ----------------
    function renderNested() {
      let rows = 3, cols = 4, stepIdx = 0;
      stage.innerHTML = `
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;align-items:center;margin-bottom:0.8rem;background:#F8FAFC;padding:0.6rem 0.85rem;border-radius:6px;border:1px solid #E2E8F0;">
          <label style="font-weight:700;color:#14304E;">Outer <code>ROWS</code>:
            <select id="lp-ns-r" style="margin-left:4px;padding:3px 7px;border:1.5px solid #1E69AA;border-radius:4px;font-weight:700;">
              <option value="2">2</option><option value="3" selected>3</option><option value="4">4</option>
            </select>
          </label>
          <label style="font-weight:700;color:#14304E;">Inner <code>COLS</code>:
            <select id="lp-ns-c" style="margin-left:4px;padding:3px 7px;border:1.5px solid #1E69AA;border-radius:4px;font-weight:700;">
              <option value="2">2</option><option value="3">3</option><option value="4" selected>4</option><option value="5">5</option>
            </select>
          </label>
          <button type="button" class="sel-tab active" id="lp-ns-step">▶ Next Cell</button>
          <button type="button" class="sel-tab" id="lp-ns-all">⚡ Run All</button>
          <button type="button" class="sel-tab" id="lp-ns-reset">🔄 Reset</button>
        </div>
        <div class="sel-grid">
          <div class="sel-svg-card" id="lp-ns-grid"></div>
          <div>
            <div class="sel-code-card" id="lp-ns-code"></div>
            <div class="sel-note ok" id="lp-ns-note"></div>
          </div>
        </div>
      `;
      function draw() {
        const total = rows * cols;
        const curR = stepIdx > 0 ? Math.floor((stepIdx - 1) / cols) : -1;
        const curC = stepIdx > 0 ? (stepIdx - 1) % cols : -1;
        const lines = [
          `for (int r = 0; r < ${rows}; r++) {        // Outer loop`,
          `    for (int c = 0; c < ${cols}; c++) {    // Inner loop`,
          `        printf("(%d,%d) ", r, c);`,
          `    }`,
          `    printf("\\n");`,
          `}`
        ];
        stage.querySelector('#lp-ns-code').innerHTML = renderCode(lines, stepIdx === 0 ? [0] : (stepIdx <= total ? [0, 1, 2] : [5]));

        let gridHtml = `<div style="font-size:0.84rem;font-weight:700;color:#14304E;margin-bottom:0.5rem;">Total Inner Executions = ${rows} &times; ${cols} = ${total} cells</div>`;
        gridHtml += `<div style="display:inline-grid;grid-template-columns:repeat(${cols}, 54px);gap:6px;">`;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c + 1;
            const isCur = idx === stepIdx;
            const isDone = idx < stepIdx;
            const bg = isCur ? '#22C55E' : (isDone ? '#DCFCE7' : '#F1F5F9');
            const fg = isCur ? '#FFFFFF' : '#14304E';
            const bd = isCur ? '2px solid #14532D' : '1.5px solid #CBD5E1';
            gridHtml += `<div style="padding:8px 4px;border-radius:6px;background:${bg};color:${fg};border:${bd};font-family:Consolas,monospace;font-size:0.8rem;font-weight:700;">(${r},${c})</div>`;
          }
        }
        gridHtml += `</div>`;
        stage.querySelector('#lp-ns-grid').innerHTML = gridHtml;
        stage.querySelector('#lp-ns-note').innerHTML = stepIdx === 0
          ? `Click <strong>▶ Next Cell</strong>: watch how the <strong>inner loop (<code>c</code>)</strong> runs from <code>0</code> to <code>${cols - 1}</code> completely for EVERY single step of the <strong>outer loop (<code>r</code>)</strong>!`
          : `Step <strong>${stepIdx}/${total}</strong>: Outer <code>r = ${curR}</code>, Inner <code>c = ${curC}</code> &rarr; prints <code>(${curR},${curC})</code>.`;
      }
      stage.querySelector('#lp-ns-step').addEventListener('click', () => { if (stepIdx < rows * cols) stepIdx++; else stepIdx = 1; draw(); });
      stage.querySelector('#lp-ns-all').addEventListener('click', () => { stepIdx = rows * cols; draw(); });
      stage.querySelector('#lp-ns-reset').addEventListener('click', () => { stepIdx = 0; draw(); });
      stage.querySelector('#lp-ns-r').addEventListener('change', (e) => { rows = Number(e.target.value); stepIdx = 0; draw(); });
      stage.querySelector('#lp-ns-c').addEventListener('change', (e) => { cols = Number(e.target.value); stepIdx = 0; draw(); });
      draw();
    }

    // ---------------- TAB 5: PRE-INCREMENT (++i) vs POST-INCREMENT (i++) ----------------
    function renderInc() {
      stage.innerHTML = `
        <div style="display:flex;gap:0.8rem;flex-wrap:wrap;align-items:center;margin-bottom:0.85rem;background:#F8FAFC;padding:0.65rem 0.85rem;border-radius:6px;border:1px solid #E2E8F0;">
          <label style="font-weight:700;color:#14304E;">Starting Value <code>i</code>:
            <input type="number" id="lp-inc-val" value="5" min="0" max="50" style="width:72px;margin-left:6px;padding:4px 8px;border:1.5px solid #1E69AA;border-radius:5px;font-weight:700;">
          </label>
          <span style="font-size:0.85rem;color:#475569;">Change <code>i</code> to compare <strong>Pre-Increment</strong> vs <strong>Post-Increment</strong> side by side!</span>
        </div>
        <div class="sel-grid" id="lp-inc-boxes"></div>
      `;
      const inp = stage.querySelector('#lp-inc-val');
      function update() {
        const init = Number(inp.value) || 0;
        const next = init + 1;
        stage.querySelector('#lp-inc-boxes').innerHTML = `
          <div style="background:#F0FDF4;border:2px solid #22C55E;border-radius:8px;padding:0.9rem 1rem;">
            <h4 style="margin:0 0 0.45rem;color:#14532D;">⚡ Pre-Increment: <code>y = ++i;</code></h4>
            <p style="font-size:0.85rem;margin:0 0 0.55rem;color:#14532D;"><strong>"Increment FIRST, then use the NEW value"</strong></p>
            <pre style="background:#18222E;color:#E2E8F0;padding:0.6rem 0.75rem;border-radius:6px;font-family:Consolas,monospace;font-size:0.84rem;">int i = ${init};
int y = ++i;
// Step 1: i becomes ${next}
// Step 2: y gets ${next}</pre>
            <div style="display:flex;gap:0.6rem;margin-top:0.6rem;">
              <div style="flex:1;background:#FFFFFF;border:1.5px solid #86EFAC;border-radius:6px;padding:0.45rem;text-align:center;">
                <div style="font-size:0.74rem;color:#475569;font-weight:700;">Final <code>i</code></div>
                <div style="font-size:1.35rem;font-weight:800;color:#15803D;">${next}</div>
              </div>
              <div style="flex:1;background:#FFFFFF;border:1.5px solid #86EFAC;border-radius:6px;padding:0.45rem;text-align:center;">
                <div style="font-size:0.74rem;color:#475569;font-weight:700;">Final <code>y</code></div>
                <div style="font-size:1.35rem;font-weight:800;color:#15803D;">${next}</div>
              </div>
            </div>
          </div>

          <div style="background:#FFFBEB;border:2px solid #E1AB37;border-radius:8px;padding:0.9rem 1rem;">
            <h4 style="margin:0 0 0.45rem;color:#7A5200;">🕒 Post-Increment: <code>y = i++;</code></h4>
            <p style="font-size:0.85rem;margin:0 0 0.55rem;color:#7A5200;"><strong>"Use the OLD value FIRST, then increment AFTER"</strong></p>
            <pre style="background:#18222E;color:#E2E8F0;padding:0.6rem 0.75rem;border-radius:6px;font-family:Consolas,monospace;font-size:0.84rem;">int i = ${init};
int y = i++;
// Step 1: y gets ${init} (OLD i)
// Step 2: i becomes ${next}</pre>
            <div style="display:flex;gap:0.6rem;margin-top:0.6rem;">
              <div style="flex:1;background:#FFFFFF;border:1.5px solid #FCD34D;border-radius:6px;padding:0.45rem;text-align:center;">
                <div style="font-size:0.74rem;color:#475569;font-weight:700;">Final <code>i</code></div>
                <div style="font-size:1.35rem;font-weight:800;color:#B45309;">${next}</div>
              </div>
              <div style="flex:1;background:#FFFFFF;border:1.5px solid #FCD34D;border-radius:6px;padding:0.45rem;text-align:center;">
                <div style="font-size:0.74rem;color:#475569;font-weight:700;">Final <code>y</code></div>
                <div style="font-size:1.35rem;font-weight:800;color:#B45309;">${init}</div>
              </div>
            </div>
          </div>
        `;
      }
      inp.addEventListener('input', update);
      update();
    }

    // ---------------- TAB 6: PRACTICE CHALLENGE ----------------
    function renderPractice() {
      const bank = [
        {
          q: 'int i = 5;\nint y = i++;\nprintf("%d %d", y, i);',
          ask: 'What is printed? (Post-increment)',
          opts: ['6 6', '5 6', '5 5', '6 5'],
          ans: 1,
          why: 'Post-increment (i++) assigns the OLD value 5 to y FIRST, then increments i to 6 -> prints "5 6".'
        },
        {
          q: 'int i = 5;\nint y = ++i;\nprintf("%d %d", y, i);',
          ask: 'What is printed? (Pre-increment)',
          opts: ['5 6', '6 5', '6 6', '5 5'],
          ans: 2,
          why: 'Pre-increment (++i) increments i to 6 FIRST, then assigns 6 to y -> prints "6 6".'
        },
        {
          q: 'int x = 10;\ndo {\n  printf("RUN ");\n  x++;\n} while (x < 5);',
          ask: 'How many times does this do-while loop print "RUN"?',
          opts: ['0 times', '1 time', '5 times', 'Infinite loop'],
          ans: 1,
          why: 'do-while is a post-test loop: it runs the body ONCE first, then sees 11 < 5 is FALSE and stops.'
        },
        {
          q: 'for (int r = 0; r < 3; r++)\n  for (int c = 0; c < 4; c++)\n    count++;',
          ask: 'If count starts at 0, what is count after this nested loop finishes?',
          opts: ['7', '12', '3', '4'],
          ans: 1,
          why: 'Outer runs 3 times and inner runs 4 times per outer step: 3 x 4 = 12 total executions.'
        }
      ];
      let idx = 0, score = 0;
      function drawQ() {
        const item = bank[idx];
        stage.innerHTML = `
          <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem;">
            <strong style="color:#14304E;">Question ${idx + 1} of ${bank.length}</strong>
            <span style="font-weight:700;color:#1E69AA;">Score: ${score}/${bank.length}</span>
          </div>
          <pre style="background:#18222E;color:#E2E8F0;padding:0.7rem 0.9rem;border-radius:6px;font-family:Consolas,monospace;font-size:0.86rem;overflow-x:auto;margin-bottom:0.65rem;">${escHtml(item.q)}</pre>
          <p style="font-weight:700;color:#14304E;margin-bottom:0.55rem;">${item.ask}</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:0.5rem;">
            ${item.opts.map((o, i) => `<button type="button" class="sel-tab" data-lopt="${i}" style="text-align:left;">${String.fromCharCode(65 + i)}. ${escHtml(o)}</button>`).join('')}
          </div>
          <div id="lp-pr-fb" class="sel-note" style="display:none;"></div>
          <div id="lp-pr-next-wrap" style="margin-top:0.65rem;display:none;">
            <button type="button" class="sel-tab active" id="lp-pr-next">${idx + 1 < bank.length ? 'Next Question &rarr;' : 'Finish &amp; Record Score'}</button>
          </div>
        `;
        stage.querySelectorAll('[data-lopt]').forEach(btn => {
          btn.addEventListener('click', () => {
            const chosen = Number(btn.getAttribute('data-lopt'));
            stage.querySelectorAll('[data-lopt]').forEach(b => b.disabled = true);
            const ok = chosen === item.ans;
            if (ok) score++;
            const fb = stage.querySelector('#lp-pr-fb');
            fb.style.display = 'block';
            fb.className = 'sel-note ' + (ok ? 'ok' : 'err');
            fb.innerHTML = `<strong>${ok ? '✅ Correct!' : '❌ Not quite.'}</strong> ${escHtml(item.why)}`;
            stage.querySelector('#lp-pr-next-wrap').style.display = 'block';
          });
        });
        stage.querySelector('#lp-pr-next').addEventListener('click', () => {
          if (idx + 1 < bank.length) { idx++; drawQ(); }
          else {
            if (typeof DJMTracker !== 'undefined' && DJMTracker.logRecord) {
              DJMTracker.logRecord('Loops & Increment Practice', 4, `${score}/${bank.length}`, 'Topic 4.2 Interactive Loops & ++i/i++ Practice');
            }
            stage.innerHTML = `<div class="sel-note ok"><strong>🎉 Loops &amp; Increment Practice Completed! Score: ${score}/${bank.length} (${Math.round((score / bank.length) * 100)}%)</strong><br>Your score has been logged to your self-study record.</div><button type="button" class="sel-tab active" id="lp-pr-retry" style="margin-top:0.65rem;">🔄 Try Again</button>`;
            stage.querySelector('#lp-pr-retry').addEventListener('click', () => { idx = 0; score = 0; drawQ(); });
          }
        });
      }
      drawQ();
    }

    function openTab(m) {
      tabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-ltab') === m));
      if (m === 'for') renderFor();
      else if (m === 'while') renderWhileOrDo(false);
      else if (m === 'dowhile') renderWhileOrDo(true);
      else if (m === 'nested') renderNested();
      else if (m === 'inc') renderInc();
      else renderPractice();
    }

    tabs.forEach(t => t.addEventListener('click', () => openTab(t.getAttribute('data-ltab'))));
    openTab('for');
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-djj-loops-lab]').forEach(initLoopsLab);
  });
})();
