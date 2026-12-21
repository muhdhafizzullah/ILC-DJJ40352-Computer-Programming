/**
 * Topic 4.3 & 4.4 Interactive Array Memory, Indexing, Loop & 2D Array Visual Studio
 * - Tab 1: Visualize 1D Array Indexes, RAM Addresses, Store (arr[i]=val) & Retrieve (arr[i]) + Out-of-Bounds Trap
 * - Tab 2: Array Size (sizeof) & Live Array Loop (for i = 0; i < N; i++) Sum/Avg/Max Tracer
 * - Tab 3: Multi-Dimensional (2D) Array Grid + Row-Major RAM Visualizer
 * - Tab 4: Real-World Engineering Applications of Arrays
 * - Tab 5: Quick Array Practice Challenge (logged to DJMTracker)
 */
(function () {
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function initArraysLab(host) {
    host.innerHTML = `
      <div style="background:#FFFFFF;border:1.5px solid #C9DCEB;border-top:4px solid #1E69AA;border-radius:10px;padding:1.15rem 1.25rem;margin:1.15rem 0;box-shadow:0 4px 14px rgba(20,48,78,0.07);">
        <span style="display:inline-block;background:#14304E;color:#FFE4A3;font-size:0.75rem;font-weight:700;padding:2px 9px;border-radius:999px;text-transform:uppercase;">Interactive Visual Studio • Topic 4.3 &amp; 4.4</span>
        <h4 style="margin:0.35rem 0 0.65rem;color:#14304E;font-size:1.08rem;">📦 Array Indexes, Memory Storage, Array Loops &amp; 2D Array Visualizer</h4>
        <div style="background:#EFF6FB;border:1px solid #C9DCEB;border-radius:6px;padding:0.6rem 0.85rem;font-size:0.86rem;color:#14304E;margin-bottom:0.9rem;">
          <strong>🎯 Activity Instructions:</strong> Click any memory box in Tab 1 to read or store a new value at <code>temp[index]</code> (try index <code>5</code> to see the Out-of-Bounds trap!). Step through an <strong>Array Loop</strong> in Tab 2, click any cell in a <strong>2D Array</strong> in Tab 3, see real engineering uses in Tab 4, and test yourself in <strong>🎯 Practice</strong>!
        </div>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.95rem;">
          <button type="button" class="sel-tab active" data-atab="idx">1. Indexes &amp; Store/Read</button>
          <button type="button" class="sel-tab" data-atab="loop">2. Array Size &amp; Loop</button>
          <button type="button" class="sel-tab" data-atab="dim2">3. 2D Multi-Dim Array</button>
          <button type="button" class="sel-tab" data-atab="real">4. Real-World Uses</button>
          <button type="button" class="sel-tab" data-atab="practice">🎯 Practice</button>
        </div>
        <div id="arr-stage"></div>
      </div>
    `;

    const stage = host.querySelector('#arr-stage');
    const tabs = host.querySelectorAll('[data-atab]');

    // ---------------- TAB 1: VISUALIZE ARRAY INDEXES + STORE / RETRIEVE ----------------
    let arrData = [61, 64, 70, 68, 66];
    let selectedIdx = 2;

    function renderIndexTab() {
      stage.innerHTML = `
        <div style="margin-bottom:0.85rem;">
          <div style="font-family:Consolas,monospace;font-size:0.9rem;font-weight:700;color:#14304E;margin-bottom:0.5rem;">
            int temp[5] = { ${arrData.join(', ')} }; &nbsp;<span style="color:#475569;font-weight:600;">(Size = 5 elements &times; 4 bytes = 20 bytes in contiguous RAM)</span>
          </div>
          <div id="arr-slots" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(108px,1fr));gap:0.55rem;"></div>
        </div>

        <div class="sel-grid">
          <div style="background:#F8FAFC;border:1px solid #C9DCEB;border-radius:8px;padding:0.85rem;">
            <strong style="color:#14304E;font-size:0.9rem;">🛠️ Store or Retrieve an Element</strong>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.55rem;align-items:center;">
              <label style="font-size:0.84rem;font-weight:700;">Index <code>i</code>:
                <input type="number" id="arr-inp-idx" value="${selectedIdx}" min="-1" max="6" style="width:58px;padding:4px 6px;border:1.5px solid #1E69AA;border-radius:4px;font-weight:700;">
              </label>
              <label style="font-size:0.84rem;font-weight:700;">New Value:
                <input type="number" id="arr-inp-val" value="${arrData[selectedIdx] ?? 75}" min="0" max="150" style="width:68px;padding:4px 6px;border:1.5px solid #1E69AA;border-radius:4px;font-weight:700;">
              </label>
            </div>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:0.65rem;">
              <button type="button" class="sel-tab active" id="arr-btn-read">📖 Read temp[i]</button>
              <button type="button" class="sel-tab" id="arr-btn-write">💾 Store temp[i] = val</button>
              <button type="button" class="sel-tab" id="arr-btn-oob" style="border-color:#EF4444;color:#991B1B;">💥 Test temp[5]</button>
            </div>
          </div>
          <div>
            <div class="sel-code-card" id="arr-code"></div>
            <div class="sel-note" id="arr-feedback"></div>
          </div>
        </div>
      `;

      function drawSlots(hlIdx, isOob) {
        const slots = stage.querySelector('#arr-slots');
        slots.innerHTML = arrData.map((val, idx) => {
          const active = !isOob && idx === hlIdx;
          const addr = '0x' + (0x1000 + idx * 4).toString(16).toUpperCase();
          return `
            <button type="button" data-slot="${idx}" style="cursor:pointer;text-align:center;padding:0.6rem 0.4rem;border-radius:8px;background:${active ? '#DCFCE7' : '#FFFFFF'};border:${active ? '2.5px solid #15803D' : '1.5px solid #94A3B8'};">
              <div style="font-family:Consolas,monospace;font-size:0.78rem;font-weight:800;color:#1E69AA;">temp[${idx}]</div>
              <div style="font-size:1.35rem;font-weight:800;color:#14304E;margin:0.15rem 0;">${val}</div>
              <div style="font-size:0.72rem;color:#64748B;font-family:Consolas,monospace;">RAM: ${addr}</div>
            </button>
          `;
        }).join('');
        slots.querySelectorAll('[data-slot]').forEach(btn => {
          btn.addEventListener('click', () => {
            selectedIdx = Number(btn.getAttribute('data-slot'));
            stage.querySelector('#arr-inp-idx').value = selectedIdx;
            stage.querySelector('#arr-inp-val').value = arrData[selectedIdx];
            doRead(selectedIdx);
          });
        });
      }

      function doRead(idx) {
        const fb = stage.querySelector('#arr-feedback');
        const code = stage.querySelector('#arr-code');
        if (idx < 0 || idx >= arrData.length) {
          drawSlots(-1, true);
          code.innerHTML = `<div style="padding:4px 8px;color:#FECACA;font-family:Consolas,monospace;font-size:0.85rem;">printf("%d", temp[${idx}]);  // ❌ INVALID INDEX!</div>`;
          fb.className = 'sel-note err';
          fb.innerHTML = `<strong>💥 OUT-OF-BOUNDS ERROR!</strong> Array <code>temp[5]</code> only has valid indexes <strong>0 to 4</strong> (<code>0 .. size - 1</code>). Accessing <code>temp[${idx}]</code> reads garbage RAM or crashes your program!`;
          return;
        }
        selectedIdx = idx;
        drawSlots(idx, false);
        const addr = '0x' + (0x1000 + idx * 4).toString(16).toUpperCase();
        code.innerHTML = `<div style="padding:4px 8px;color:#FFFFFF;font-family:Consolas,monospace;font-size:0.85rem;">int reading = temp[${idx}];  // Retrieves ${arrData[idx]}<br>printf("temp[%d] = %d\\n", ${idx}, reading);</div>`;
        fb.className = 'sel-note ok';
        fb.innerHTML = `<strong>📖 Retrieved Element #${idx + 1}:</strong> <code>temp[${idx}]</code> returns <strong>${arrData[idx]}</strong> directly from RAM address <code>${addr}</code> in O(1) instant time!`;
      }

      function doWrite(idx, val) {
        const fb = stage.querySelector('#arr-feedback');
        const code = stage.querySelector('#arr-code');
        if (idx < 0 || idx >= arrData.length) {
          drawSlots(-1, true);
          code.innerHTML = `<div style="padding:4px 8px;color:#FECACA;font-family:Consolas,monospace;font-size:0.85rem;">temp[${idx}] = ${val};  // ❌ MEMORY CORRUPTION!</div>`;
          fb.className = 'sel-note err';
          fb.innerHTML = `<strong>💥 BUFFER OVERFLOW!</strong> Writing to <code>temp[${idx}]</code> overwrites unrelated memory outside the array (valid indexes: <strong>0 to 4</strong>).`;
          return;
        }
        arrData[idx] = val;
        selectedIdx = idx;
        drawSlots(idx, false);
        code.innerHTML = `<div style="padding:4px 8px;color:#86EFAC;font-family:Consolas,monospace;font-size:0.85rem;">temp[${idx}] = ${val};  // Overwrites index ${idx} in RAM</div>`;
        fb.className = 'sel-note ok';
        fb.innerHTML = `<strong>💾 Stored!</strong> Updated <code>temp[${idx}]</code> to <strong>${val}</strong>. Notice all other elements stay untouched.`;
      }

      stage.querySelector('#arr-btn-read').addEventListener('click', () => doRead(Number(stage.querySelector('#arr-inp-idx').value)));
      stage.querySelector('#arr-btn-write').addEventListener('click', () => doWrite(Number(stage.querySelector('#arr-inp-idx').value), Number(stage.querySelector('#arr-inp-val').value) || 0));
      stage.querySelector('#arr-btn-oob').addEventListener('click', () => { stage.querySelector('#arr-inp-idx').value = 5; doRead(5); });
      doRead(selectedIdx);
    }

    // ---------------- TAB 2: ARRAY SIZE & ARRAY LOOP ----------------
    function renderLoopTab() {
      let step = -1;
      stage.innerHTML = `
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;margin-bottom:0.8rem;background:#F8FAFC;padding:0.6rem 0.85rem;border-radius:6px;border:1px solid #E2E8F0;">
          <button type="button" class="sel-tab active" id="al-step">▶ Next Iteration (<code>i++</code>)</button>
          <button type="button" class="sel-tab" id="al-all">⚡ Run Full Loop</button>
          <button type="button" class="sel-tab" id="al-reset">🔄 Reset</button>
          <span id="al-size-pill" style="font-family:Consolas,monospace;font-size:0.83rem;font-weight:700;color:#14304E;">n = sizeof(temp)/sizeof(temp[0]) = 5</span>
        </div>
        <div id="al-slots" style="display:grid;grid-template-columns:repeat(5,1fr);gap:0.5rem;margin-bottom:0.8rem;"></div>
        <div class="sel-grid">
          <div class="sel-code-card" id="al-code"></div>
          <div>
            <div class="sel-console" id="al-out"></div>
            <div class="sel-note ok" id="al-note"></div>
          </div>
        </div>
      `;

      function draw() {
        let sum = 0, maxV = arrData[0];
        for (let k = 0; k <= Math.min(step, arrData.length - 1); k++) {
          sum += arrData[k];
          if (arrData[k] > maxV) maxV = arrData[k];
        }
        const done = step >= arrData.length;
        stage.querySelector('#al-slots').innerHTML = arrData.map((v, i) => {
          const isCur = i === step;
          const visited = i < step;
          const bg = isCur ? '#22C55E' : (visited ? '#DCFCE7' : '#F1F5F9');
          const fg = isCur ? '#FFFFFF' : '#14304E';
          return `<div style="text-align:center;padding:0.55rem 0.3rem;border-radius:6px;background:${bg};color:${fg};border:1.5px solid #94A3B8;font-family:Consolas,monospace;">
            <div style="font-size:0.75rem;font-weight:700;">[${i}]</div>
            <div style="font-size:1.15rem;font-weight:800;">${v}</div>
          </div>`;
        }).join('');

        stage.querySelector('#al-code').innerHTML = `<pre style="margin:0;padding:0.5rem 0.7rem;color:#D6E2F0;font-family:Consolas,monospace;font-size:0.83rem;line-height:1.5;">int n = sizeof(temp) / sizeof(temp[0]); // 5
int sum = 0, max = temp[0];
for (int i = 0; i &lt; n; i++) {
    sum += temp[i];
    if (temp[i] &gt; max) max = temp[i];
}
double avg = (double)sum / n;</pre>`;

        stage.querySelector('#al-out').innerHTML = step < 0
          ? `<strong>Loop ready.</strong> Click <em>▶ Next Iteration</em> to scan index <code>0 &rarr; 4</code>.`
          : `<strong>i = ${Math.min(step, 4)}</strong> | Running Sum = <strong>${sum}</strong> | Current Max = <strong>${maxV}</strong>${done ? `<br>✅ Final Average = <strong>${(sum / arrData.length).toFixed(1)} &deg;C</strong>` : ''}`;

        stage.querySelector('#al-note').innerHTML = `<strong>Why Loops + Arrays Always Pair Together:</strong> Instead of writing <code>temp[0] + temp[1] + temp[2] + ...</code> manually, one <code>for (int i = 0; i &lt; n; i++)</code> loop handles 5 sensors (or even 5,000 sensors) with the exact same 4 lines of code!`;
      }

      stage.querySelector('#al-step').addEventListener('click', () => { step = step < arrData.length ? step + 1 : 0; draw(); });
      stage.querySelector('#al-all').addEventListener('click', () => { step = arrData.length; draw(); });
      stage.querySelector('#al-reset').addEventListener('click', () => { step = -1; draw(); });
      draw();
    }

    // ---------------- TAB 3: 2D MULTI-DIMENSIONAL ARRAY ----------------
    function render2DTab() {
      const mat = [
        [30, 32, 31],
        [28, 29, 30]
      ];
      let selR = 1, selC = 2;
      stage.innerHTML = `
        <div style="font-family:Consolas,monospace;font-size:0.88rem;font-weight:700;color:#14304E;margin-bottom:0.65rem;">
          int temp[2][3] = { {30, 32, 31}, {28, 29, 30} }; &nbsp;<span style="color:#475569;">(2 Rows &times; 3 Columns = 6 elements)</span>
        </div>
        <div class="sel-grid">
          <div style="background:#F8FBFE;border:1px solid #C9DCEB;border-radius:8px;padding:0.85rem;">
            <strong style="color:#14304E;font-size:0.88rem;">Click any cell in the 2D Table:</strong>
            <div id="a2d-grid" style="margin-top:0.6rem;"></div>
          </div>
          <div>
            <div class="sel-code-card" id="a2d-code"></div>
            <div style="margin-top:0.65rem;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:6px;padding:0.65rem;">
              <div style="font-size:0.78rem;font-weight:700;color:#14304E;margin-bottom:0.35rem;">Actual Row-Major RAM Layout (Contiguous):</div>
              <div id="a2d-ram" style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;"></div>
            </div>
            <div class="sel-note ok" id="a2d-note"></div>
          </div>
        </div>
      `;

      function draw() {
        let html = `<table class="notes-table" style="margin:0;text-align:center;"><thead><tr><th>Row \\ Col</th><th>Col 0</th><th>Col 1</th><th>Col 2</th></tr></thead><tbody>`;
        for (let r = 0; r < 2; r++) {
          html += `<tr><td><strong>Row ${r}</strong></td>`;
          for (let c = 0; c < 3; c++) {
            const on = r === selR && c === selC;
            html += `<td style="padding:4px;"><button type="button" data-rc="${r},${c}" style="width:100%;padding:8px 4px;border-radius:6px;cursor:pointer;font-family:Consolas,monospace;font-weight:800;background:${on ? '#22C55E' : '#EFF6FB'};color:${on ? '#FFFFFF' : '#14304E'};border:${on ? '2px solid #14532D' : '1px solid #C9DCEB'};">${mat[r][c]}<div style="font-size:0.7rem;font-weight:600;">[${r}][${c}]</div></button></td>`;
          }
          html += `</tr>`;
        }
        html += `</tbody></table>`;
        stage.querySelector('#a2d-grid').innerHTML = html;
        stage.querySelectorAll('[data-rc]').forEach(btn => {
          btn.addEventListener('click', () => {
            const [r, c] = btn.getAttribute('data-rc').split(',').map(Number);
            selR = r; selC = c; draw();
          });
        });

        const flatIdx = selR * 3 + selC;
        stage.querySelector('#a2d-ram').innerHTML = [0, 1, 2, 3, 4, 5].map(k => {
          const r = Math.floor(k / 3), c = k % 3;
          const on = k === flatIdx;
          return `<div style="text-align:center;padding:4px 2px;border-radius:4px;font-family:Consolas,monospace;font-size:0.72rem;background:${on ? '#22C55E' : '#FFFFFF'};color:${on ? '#FFFFFF' : '#14304E'};border:1px solid #94A3B8;"><strong>${mat[r][c]}</strong><div>[${r}][${c}]</div></div>`;
        }).join('');

        stage.querySelector('#a2d-code').innerHTML = `<div style="padding:6px 8px;color:#86EFAC;font-family:Consolas,monospace;font-size:0.85rem;">printf("Workshop %d, Shift %d = %d C\\n", ${selR}, ${selC}, temp[${selR}][${selC}]);<br>// Prints: Workshop ${selR}, Shift ${selC} = ${mat[selR][selC]} C</div>`;
        stage.querySelector('#a2d-note').innerHTML = `<strong>2D Lookup:</strong> First bracket <code>[${selR}]</code> selects the <strong>Row</strong>; second bracket <code>[${selC}]</code> selects the <strong>Column</strong>. In RAM, C stores Row 0 completely, followed immediately by Row 1 (<em>Row-Major Order</em>).`;
      }
      draw();
    }

    // ---------------- TAB 4: REAL-WORLD ENGINEERING APPLICATIONS ----------------
    function renderRealWorld() {
      stage.innerHTML = `
        <div class="table-wrap">
          <table class="notes-table">
            <thead>
              <tr><th>Real-World Engineering Application</th><th>Array Type Used</th><th>How It Works</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Arduino / ESP32 Sensor Filtering</strong></td><td>1D Array (<code>float readings[10]</code>)</td><td>Stores the last 10 temperature or ultrasonic samples to compute a smooth moving average and reject electrical noise.</td></tr>
              <tr><td><strong>Lookup Tables (Calibration / PWM)</strong></td><td>1D Constant Array (<code>const int pwm[5]</code>)</td><td>Maps fan speed levels 0–4 directly to PWM duty cycles <code>{0, 64, 128, 192, 255}</code> in O(1) instant lookup.</td></tr>
              <tr><td><strong>CNC Coordinates &amp; Workshop Logs</strong></td><td>2D Array (<code>double coord[4][3]</code>)</td><td>Stores multiple waypoints with <code>(X, Y, Z)</code> positions or multi-workshop temperature shifts in rows &times; columns.</td></tr>
              <tr><td><strong>Thermal Cameras &amp; Digital Images</strong></td><td>2D / 3D Array (<code>uint8_t img[H][W][3]</code>)</td><td>Every pixel's Red, Green, Blue intensity or thermal temperature is stored in a 2D/3D grid.</td></tr>
              <tr><td><strong>Text / Serial Messages in C</strong></td><td>1D <code>char</code> Array (<code>char msg[16]</code>)</td><td>C strings are arrays of characters ending with null terminator <code>'\\0'</code> (e.g. LCD display text).</td></tr>
            </tbody>
          </table>
        </div>
      `;
    }

    // ---------------- TAB 5: PRACTICE CHALLENGE ----------------
    function renderPractice() {
      const bank = [
        {
          q: 'int marks[5] = {45, 72, 88, 60, 91};',
          ask: 'What value is returned by marks[3]?',
          opts: ['88', '60', '72', '91'],
          ans: 1,
          why: 'Arrays are zero-indexed: marks[0]=45, marks[1]=72, marks[2]=88, marks[3]=60, marks[4]=91.'
        },
        {
          q: 'int sensors[8];',
          ask: 'What is the valid index range for sensors[8]?',
          opts: ['1 to 8', '0 to 8', '0 to 7', '1 to 7'],
          ans: 2,
          why: 'An array of size N always has valid indexes 0 through N - 1 (0 to 7). sensors[8] is out-of-bounds!'
        },
        {
          q: 'int grid[2][3] = { {10, 20, 30}, {40, 50, 60} };',
          ask: 'What is the value of grid[1][0]?',
          opts: ['10', '20', '40', '50'],
          ans: 2,
          why: 'Row index 1 is the second row {40, 50, 60}, and Column index 0 is its first element -> 40.'
        },
        {
          q: 'int data[4] = {2, 4, 6, 8};\nint n = sizeof(data) / sizeof(data[0]);',
          ask: 'What is the value of n?',
          opts: ['16', '4', '8', '2'],
          ans: 1,
          why: 'sizeof(data) is total bytes (16) divided by sizeof(data[0]) (4 bytes per int) = 4 elements.'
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
            ${item.opts.map((o, i) => `<button type="button" class="sel-tab" data-aopt="${i}" style="text-align:left;">${String.fromCharCode(65 + i)}. ${escHtml(o)}</button>`).join('')}
          </div>
          <div id="arr-pr-fb" class="sel-note" style="display:none;"></div>
          <div id="arr-pr-next-wrap" style="margin-top:0.65rem;display:none;">
            <button type="button" class="sel-tab active" id="arr-pr-next">${idx + 1 < bank.length ? 'Next Question &rarr;' : 'Finish &amp; Record Score'}</button>
          </div>
        `;
        stage.querySelectorAll('[data-aopt]').forEach(btn => {
          btn.addEventListener('click', () => {
            const chosen = Number(btn.getAttribute('data-aopt'));
            stage.querySelectorAll('[data-aopt]').forEach(b => b.disabled = true);
            const ok = chosen === item.ans;
            if (ok) score++;
            const fb = stage.querySelector('#arr-pr-fb');
            fb.style.display = 'block';
            fb.className = 'sel-note ' + (ok ? 'ok' : 'err');
            fb.innerHTML = `<strong>${ok ? '✅ Correct!' : '❌ Not quite.'}</strong> ${escHtml(item.why)}`;
            stage.querySelector('#arr-pr-next-wrap').style.display = 'block';
          });
        });
        stage.querySelector('#arr-pr-next').addEventListener('click', () => {
          if (idx + 1 < bank.length) { idx++; drawQ(); }
          else {
            if (typeof DJMTracker !== 'undefined' && DJMTracker.logRecord) {
              DJMTracker.logRecord('Arrays Practice', 4, `${score}/${bank.length}`, 'Topic 4.3/4.4 Interactive Arrays Practice');
            }
            stage.innerHTML = `<div class="sel-note ok"><strong>🎉 Arrays Practice Completed! Score: ${score}/${bank.length} (${Math.round((score / bank.length) * 100)}%)</strong><br>Your score has been logged to your self-study record.</div><button type="button" class="sel-tab active" id="arr-pr-retry" style="margin-top:0.65rem;">🔄 Try Again</button>`;
            stage.querySelector('#arr-pr-retry').addEventListener('click', () => { idx = 0; score = 0; drawQ(); });
          }
        });
      }
      drawQ();
    }

    function openTab(m) {
      tabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-atab') === m));
      if (m === 'idx') renderIndexTab();
      else if (m === 'loop') renderLoopTab();
      else if (m === 'dim2') render2DTab();
      else if (m === 'real') renderRealWorld();
      else renderPractice();
    }

    tabs.forEach(t => t.addEventListener('click', () => openTab(t.getAttribute('data-atab'))));
    openTab('idx');
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-djj-arrays-lab]').forEach(initArraysLab);
  });
})();
