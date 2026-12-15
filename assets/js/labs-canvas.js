/**
 * Interactive Visual HTML5 Canvas Labs for DJJ40352 – C Programming (Topics 1–6)
 * Includes real-time "Why Doesn't This Work?" engineering & safety fault diagnostics.
 */
(function () {
  function labTopicBadge(fallback) {
    try {
      const p = (window.location.pathname.split('/').pop() || '').toLowerCase();
      if (p === 'bonus-functions.html') return 'Bonus Reference';
      const m = p.match(/^topic(\d)\.html$/);
      if (m) return 'Topic ' + m[1];
    } catch (e) {}
    return fallback;
  }

  function initLabT1(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <span class="lab-badge">🧪 Interactive Lab • ${labTopicBadge('Topic 1')}</span>
          <h3>Operator Precedence &amp; Integer vs. Float Division Evaluator</h3>
        </div>
        <div class="lab-instructions">
          <div class="lab-instructions-title">🎯 Activity Instructions — Try These 3 Steps:</div>
          <ol>
            <li>Choose <code>2 + 3 * 4</code> and then <code>(2 + 3) * 4</code> under <strong>Preset</strong> to see how parentheses change evaluation order (<code>14</code> vs. <code>20</code>).</li>
            <li>Compare <code>5 / 2 (Integer Division Trap)</code> against <code>5.0 / 2 (Floating-Point Division)</code> to observe why C drops the decimal part for two <code>int</code> values.</li>
            <li>Select <code>10 / 0 (Divide-by-Zero Fault)</code> or enter your own <strong>A, B, C</strong> values to inspect the live safety diagnostic.</li>
          </ol>
        </div>
        <div class="lab-controls">
          <label>Preset:
            <select id="t1-preset">
              <option value="2,3,4,mul">2 + 3 * 4 (Precedence)</option>
              <option value="2,3,4,paren">(2 + 3) * 4 (Parentheses)</option>
              <option value="5,2,0,intdiv">5 / 2 (Integer Division Trap)</option>
              <option value="5,2,0,fltdiv">5.0 / 2 (Floating-Point Division)</option>
              <option value="7,2,0,mod">7 % 2 (Remainder / Modulo)</option>
              <option value="10,0,0,intdiv">10 / 0 (Divide-by-Zero Fault)</option>
            </select>
          </label>
          <label>A: <input type="number" id="t1-a" value="5" step="1" style="width:74px;"></label>
          <label>B: <input type="number" id="t1-b" value="2" step="1" style="width:74px;"></label>
          <label>C: <input type="number" id="t1-c" value="4" step="1" style="width:74px;"></label>
          <label>Mode:
            <select id="t1-mode">
              <option value="intdiv">A / B (int)</option>
              <option value="fltdiv">(double)A / B</option>
              <option value="mod">A % B</option>
              <option value="mul">A + B * C</option>
              <option value="paren">(A + B) * C</option>
            </select>
          </label>
        </div>
        <div id="t1-out" class="lab-output-box"></div>
        <div id="t1-fault" class="lab-fault-box"></div>
      </div>`;

    const preset = el.querySelector('#t1-preset');
    const inA = el.querySelector('#t1-a');
    const inB = el.querySelector('#t1-b');
    const inC = el.querySelector('#t1-c');
    const mode = el.querySelector('#t1-mode');
    const out = el.querySelector('#t1-out');
    const fault = el.querySelector('#t1-fault');

    function evalExpr() {
      const a = Number(inA.value);
      const b = Number(inB.value);
      const c = Number(inC.value);
      const m = mode.value;
      fault.style.display = 'none';
      fault.innerHTML = '';

      if ((m === 'intdiv' || m === 'fltdiv' || m === 'mod') && b === 0) {
        if (m === 'fltdiv') {
          const fltRes = a === 0 ? 'NaN' : (a > 0 ? 'inf' : '-inf');
          out.innerHTML = `<code>${a}.0 / 0</code> &rarr; <strong>${fltRes} (IEEE-754) / Invalid Engineering Result</strong>`;
          fault.style.display = 'block';
          fault.innerHTML = '<strong>⚠️ Why Doesn\'t This Work?</strong> Floating-point division by <code>0.0</code> produces <code>inf</code> or <code>NaN</code> on IEEE-754 systems (not a valid physical measurement). Always check <code>if (b != 0)</code> before dividing!';
        } else {
          out.innerHTML = `<code>${a} ${m === 'mod' ? '%' : '/'} 0</code> &rarr; <strong>UNDEFINED BEHAVIOUR</strong>`;
          fault.style.display = 'block';
          fault.innerHTML = '<strong>💥 Why Doesn\'t This Work?</strong> Integer division or modulo by <code>0</code> is <em>undefined behaviour</em> in C and causes a runtime crash (SIGFPE). Always check <code>if (b != 0)</code> before dividing!';
        }
        return;
      }

      if (m === 'intdiv') {
        const res = Math.trunc(a / b);
        const exact = (a / b).toFixed(2);
        out.innerHTML = `<div><strong>Expression:</strong> <code>int result = ${a} / ${b};</code></div>
          <div><strong>Step 1:</strong> Both operands are <code>int</code> &rarr; C discards the fractional part.</div>
          <div><strong>Result:</strong> <code>${res}</code> (Exact math value is ${exact})</div>`;
        if (a % b !== 0) {
          fault.style.display = 'block';
          fault.innerHTML = `<strong>⚠️ Why Isn't the Result ${exact}?</strong> Both <code>${a}</code> and <code>${b}</code> are integers (<code>int</code>), so C truncates the decimal part. To keep decimals, make at least one operand a <code>double</code> (for example <code>${a}.0 / ${b}</code>).`;
        }
      } else if (m === 'fltdiv') {
        const res = (a / b).toFixed(4);
        out.innerHTML = `<div><strong>Expression:</strong> <code>double result = ${a}.0 / ${b};</code></div>
          <div><strong>Step 1:</strong> Floating-point operand promotes division to <code>double</code>.</div>
          <div><strong>Result:</strong> <code>${res}</code></div>`;
      } else if (m === 'mod') {
        const res = Math.trunc(a) % Math.trunc(b);
        out.innerHTML = `<div><strong>Expression:</strong> <code>int rem = ${Math.trunc(a)} % ${Math.trunc(b)};</code></div>
          <div><strong>Step 1:</strong> Quotient = ${Math.trunc(a / b)}, Remainder = <strong>${res}</strong>.</div>`;
      } else if (m === 'mul') {
        const p1 = b * c;
        const res = a + p1;
        out.innerHTML = `<div><strong>Expression:</strong> <code>int x = ${a} + ${b} * ${c};</code></div>
          <div><strong>Step 1 (Higher precedence *):</strong> <code>${b} * ${c} = ${p1}</code></div>
          <div><strong>Step 2 (Addition +):</strong> <code>${a} + ${p1} = <strong>${res}</strong></code></div>`;
      } else {
        const p1 = a + b;
        const res = p1 * c;
        out.innerHTML = `<div><strong>Expression:</strong> <code>int y = (${a} + ${b}) * ${c};</code></div>
          <div><strong>Step 1 (Parentheses first):</strong> <code>(${a} + ${b}) = ${p1}</code></div>
          <div><strong>Step 2 (Multiplication *):</strong> <code>${p1} * ${c} = <strong>${res}</strong></code></div>`;
      }
    }

    preset.addEventListener('change', () => {
      const [a, b, c, m] = preset.value.split(',');
      inA.value = a; inB.value = b; inC.value = c; mode.value = m;
      evalExpr();
    });
    [inA, inB, inC, mode].forEach(i => i.addEventListener('input', evalExpr));
    evalExpr();
  }

  function initLabT2(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <span class="lab-badge">🧪 Interactive Lab • ${labTopicBadge('Topic 2')}</span>
          <h3><code>printf()</code> Format Specifier &amp; C23 <code>%b</code> Binary Visualizer</h3>
        </div>
        <div class="lab-instructions">
          <div class="lab-instructions-title">🎯 Activity Instructions — Try These 4 Steps:</div>
          <ol>
            <li>Enter a whole number in <strong>Value</strong> (e.g. <code>5</code>, <code>4</code>, <code>12</code>, or <code>255</code>) and watch which bits turn on in the <strong>8-bit Binary Register</strong> (Bit 7 down to Bit 0).</li>
            <li>Switch <strong>Specifier</strong> between <code>%08b</code> (padded to 8 bits) and <code>%b</code> (no leading zeros) to compare the <strong>Console Output</strong>.</li>
            <li>Type a decimal number (e.g. <code>25.75</code>) and test <code>%.2f</code> vs. <code>%8.2f</code> to see decimal precision and field-width padding.</li>
            <li>Choose <code>%d with double (Type Mismatch!)</code> to see why mismatched format specifiers cause undefined behaviour.</li>
          </ol>
        </div>
        <div class="lab-controls">
          <label>Value: <input type="number" id="t2-val" value="5" step="0.25" style="width:95px;"></label>
          <label>Specifier:
            <select id="t2-spec">
              <option value="%08b">%08b (C23 8-bit Binary)</option>
              <option value="%b">%b (C23 Binary)</option>
              <option value="%d">%d (Signed int)</option>
              <option value="%.2f">%.2f (2 Decimal Places)</option>
              <option value="%8.2f">%8.2f (Width 8, 2 Decimals)</option>
              <option value="mismatch">%d with double (Type Mismatch!)</option>
            </select>
          </label>
        </div>
        <canvas id="t2-canvas" width="600" height="110" class="lab-canvas"></canvas>
        <div id="t2-out" class="lab-output-box"></div>
        <div id="t2-fault" class="lab-fault-box"></div>
      </div>`;

    const valIn = el.querySelector('#t2-val');
    const specIn = el.querySelector('#t2-spec');
    const canvas = el.querySelector('#t2-canvas');
    const ctx = canvas.getContext('2d');
    const out = el.querySelector('#t2-out');
    const fault = el.querySelector('#t2-fault');

    function render() {
      const raw = Number(valIn.value) || 0;
      const spec = specIn.value;
      const u8 = Math.max(0, Math.min(255, Math.floor(Math.abs(raw))));
      const bin8 = u8.toString(2).padStart(8, '0');

      // Draw 8-bit binary LED cells on canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#18222E';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#FFE4A3';
      ctx.font = 'bold 13px Consolas, monospace';
      ctx.fillText(`8-bit Binary Register (unsigned char / uint8_t = ${u8}, 1 byte):`, 14, 22);

      const cellW = 64, gap = 8, startX = 16;
      for (let i = 0; i < 8; i++) {
        const bit = bin8[i];
        const x = startX + i * (cellW + gap);
        ctx.fillStyle = bit === '1' ? '#1E69AA' : '#263547';
        ctx.fillRect(x, 34, cellW, 44);
        ctx.strokeStyle = bit === '1' ? '#E1AB37' : '#4A6482';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, 34, cellW, 44);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px Consolas, monospace';
        ctx.fillText(bit, x + 26, 63);
        ctx.fillStyle = '#9BB8D4';
        ctx.font = '11px Consolas, monospace';
        ctx.fillText(`Bit ${7 - i}`, x + 16, 96);
      }

      fault.style.display = 'none';
      if (spec === 'mismatch') {
        out.innerHTML = `<code>printf("%d", ${raw.toFixed(2)});</code> &rarr; <strong>GARBAGE / UNDEFINED OUTPUT</strong>`;
        fault.style.display = 'block';
        fault.innerHTML = '<strong>💥 Why Doesn\'t This Work?</strong> Using <code>%d</code> for a <code>double</code> value (8 bytes) is a <em>format mismatch</em> (undefined behaviour). Use <code>%f</code> or <code>%.2f</code> for <code>double</code>, and enable compiler warnings with <code>-Wall -Wextra</code>!';
        return;
      }

      let printed = '';
      let sizeInfo = '';
      const uInt = Math.floor(Math.abs(raw));
      if (spec === '%08b') { printed = uInt.toString(2).padStart(8, '0'); sizeInfo = 'unsigned int (typically 4 bytes on PC; canvas shows 8-bit view 0..255)'; }
      else if (spec === '%b') { printed = uInt.toString(2); sizeInfo = 'unsigned int (typically 4 bytes on PC; canvas shows 8-bit view 0..255)'; }
      else if (spec === '%d') { printed = String(Math.trunc(raw)); sizeInfo = 'int (typically 4 bytes on PC, 2 bytes on 16-bit MCU)'; }
      else if (spec === '%.2f') { printed = raw.toFixed(2); sizeInfo = 'double (8 bytes IEEE-754)'; }
      else if (spec === '%8.2f') { printed = raw.toFixed(2).padStart(8, ' '); sizeInfo = 'double (8 bytes) padded to width 8'; }

      out.innerHTML = `<div><strong>Code:</strong> <code>printf("${spec}\\n", value);</code></div>
        <div><strong>Console Output:</strong> <code>[${printed.replace(/ /g, '&nbsp;')}]</code></div>
        <div><strong>Typical Memory Size:</strong> ${sizeInfo}</div>`;
    }

    valIn.addEventListener('input', render);
    specIn.addEventListener('change', render);
    render();
  }

  function initLabT3(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <span class="lab-badge">🧪 Interactive Lab • ${labTopicBadge('Topic 3')}</span>
          <h3>Loop Step-Tracer &amp; 1D Array Bounds Safety Visualizer</h3>
        </div>
        <div class="lab-instructions">
          <div class="lab-instructions-title">🎯 Activity Instructions — Try These 3 Steps:</div>
          <ol>
            <li>Switch <strong>Loop</strong> between <code>for</code>, <code>while</code>, and <code>do-while</code> — try setting <code>start = 6</code> and <code>end = 5</code> to see why <code>do-while</code> still executes once while <code>for</code>/<code>while</code> run 0 times.</li>
            <li>Set <code>step = 0</code> (or negative) to trigger the <strong>Infinite Loop Risk</strong> warning.</li>
            <li>Drag the <strong>Array Index</strong> slider across valid indices <code>0..4</code> (green) and outside to <code>-1</code> or <code>5</code> (red) to observe out-of-bounds memory corruption.</li>
          </ol>
        </div>
        <div class="lab-controls">
          <label>Loop:
            <select id="t3-loop">
              <option value="for">for (i = start; i &lt;= end; i += step)</option>
              <option value="while">while (i &lt;= end)</option>
              <option value="dowhile">do { ... } while (i &lt;= end)</option>
            </select>
          </label>
          <label>start: <input type="number" id="t3-start" value="1" style="width:60px;"></label>
          <label>end: <input type="number" id="t3-end" value="5" style="width:60px;"></label>
          <label>step: <input type="number" id="t3-step" value="1" style="width:60px;"></label>
          <label>Array Index <code>temp_c[idx]</code> (-2..7):
            <input type="range" id="t3-idx" min="-2" max="7" value="2">
            <strong id="t3-idx-lbl">2</strong>
          </label>
        </div>
        <canvas id="t3-canvas" width="620" height="120" class="lab-canvas"></canvas>
        <div id="t3-out" class="lab-output-box"></div>
        <div id="t3-fault" class="lab-fault-box"></div>
      </div>`;

    const loopSel = el.querySelector('#t3-loop');
    const sIn = el.querySelector('#t3-start');
    const eIn = el.querySelector('#t3-end');
    const stIn = el.querySelector('#t3-step');
    const idxIn = el.querySelector('#t3-idx');
    const idxLbl = el.querySelector('#t3-idx-lbl');
    const canvas = el.querySelector('#t3-canvas');
    const ctx = canvas.getContext('2d');
    const out = el.querySelector('#t3-out');
    const fault = el.querySelector('#t3-fault');

    const arr = [61, 64, 70, 68, 66];

    function render() {
      const start = parseInt(sIn.value, 10) || 0;
      const end = parseInt(eIn.value, 10) || 0;
      const step = parseInt(stIn.value, 10);
      const kind = loopSel.value;
      const idx = parseInt(idxIn.value, 10);
      idxLbl.textContent = idx;

      const faults = [];
      const trace = [];
      if (isNaN(step) || step <= 0) {
        faults.push('<strong>⚠️ Infinite Loop Risk!</strong> Setting <code>step &lt;= 0</code> prevents <code>i &lt;= end</code> from ever becoming false, causing an infinite loop!');
      } else {
        let i = start, guard = 0;
        if (kind === 'dowhile') {
          do { trace.push(i); i += step; guard++; } while (i <= end && guard < 20);
        } else {
          while (i <= end && guard < 20) { trace.push(i); i += step; guard++; }
        }
      }

      // Draw Array Bounds Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#18222E';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#FFE4A3';
      ctx.font = 'bold 13px Consolas, monospace';
      ctx.fillText('int temp_c[5] = { 61, 64, 70, 68, 66 };   Valid indices: 0..4', 14, 22);

      const boxW = 74, gap = 10, startX = 100;
      for (let k = -1; k <= 5; k++) {
        const x = startX + (k + 1) * (boxW + gap) - 84;
        const isValid = k >= 0 && k < 5;
        const isSel = k === idx;
        ctx.fillStyle = isSel ? (isValid ? '#16A34A' : '#DC2626') : (isValid ? '#1E3A5F' : '#3B1D24');
        ctx.fillRect(x, 36, boxW, 46);
        ctx.strokeStyle = isSel ? '#FFE4A3' : (isValid ? '#4A7EB0' : '#EF4444');
        ctx.lineWidth = isSel ? 3 : 1.5;
        ctx.strokeRect(x, 36, boxW, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 15px Consolas, monospace';
        ctx.fillText(isValid ? String(arr[k]) : '???', x + 22, 65);
        ctx.fillStyle = isValid ? '#A5D8FF' : '#FCA5A5';
        ctx.font = '11px Consolas, monospace';
        ctx.fillText(`[${k}]`, x + 26, 100);
      }

      const oob = idx < 0 || idx >= arr.length;
      if (oob) {
        faults.push(`<strong>💥 OUT-OF-BOUNDS MEMORY CORRUPTION — Why Doesn't This Work?</strong> Index <code>temp_c[${idx}]</code> is outside the valid range <code>0..4</code>! C does not check array bounds automatically — always guard with <code>if (index &gt;= 0 &amp;&amp; index &lt; count)</code> and test using <code>-fsanitize=address,undefined</code>.`);
      }

      out.innerHTML = `<div><strong>Loop Trace (${kind}):</strong> <code>${trace.length ? trace.join(' -> ') : '(0 iterations)'}</code> (${trace.length} passes)</div>
        <div><strong>Array Access:</strong> <code>temp_c[${idx}]</code> &rarr; ${oob ? '<strong style="color:#DC2626;">OUT OF RANGE 0..4!</strong>' : `<strong>${arr[idx]} °C (SAFE)</strong>`}</div>`;

      if (faults.length) {
        fault.style.display = 'block';
        fault.innerHTML = faults.join('<br>');
      } else {
        fault.style.display = 'none';
      }
    }

    [loopSel, sIn, eIn, stIn, idxIn].forEach(i => i.addEventListener('input', render));
    render();
  }

  function initLabT4(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <span class="lab-badge">🧪 Interactive Lab • ${labTopicBadge('Topic 4')}</span>
          <h3>Call-by-Value vs. Call-by-Reference (Pass by Pointer <code>&amp;</code> / <code>*</code>)</h3>
        </div>
        <div class="lab-instructions">
          <div class="lab-instructions-title">🎯 Activity Instructions — Try These 3 Steps:</div>
          <ol>
            <li>Select <code>Call by Value: changeValue(x)</code> and click <strong>▶ Simulate Function Call</strong> — observe that caller <code>x</code> stays <code>10</code> while only the local copy changes to <code>99</code>.</li>
            <li>Switch to <code>Pass by Pointer: setValue(&amp;x)</code> and click <strong>▶ Simulate Function Call</strong> — follow the green pointer arrow (<code>*p -&gt; 0x7FF0</code>) updating caller <code>x</code> directly to <code>99</code>.</li>
            <li>Select <code>NULL Pointer Dereference (*p = 99)</code> and simulate to see why checking <code>if (p != NULL)</code> prevents a segmentation fault crash.</li>
          </ol>
        </div>
        <div class="lab-controls">
          <label>Mode:
            <select id="t4-mode">
              <option value="value">Call by Value: changeValue(x)</option>
              <option value="pointer">Pass by Pointer: setValue(&amp;x)</option>
              <option value="null">NULL Pointer Dereference (*p = 99)</option>
            </select>
          </label>
          <button type="button" id="t4-run" class="btn-predict-reveal">▶ Simulate Function Call</button>
          <button type="button" id="t4-reset" class="btn-outline">↺ Reset (x = 10)</button>
        </div>
        <canvas id="t4-canvas" width="620" height="150" class="lab-canvas"></canvas>
        <div id="t4-out" class="lab-output-box"></div>
        <div id="t4-fault" class="lab-fault-box"></div>
      </div>`;

    const modeSel = el.querySelector('#t4-mode');
    const runBtn = el.querySelector('#t4-run');
    const resetBtn = el.querySelector('#t4-reset');
    const canvas = el.querySelector('#t4-canvas');
    const ctx = canvas.getContext('2d');
    const out = el.querySelector('#t4-out');
    const fault = el.querySelector('#t4-fault');

    let executed = false;

    function draw() {
      const m = modeSel.value;
      const callerX = executed && m === 'pointer' ? 99 : 10;
      const localVal = m === 'value' ? (executed ? 99 : 10) : (m === 'pointer' ? '0x7FF0' : 'NULL');

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#18222E';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Caller stack frame
      ctx.strokeStyle = '#5EB1EF';
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 22, 240, 108);
      ctx.fillStyle = '#FFE4A3';
      ctx.font = 'bold 13px Consolas, monospace';
      ctx.fillText('main() Stack Frame', 32, 42);
      ctx.fillStyle = '#1E3A5F';
      ctx.fillRect(36, 56, 208, 56);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 16px Consolas, monospace';
      ctx.fillText(`x = ${callerX}`, 52, 84);
      ctx.fillStyle = '#7FC49A';
      ctx.font = '12px Consolas, monospace';
      ctx.fillText('Address: 0x7FF0', 52, 104);

      // Callee stack frame
      ctx.strokeStyle = m === 'null' ? '#EF4444' : '#E1AB37';
      ctx.strokeRect(340, 22, 260, 108);
      ctx.fillStyle = '#FFE4A3';
      ctx.font = 'bold 13px Consolas, monospace';
      ctx.fillText(m === 'value' ? 'changeValue(int value)' : 'setValue(int *p)', 352, 42);
      ctx.fillStyle = m === 'null' ? '#4C1D24' : '#26384E';
      ctx.fillRect(356, 56, 228, 56);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 15px Consolas, monospace';
      ctx.fillText(m === 'value' ? `value = ${localVal}` : `p = ${localVal}`, 370, 84);
      ctx.fillStyle = '#9BB8D4';
      ctx.font = '12px Consolas, monospace';
      ctx.fillText('Address: 0x7FA0', 370, 104);

      // Pointer arrow
      if (m === 'pointer') {
        ctx.strokeStyle = '#22C55E';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(356, 84);
        ctx.lineTo(248, 84);
        ctx.stroke();
        ctx.fillStyle = '#22C55E';
        ctx.fillText('*p -> 0x7FF0', 256, 74);
      }

      fault.style.display = 'none';
      if (m === 'null' && executed) {
        out.innerHTML = '<strong>Result:</strong> <code>*p = 99;</code> on <code>p == NULL</code> &rarr; <strong style="color:#DC2626;">CRASH (Segmentation Fault)</strong>';
        fault.style.display = 'block';
        fault.innerHTML = '<strong>💥 Why Doesn\'t This Work?</strong> You attempted to dereference a <code>NULL</code> pointer that does not point to valid memory. Always check <code>if (p != NULL) *p = 99;</code> before dereferencing!';
      } else if (m === 'value') {
        out.innerHTML = `<strong>After Call:</strong> Caller <code>x</code> is still <strong>${callerX}</strong> (only local copy <code>value</code> at <code>0x7FA0</code> changed to ${localVal}).`;
      } else {
        out.innerHTML = `<strong>After Call:</strong> Passing <code>&amp;x</code> (<code>0x7FF0</code>) allows <code>*p = 99</code> to update caller <code>x</code> directly &rarr; <strong>x = ${callerX}</strong>.`;
      }
    }

    runBtn.addEventListener('click', () => { executed = true; draw(); });
    resetBtn.addEventListener('click', () => { executed = false; draw(); });
    modeSel.addEventListener('change', () => { executed = false; draw(); });
    draw();
  }

  function initLabT5(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <span class="lab-badge">🧪 Interactive Lab • ${labTopicBadge('Topic 5')}</span>
          <h3>ADC Voltage Scaling &amp; PWM Oscilloscope + GPIO Safety Check</h3>
        </div>
        <div class="lab-instructions">
          <div class="lab-instructions-title">🎯 Activity Instructions — Try These 3 Steps:</div>
          <ol>
            <li>Change <strong>ADC Bits</strong> (<code>12-bit</code> vs. <code>10-bit</code>), <strong>Vref</strong>, and drag <strong>Vin</strong> to observe how the raw ADC count converts to integer millivolts (<code>mV</code>).</li>
            <li>Move the <strong>PWM Duty</strong> slider (<code>0%</code>–<code>100%</code>) and watch the oscilloscope pulse width and average voltage (<code>Vavg</code>) update in real time.</li>
            <li>Select <code>DC Motor Direct on GPIO (150 mA!)</code> under <strong>GPIO Load</strong> to trigger the overcurrent safety fault and see why a MOSFET driver is required.</li>
          </ol>
        </div>
        <div class="lab-controls">
          <label>ADC Bits:
            <select id="t5-bits"><option value="12" selected>12-bit (0..4095)</option><option value="10">10-bit (0..1023)</option></select>
          </label>
          <label>Vref:
            <select id="t5-vref"><option value="3.3" selected>3.3 V</option><option value="5.0">5.0 V</option></select>
          </label>
          <label>Vin: <input type="range" id="t5-vin" min="0" max="100" value="50"> <strong id="t5-vin-lbl">1.65 V</strong></label>
          <label>PWM Duty: <input type="range" id="t5-duty" min="0" max="100" value="40"> <strong id="t5-duty-lbl">40%</strong></label>
          <label>GPIO Load:
            <select id="t5-load">
              <option value="led">Status LED + 330&Omega; (10 mA — Safe)</option>
              <option value="driver">DC Motor via MOSFET Driver (Safe)</option>
              <option value="motor">DC Motor Direct on GPIO (150 mA!)</option>
            </select>
          </label>
        </div>
        <canvas id="t5-canvas" width="620" height="140" class="lab-canvas"></canvas>
        <div id="t5-out" class="lab-output-box"></div>
        <div id="t5-fault" class="lab-fault-box"></div>
      </div>`;

    const bitsIn = el.querySelector('#t5-bits');
    const vrefIn = el.querySelector('#t5-vref');
    const vinIn = el.querySelector('#t5-vin');
    const vinLbl = el.querySelector('#t5-vin-lbl');
    const dutyIn = el.querySelector('#t5-duty');
    const dutyLbl = el.querySelector('#t5-duty-lbl');
    const loadIn = el.querySelector('#t5-load');
    const canvas = el.querySelector('#t5-canvas');
    const ctx = canvas.getContext('2d');
    const out = el.querySelector('#t5-out');
    const fault = el.querySelector('#t5-fault');

    function render() {
      const bits = parseInt(bitsIn.value, 10);
      const maxCount = (1 << bits) - 1;
      const vref = parseFloat(vrefIn.value);
      const vin = (parseInt(vinIn.value, 10) / 100) * vref;
      const duty = parseInt(dutyIn.value, 10);
      const raw = Math.round((vin / vref) * maxCount);
      const mv = Math.floor((raw * Math.round(vref * 1000)) / maxCount);
      const vAvg = (vref * duty / 100).toFixed(2);

      vinLbl.textContent = vin.toFixed(2) + ' V';
      dutyLbl.textContent = duty + '%';

      // Draw PWM Oscilloscope
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0D1722';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid lines
      ctx.strokeStyle = '#1E3247';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
      for (let y = 25; y < canvas.height; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }

      ctx.fillStyle = '#FFE4A3';
      ctx.font = 'bold 12px Consolas, monospace';
      ctx.fillText(`PWM Oscilloscope (${duty}% Duty Cycle, Vavg = ${vAvg} V)`, 12, 18);

      const cycles = 4;
      const periodW = (canvas.width - 24) / cycles;
      const yHigh = 38, yLow = 112;
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let c = 0; c < cycles; c++) {
        const x0 = 12 + c * periodW;
        const xOn = x0 + (periodW * duty / 100);
        const xEnd = x0 + periodW;
        if (duty === 0) {
          if (c === 0) ctx.moveTo(x0, yLow);
          ctx.lineTo(xEnd, yLow);
        } else if (duty === 100) {
          if (c === 0) ctx.moveTo(x0, yHigh);
          ctx.lineTo(xEnd, yHigh);
        } else {
          if (c === 0) ctx.moveTo(x0, yLow);
          ctx.lineTo(x0, yHigh);
          ctx.lineTo(xOn, yHigh);
          ctx.lineTo(xOn, yLow);
          ctx.lineTo(xEnd, yLow);
        }
      }
      ctx.stroke();

      out.innerHTML = `<div><strong>ADC Raw Count:</strong> <code>${raw}</code> / ${maxCount} &rarr; <strong>Scaled Voltage:</strong> <code>${mv} mV</code> (<code>(uint32_t)raw * ${Math.round(vref * 1000)}u / ${maxCount}u</code>)</div>
        <div><strong>PWM Average Output:</strong> <code>${vAvg} V</code> at ${duty}% duty cycle</div>`;

      if (loadIn.value === 'motor') {
        fault.style.display = 'block';
        fault.innerHTML = '<strong>⚠️ GPIO OVERCURRENT WARNING (&gt; 20 mA) — Why Doesn\'t This Work?</strong> Microcontroller GPIO pins are designed for logic-level signals only (typically ~12–20 mA max). Connecting a DC motor (150 mA+) directly to a GPIO pin can <strong>permanently damage the MCU chip</strong>! Use a transistor/MOSFET driver circuit with a flyback diode.';
      } else {
        fault.style.display = 'none';
      }
    }

    [bitsIn, vrefIn, vinIn, dutyIn, loadIn].forEach(i => i.addEventListener('input', render));
    render();
  }

  function initLabT6(el) {
    el.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <span class="lab-badge">🧪 Interactive Lab • ${labTopicBadge('Topic 5')}</span>
          <h3>Hysteresis Cooling-Fan Controller Simulator (Deadband Anti-Chatter)</h3>
        </div>
        <div class="lab-instructions">
          <div class="lab-instructions-title">🎯 Activity Instructions — Try These 3 Steps:</div>
          <ol>
            <li>Drag <strong>Sensor Temp</strong> upward past <code>80 °C</code> (red dashed line) to turn the cooling fan <strong>ON</strong>.</li>
            <li>Slowly lower <strong>Sensor Temp</strong> into the yellow deadband (<code>76–79 °C</code>) — notice the fan <strong>holds its ON state</strong> instead of rapidly switching off.</li>
            <li>Lower it to <code>75 °C</code> (blue dashed line) to turn the fan <strong>OFF</strong>, then try setting <code>OFF Limit &gt;= ON Limit</code> to observe the anti-chatter fault warning.</li>
          </ol>
        </div>
        <div class="lab-controls">
          <label>Sensor Temp: <input type="range" id="t6-temp" min="50" max="100" value="72"> <strong id="t6-temp-lbl">72 °C</strong></label>
          <label>ON Limit (°C): <input type="number" id="t6-on" value="80" min="55" max="98" style="width:65px;"></label>
          <label>OFF Limit (°C): <input type="number" id="t6-off" value="75" min="50" max="95" style="width:65px;"></label>
        </div>
        <canvas id="t6-canvas" width="620" height="145" class="lab-canvas"></canvas>
        <div id="t6-out" class="lab-output-box"></div>
        <div id="t6-fault" class="lab-fault-box"></div>
      </div>`;

    const tempIn = el.querySelector('#t6-temp');
    const tempLbl = el.querySelector('#t6-temp-lbl');
    const onIn = el.querySelector('#t6-on');
    const offIn = el.querySelector('#t6-off');
    const canvas = el.querySelector('#t6-canvas');
    const ctx = canvas.getContext('2d');
    const out = el.querySelector('#t6-out');
    const fault = el.querySelector('#t6-fault');

    let fanOn = 0;
    const history = [72];

    function render() {
      const temp = parseInt(tempIn.value, 10);
      const limOn = parseInt(onIn.value, 10);
      const limOff = parseInt(offIn.value, 10);
      tempLbl.textContent = temp + ' °C';

      if (limOff >= limOn) {
        fault.style.display = 'block';
        fault.innerHTML = '<strong>⚠️ Why Doesn\'t This Work?</strong> The <code>OFF Limit</code> must be lower than the <code>ON Limit</code> (for example ON 80°C, OFF 75°C) to create a deadband. If <code>OFF &gt;= ON</code>, hysteresis is lost and the fan/relay will rapidly chatter!';
      } else {
        fault.style.display = 'none';
        if (temp >= limOn) fanOn = 1;
        else if (temp <= limOff) fanOn = 0;
      }

      history.push(temp);
      if (history.length > 45) history.shift();

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0D1722';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const mapY = t => 130 - ((t - 50) / 50) * 105;
      // Deadband shading
      if (limOff < limOn) {
        const yOn = mapY(limOn), yOff = mapY(limOff);
        ctx.fillStyle = 'rgba(225, 171, 55, 0.18)';
        ctx.fillRect(0, yOn, canvas.width, yOff - yOn);
        ctx.strokeStyle = '#EF4444'; ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(0, yOn); ctx.lineTo(canvas.width, yOn); ctx.stroke();
        ctx.strokeStyle = '#38BDF8';
        ctx.beginPath(); ctx.moveTo(0, yOff); ctx.lineTo(canvas.width, yOff); ctx.stroke();
        ctx.setLineDash([]);
      }

      // History trace
      ctx.strokeStyle = '#22C55E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      history.forEach((v, i) => {
        const x = 16 + (i / 44) * (canvas.width - 32);
        const y = mapY(v);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.fillStyle = '#FFE4A3';
      ctx.font = 'bold 12px Consolas, monospace';
      ctx.fillText(`ON >= ${limOn}°C (red) | OFF <= ${limOff}°C (blue) | Deadband: ${Math.max(0, limOn - limOff)}°C`, 12, 16);

      const inDeadband = temp > limOff && temp < limOn;
      out.innerHTML = `<div><strong>Current Temp:</strong> <code>${temp} °C</code> &rarr; <strong>Cooling Fan:</strong> <strong style="color:${fanOn ? '#16A34A' : '#46586C'};">${fanOn ? 'ON (Running)' : 'OFF (Stopped)'}</strong> ${inDeadband ? '(Holding previous state inside deadband)' : ''}</div>`;
    }

    [tempIn, onIn, offIn].forEach(i => i.addEventListener('input', render));
    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const map = { t1: initLabT1, t2: initLabT2, t3: initLabT3, t4: initLabT4, t5: initLabT5, t6: initLabT6 };
    document.querySelectorAll('[data-djj-lab]').forEach(el => {
      const fn = map[el.getAttribute('data-djj-lab')];
      if (fn) fn(el);
    });
  });
})();
