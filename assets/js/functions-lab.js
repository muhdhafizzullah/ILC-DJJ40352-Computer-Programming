/**
 * Topic 2.1 Interactive C Functions Visual Simulator & Practice Studio
 * Teaches what a function is, its 4-part anatomy, how main() calls & receives
 * return values (with ANSI START/END SVG flowchart), void vs value-returning,
 * where functions are used across Topics 2-5, and a 4-question practice check.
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

  function initFunctionsLab(host) {
    if (!document.getElementById('fn-lab-style')) {
      const st = document.createElement('style');
      st.id = 'fn-lab-style';
      st.textContent = `
        .fn-tab { background:#F8FAFC; color:#14304E; border:1.5px solid #C9DCEB; padding:0.45rem 0.8rem; border-radius:6px; font-weight:700; font-size:0.84rem; cursor:pointer; }
        .fn-tab:hover { background:#EFF6FB; }
        .fn-tab.active { background:#14304E; color:#FFE4A3; border-color:#14304E; }
        .fn-tab.active code { background:rgba(255,255,255,0.16); color:#FFE4A3; }
        .fn-grid { display:grid; grid-template-columns:1fr 1.15fr; gap:1rem; align-items:start; }
        @media (max-width: 820px) { .fn-grid { grid-template-columns:1fr; } }
        .fn-svg-card { background:#F8FBFE; border:1px solid #C9DCEB; border-radius:8px; padding:0.75rem; text-align:center; }
        .fn-code-card { background:#18222E; border-radius:8px; padding:0.65rem 0.35rem; overflow-x:auto; }
        .fn-console { background:#0F172A; color:#86EFAC; font-family:Consolas,monospace; font-size:0.86rem; padding:0.6rem 0.8rem; border-radius:6px; margin-top:0.65rem; border:1px solid #334155; }
        .fn-note { margin-top:0.65rem; padding:0.6rem 0.8rem; border-radius:6px; font-size:0.86rem; line-height:1.45; }
        .fn-note.ok { background:#E8F6EC; color:#14532D; border:1px solid #86EFAC; }
        .fn-note.warn { background:#FFF8E6; color:#7A5200; border:1px solid #E1AB37; }
        .fn-note.err { background:#FEF2F2; color:#991B1B; border:1px solid #FCA5A5; }
      `;
      document.head.appendChild(st);
    }

    host.innerHTML = `
      <div style="background:#FFFFFF;border:1.5px solid #C9DCEB;border-top:4px solid #1E69AA;border-radius:10px;padding:1.15rem 1.25rem;margin:1.15rem 0;box-shadow:0 4px 14px rgba(20,48,78,0.07);">
        <span style="display:inline-block;background:#14304E;color:#FFE4A3;font-size:0.75rem;font-weight:700;padding:2px 9px;border-radius:999px;text-transform:uppercase;">Interactive Visual Studio • Functions Primer</span>
        <h4 style="margin:0.35rem 0 0.65rem;color:#14304E;font-size:1.08rem;">🧩 How C Functions Work: Live Call, Return &amp; Usage Simulator</h4>
        <div style="background:#EFF6FB;border:1px solid #C9DCEB;border-radius:6px;padding:0.6rem 0.85rem;font-size:0.86rem;color:#14304E;margin-bottom:0.9rem;">
          <strong>🎯 Activity Instructions:</strong> Adjust Voltage &amp; Current in Tab 1 and click <strong>▶ Next Step</strong> to watch how <code>main()</code> passes inputs into a function and receives a <code>return</code> value back. Compare <code>void</code> vs value-returning functions in Tab 2, see where functions are used across Topics 2–5 in Tab 3, and try the <strong>🎯 Practice</strong> quiz!
        </div>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.95rem;">
          <button type="button" class="fn-tab active" data-ftab="call">1. Live Function Call</button>
          <button type="button" class="fn-tab" data-ftab="void">2. <code>void</code> vs <code>return</code></button>
          <button type="button" class="fn-tab" data-ftab="where">3. Where We Use Them</button>
          <button type="button" class="fn-tab" data-ftab="practice">🎯 Practice</button>
        </div>
        <div id="fn-stage"></div>
      </div>
    `;

    const stage = host.querySelector('#fn-stage');
    const tabs = host.querySelectorAll('[data-ftab]');

    // ---------------- TAB 1: LIVE FUNCTION CALL ----------------
    function renderCall() {
      let step = 0; // 0=start, 1=call, 2=body, 3=return, 4=print/end
      stage.innerHTML = `
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;align-items:center;margin-bottom:0.8rem;background:#F8FAFC;padding:0.6rem 0.85rem;border-radius:6px;border:1px solid #E2E8F0;">
          <label style="font-weight:700;color:#14304E;">Voltage <code>V</code>:
            <input type="number" id="fn-v" value="12" min="1" max="240" style="width:64px;margin-left:4px;padding:3px 6px;border:1.5px solid #1E69AA;border-radius:4px;font-weight:700;"> V
          </label>
          <label style="font-weight:700;color:#14304E;">Current <code>I</code>:
            <input type="number" id="fn-i" value="2.5" step="0.5" min="0.5" max="20" style="width:64px;margin-left:4px;padding:3px 6px;border:1.5px solid #1E69AA;border-radius:4px;font-weight:700;"> A
          </label>
          <button type="button" class="fn-tab active" id="fn-step">▶ Next Step</button>
          <button type="button" class="fn-tab" id="fn-reset">🔄 Reset</button>
        </div>
        <div class="fn-grid">
          <div class="fn-svg-card" id="fn-svg"></div>
          <div>
            <div class="fn-code-card" id="fn-code"></div>
            <div class="fn-console" id="fn-out"></div>
            <div class="fn-note ok" id="fn-note"></div>
          </div>
        </div>
      `;

      function draw() {
        const V = Number(stage.querySelector('#fn-v').value) || 0;
        const I = Number(stage.querySelector('#fn-i').value) || 0;
        const P = (V * I).toFixed(1);
        const lines = [
          `#include <stdio.h>`,
          ``,
          `double calcPower(double v, double i) { // Function definition`,
          `    double p = v * i;                  // Process inputs`,
          `    return p;                          // Send result back`,
          `}`,
          ``,
          `int main(void) {`,
          `    double power = calcPower(${V}, ${I}); // Function call`,
          `    printf("Power = %.1f W\\n", power);`,
          `    return 0;`,
          `}`
        ];
        const actMap = {
          0: [7],
          1: [8, 2],
          2: [2, 3],
          3: [4, 8],
          4: [9, 10]
        };
        stage.querySelector('#fn-code').innerHTML = renderCode(lines, actMap[step]);
        stage.querySelector('#fn-out').innerHTML = step === 4
          ? `<strong>Program Output:</strong><br>Power = ${P} W`
          : `<strong>Program Output:</strong> (waiting for step 4...)`;

        const notes = [
          `<strong>Step 0 (START in <code>main()</code>):</strong> Every C program always begins execution inside <code>main()</code>.`,
          `<strong>Step 1 (Function Call):</strong> <code>main()</code> pauses and passes arguments <code>(${V}, ${I})</code> into parameters <code>(v, i)</code> of <code>calcPower()</code>.`,
          `<strong>Step 2 (Execute Function Body):</strong> Inside <code>calcPower()</code>, C computes <code>p = ${V} * ${I} = ${P}</code>.`,
          `<strong>Step 3 (Return Value):</strong> <code>return p;</code> sends <code>${P}</code> back to <code>main()</code> and stores it inside <code>power</code>.`,
          `<strong>Step 4 (Resume &amp; END):</strong> <code>main()</code> resumes, prints <code>Power = ${P} W</code>, and finishes cleanly with <code>return 0;</code>.`
        ];
        stage.querySelector('#fn-note').innerHTML = notes[step];

        const c = (s) => step === s ? '#DCFCE7' : '#F8FAFC';
        const b = (s) => step === s ? '#15803D' : '#CBD5E1';
        stage.querySelector('#fn-svg').innerHTML = `
          <svg viewBox="0 0 320 278" width="100%" style="max-width:320px;height:auto;">
            <!-- START Terminator -->
            <rect x="35" y="4" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="80" y="20" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">START (main)</text>
            <line x1="80" y1="28" x2="80" y2="52" stroke="#14304E" stroke-width="2"/>
            <!-- Call Box in main -->
            <rect x="14" y="52" width="132" height="36" rx="5" fill="${c(1)}" stroke="${b(1)}" stroke-width="2.2"/>
            <text x="80" y="68" fill="#14304E" font-size="9.5" font-weight="700" text-anchor="middle">Call calcPower</text>
            <text x="80" y="81" fill="#1E69AA" font-size="9" font-weight="700" text-anchor="middle">args: (${V}, ${I})</text>
            <!-- Jump arrow to Function Sub-Module -->
            <line x1="146" y1="70" x2="182" y2="70" stroke="${step === 1 || step === 2 ? '#15803D' : '#1E69AA'}" stroke-width="2.5"/>
            <text x="164" y="63" fill="#1E69AA" font-size="8.5" font-weight="700" text-anchor="middle">Pass</text>
            <!-- Sub-Module Box -->
            <rect x="182" y="42" width="128" height="114" rx="8" fill="${step === 2 || step === 3 ? '#F0FDF4' : '#F8FAFC'}" stroke="${step === 2 || step === 3 ? '#15803D' : '#94A3B8'}" stroke-width="2" stroke-dasharray="4 2"/>
            <text x="246" y="60" fill="#14304E" font-size="9.8" font-weight="800" text-anchor="middle">calcPower(v, i)</text>
            <rect x="192" y="70" width="108" height="32" rx="4" fill="${c(2)}" stroke="${b(2)}" stroke-width="1.8"/>
            <text x="246" y="90" fill="#14304E" font-size="9.5" font-weight="700" text-anchor="middle">p = ${V} * ${I} = ${P}</text>
            <rect x="192" y="112" width="108" height="30" rx="4" fill="${c(3)}" stroke="${b(3)}" stroke-width="1.8"/>
            <text x="246" y="131" fill="#14304E" font-size="9.5" font-weight="700" text-anchor="middle">return ${P}</text>
            <!-- Return arrow back to main -->
            <line x1="182" y1="127" x2="80" y2="127" stroke="${step === 3 ? '#15803D' : '#D97706'}" stroke-width="2.5"/>
            <line x1="80" y1="127" x2="80" y2="174" stroke="${step === 3 || step === 4 ? '#15803D' : '#14304E'}" stroke-width="2"/>
            <text x="132" y="121" fill="#B45309" font-size="8.5" font-weight="700" text-anchor="middle">Return ${P}</text>
            <!-- Print Output in main -->
            <rect x="14" y="174" width="132" height="34" rx="5" fill="${c(4)}" stroke="${b(4)}" stroke-width="2.2"/>
            <text x="80" y="195" fill="#14304E" font-size="9.5" font-weight="700" text-anchor="middle">Print: ${P} W</text>
            <line x1="80" y1="208" x2="80" y2="238" stroke="#14304E" stroke-width="2"/>
            <!-- END Terminator -->
            <rect x="35" y="238" width="90" height="24" rx="12" fill="#14304E"/>
            <text x="80" y="254" fill="#FFE4A3" font-size="10.5" font-weight="800" text-anchor="middle">END</text>
          </svg>
        `;
      }

      stage.querySelector('#fn-step').addEventListener('click', () => { step = (step + 1) % 5; draw(); });
      stage.querySelector('#fn-reset').addEventListener('click', () => { step = 0; draw(); });
      stage.querySelector('#fn-v').addEventListener('input', draw);
      stage.querySelector('#fn-i').addEventListener('input', draw);
      draw();
    }

    // ---------------- TAB 2: VOID VS VALUE-RETURNING ----------------
    function renderVoidVsReturn() {
      stage.innerHTML = `
        <div class="fn-grid">
          <div style="background:#FFFBEB;border:2px solid #E1AB37;border-radius:8px;padding:0.9rem 1rem;">
            <h4 style="margin:0 0 0.4rem;color:#7A5200;">📢 <code>void</code> Function (Action Only)</h4>
            <p style="font-size:0.85rem;margin:0 0 0.55rem;color:#7A5200;">Performs an action (like printing a menu or turning on an LED) and <strong>returns NO value</strong>.</p>
            <pre style="background:#18222E;color:#E2E8F0;padding:0.65rem 0.75rem;border-radius:6px;font-family:Consolas,monospace;font-size:0.83rem;">void showAlert(double temp) {
    printf("ALERT: %.1f C!\\n", temp);
}

int main(void) {
    showAlert(85.0); // Standalone call
    return 0;
}</pre>
            <div class="fn-note warn" style="margin-top:0.55rem;"><strong>Rule:</strong> Cannot do <code>int x = showAlert(85.0);</code> because <code>void</code> produces nothing!</div>
          </div>

          <div style="background:#F0FDF4;border:2px solid #22C55E;border-radius:8px;padding:0.9rem 1rem;">
            <h4 style="margin:0 0 0.4rem;color:#14532D;">🧮 Value-Returning Function (Computes Result)</h4>
            <p style="font-size:0.85rem;margin:0 0 0.55rem;color:#14532D;">Calculates an answer and sends it back with <strong><code>return</code></strong> so <code>main()</code> can store or print it.</p>
            <pre style="background:#18222E;color:#E2E8F0;padding:0.65rem 0.75rem;border-radius:6px;font-family:Consolas,monospace;font-size:0.83rem;">double toFahrenheit(double c) {
    return (c * 9.0 / 5.0) + 32.0;
}

int main(void) {
    double f = toFahrenheit(30.0);
    printf("%.1f F\\n", f); // 86.0 F
    return 0;
}</pre>
            <div class="fn-note ok" style="margin-top:0.55rem;"><strong>Rule:</strong> Return type (<code>double</code>) must match the value returned!</div>
          </div>
        </div>
      `;
    }

    // ---------------- TAB 3: WHERE WE USE FUNCTIONS ----------------
    function renderWhere() {
      stage.innerHTML = `
        <div class="table-wrap">
          <table class="notes-table">
            <thead>
              <tr><th>Course Topic</th><th>Function Example</th><th>Type</th><th>Why We Use It Here</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Topic 2 (C Fundamentals)</strong></td><td><code>int main(void)</code></td><td>Entry-point Function</td><td>Every C program starts here and ends with <code>return 0;</code>.</td></tr>
              <tr><td><strong>Topic 3 (Input / Output)</strong></td><td><code>printf()</code>, <code>scanf()</code>, <code>fopen()</code></td><td>Predefined Library (<code>&lt;stdio.h&gt;</code>)</td><td>Ready-made tested functions so you don't reinvent screen or file I/O.</td></tr>
              <tr><td><strong>Topic 4 (Control &amp; Arrays)</strong></td><td><code>double calcAvg(int arr[], int n)</code></td><td>User-Defined Function</td><td>Avoids copying the same loop 5 times; write once, call anywhere!</td></tr>
              <tr><td><strong>Topic 5 (IoT &amp; Arduino)</strong></td><td><code>setup()</code>, <code>loop()</code>, <code>handleRoot()</code></td><td>Arduino / NodeMCU Functions</td><td>Separates hardware setup, repeating sensor checks, and web server routes cleanly.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="fn-note ok" style="margin-top:0.75rem;">
          <strong>Want to master Functions &amp; Pointers deeper?</strong> Explore <a href="bonus-functions.html" style="font-weight:700;color:#14304E;">Bonus Reference: Functions &amp; Pointers &rarr;</a> (includes Call-by-Value vs. Pass-by-Pointer memory visualizer!).
        </div>
      `;
    }

    // ---------------- TAB 4: PRACTICE ----------------
    function renderPractice() {
      const bank = [
        {
          q: 'double calcArea(double w, double h) {\n    return w * h;\n}',
          ask: 'What is the return type of calcArea()?',
          opts: ['void', 'int', 'double', 'w * h'],
          ans: 2,
          why: 'The keyword before the function name ("double") declares the data type returned to the caller.'
        },
        {
          q: 'int add(int a, int b) { return a + b; }\nint ans = add(4, 9);',
          ask: 'In add(4, 9), what are 4 and 9 called?',
          opts: ['Arguments passed to parameters a and b', 'Header files', 'Loop counters', 'Return types'],
          ans: 0,
          why: 'Values supplied in the function call (4, 9) are arguments; variables in the function header (a, b) are parameters.'
        },
        {
          q: 'void printHeader(void) {\n    printf("=== PMM LAB ===\\n");\n}',
          ask: 'Which statement calls printHeader() correctly inside main()?',
          opts: ['int x = printHeader();', 'printHeader();', 'return printHeader();', 'printf(printHeader());'],
          ans: 1,
          why: 'A void function returns no value, so it must be called as a standalone statement: printHeader();.'
        },
        {
          q: 'printf("Hello");  // from <stdio.h>',
          ask: 'Is printf() a Predefined (Library) function or a User-Defined function?',
          opts: ['Predefined (Library) function', 'User-Defined function', 'A loop statement', 'A preprocessor macro'],
          ans: 0,
          why: 'printf() is built into the C standard library (<stdio.h>), so you simply #include the header and call it.'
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
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.5rem;">
            ${item.opts.map((o, i) => `<button type="button" class="fn-tab" data-fopt="${i}" style="text-align:left;">${String.fromCharCode(65 + i)}. ${escHtml(o)}</button>`).join('')}
          </div>
          <div id="fn-pr-fb" class="fn-note" style="display:none;"></div>
          <div id="fn-pr-next-wrap" style="margin-top:0.65rem;display:none;">
            <button type="button" class="fn-tab active" id="fn-pr-next">${idx + 1 < bank.length ? 'Next Question &rarr;' : 'Finish &amp; Record Score'}</button>
          </div>
        `;
        stage.querySelectorAll('[data-fopt]').forEach(btn => {
          btn.addEventListener('click', () => {
            const chosen = Number(btn.getAttribute('data-fopt'));
            stage.querySelectorAll('[data-fopt]').forEach(b => b.disabled = true);
            const ok = chosen === item.ans;
            if (ok) score++;
            const fb = stage.querySelector('#fn-pr-fb');
            fb.style.display = 'block';
            fb.className = 'fn-note ' + (ok ? 'ok' : 'err');
            fb.innerHTML = `<strong>${ok ? '✅ Correct!' : '❌ Not quite.'}</strong> ${escHtml(item.why)}`;
            stage.querySelector('#fn-pr-next-wrap').style.display = 'block';
          });
        });
        stage.querySelector('#fn-pr-next').addEventListener('click', () => {
          if (idx + 1 < bank.length) { idx++; drawQ(); }
          else {
            if (typeof DJMTracker !== 'undefined' && DJMTracker.logRecord) {
              DJMTracker.logRecord('Functions Practice', 2, `${score}/${bank.length}`, 'Topic 2.1 Interactive Functions Primer Practice');
            }
            stage.innerHTML = `<div class="fn-note ok"><strong>🎉 Functions Practice Completed! Score: ${score}/${bank.length} (${Math.round((score / bank.length) * 100)}%)</strong><br>Your score has been logged to your self-study record.</div><button type="button" class="fn-tab active" id="fn-pr-retry" style="margin-top:0.65rem;">🔄 Try Again</button>`;
            stage.querySelector('#fn-pr-retry').addEventListener('click', () => { idx = 0; score = 0; drawQ(); });
          }
        });
      }
      drawQ();
    }

    function openTab(m) {
      tabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-ftab') === m));
      if (m === 'call') renderCall();
      else if (m === 'void') renderVoidVsReturn();
      else if (m === 'where') renderWhere();
      else renderPractice();
    }

    tabs.forEach(t => t.addEventListener('click', () => openTab(t.getAttribute('data-ftab'))));
    openTab('call');
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-djj-functions-lab]').forEach(initFunctionsLab);
  });
})();
