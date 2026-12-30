/**
 * Paper-Work / Trace-Table Practice & Photo Upload Auto-Checker (Topics 1–6)
 * DJJ40352 – C Programming ILC
 * - Randomised question generator per topic (🎲 Generate New Question)
 * - Handwritten paper photo capture/upload preview (📷 Step 1)
 * - Instant auto-grading + Side-by-Side Photo vs. Official Step-by-Step Working (✅ Step 2)
 * - Logs verified score to Google Sheets Rekod_Kemajuan_Kuiz via DJMTracker
 */
(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateQuestion(topicNum) {
    if (topicNum === 1) {
      const a = randInt(2, 9), b = randInt(2, 6), c = randInt(2, 5);
      const ans = a + b * c;
      return {
        prompt: `Trace the C expression on paper: <code>int x = ${a} + ${b} * ${c};</code>. What is the final integer value of <code>x</code>?`,
        placeholder: 'e.g. 14',
        type: 'number',
        expected: ans,
        tolerance: 0.01,
        steps: [
          `1. Multiplication (<code>*</code>) has higher precedence than addition (<code>+</code>).`,
          `2. Evaluate <code>${b} * ${c} = ${b * c}</code>.`,
          `3. Add <code>${a} + ${b * c} = ${ans}</code>.`,
          `4. Final answer: <strong>x = ${ans}</strong>.`
        ]
      };
    }
    if (topicNum === 2) {
      const val = randInt(5, 31);
      const bin8 = val.toString(2).padStart(8, '0');
      return {
        prompt: `Write on paper what C23 <code>printf("%08b", ${val}u);</code> prints (8-bit binary with leading zeros).`,
        placeholder: 'e.g. 00000101',
        type: 'text',
        expected: bin8,
        steps: [
          `1. Convert decimal <code>${val}</code> to binary: <code>${val.toString(2)}</code>.`,
          `2. Format <code>%08b</code> pads with leading zeros to 8 bits.`,
          `3. Final output: <strong>${bin8}</strong>.`
        ]
      };
    }
    if (topicNum === 3) {
      const arr = [randInt(2, 9), randInt(2, 9), randInt(2, 9), randInt(2, 9)];
      const sum = arr.reduce((a, b) => a + b, 0);
      return {
        prompt: `Draw a trace table on paper for:<br><code>int a[4] = {${arr.join(', ')}}; int sum = 0; for (int i = 0; i &lt; 4; i++) sum += a[i];</code><br>What is the final value of <code>sum</code>?`,
        placeholder: 'e.g. 24',
        type: 'number',
        expected: sum,
        tolerance: 0.01,
        steps: [
          `1. i = 0: sum = 0 + ${arr[0]} = ${arr[0]}`,
          `2. i = 1: sum = ${arr[0]} + ${arr[1]} = ${arr[0] + arr[1]}`,
          `3. i = 2: sum = ${arr[0] + arr[1]} + ${arr[2]} = ${arr[0] + arr[1] + arr[2]}`,
          `4. i = 3: sum = ${arr[0] + arr[1] + arr[2]} + ${arr[3]} = <strong>${sum}</strong>.`
        ]
      };
    }
    if (topicNum === 4) {
      const x0 = randInt(5, 20), add = randInt(3, 12);
      const ans = x0 + add;
      return {
        prompt: `Trace on paper:<br><code>void addVal(int *p) { *p = *p + ${add}; }</code><br>In <code>main()</code>: <code>int x = ${x0}; addVal(&amp;x);</code>. What is the final value of <code>x</code>?`,
        placeholder: 'e.g. 18',
        type: 'number',
        expected: ans,
        tolerance: 0.01,
        steps: [
          `1. <code>&amp;x</code> passes the memory address of <code>x</code> (value ${x0}) to pointer <code>p</code>.`,
          `2. Inside <code>addVal</code>, <code>*p</code> dereferences <code>x</code> directly.`,
          `3. <code>*p = ${x0} + ${add} = ${ans}</code> updates caller variable <code>x</code>.`,
          `4. Final answer: <strong>x = ${ans}</strong>.`
        ]
      };
    }
    if (topicNum === 5) {
      const raw = randInt(500, 3800);
      const mv = Math.floor((raw * 3300) / 4095);
      return {
        prompt: `Calculate on paper using integer scaling (12-bit ADC, Vref = 3300 mV):<br><code>uint32_t mv = (uint32_t)${raw} * 3300u / 4095u;</code><br>What is <code>mv</code> (integer millivolts)?`,
        placeholder: 'e.g. 1650',
        type: 'number',
        expected: mv,
        tolerance: 1,
        steps: [
          `1. Multiply in 32-bit unsigned integer: <code>${raw} * 3300 = ${raw * 3300}</code>.`,
          `2. Divide by <code>4095</code> (integer division drops fraction): <code>${((raw * 3300) / 4095).toFixed(2)}</code> &rarr; <strong>${mv} mV</strong>.`
        ]
      };
    }
    // Topic 6: Hysteresis trace
    const seq = [72, randInt(81, 88), randInt(76, 79), randInt(70, 79)];
    let fan = 0;
    const trace = seq.map((t) => {
      if (t >= 80) fan = 1;
      else if (t <= 75) fan = 0;
      return `${t} °C &rarr; Fan ${fan ? 'ON' : 'OFF'}`;
    });
    const finalStr = fan ? 'ON' : 'OFF';
    return {
      prompt: `Trace the hysteresis controller (<code>ON &gt;= 80 °C</code>, <code>OFF &lt;= 75 °C</code>, starts <code>OFF</code>) for readings: <code>{ ${seq.join(', ')} }</code>.<br>What is the final fan state (type <code>ON</code> or <code>OFF</code>)?`,
      placeholder: 'ON or OFF',
      type: 'text',
      expected: finalStr,
      steps: trace.map((line, i) => `${i + 1}. Reading ${i + 1}: ${line}`).concat([`Final state: <strong>${finalStr}</strong>.`])
    };
  }

  function detectDisplayTopicLabel(fallbackNum) {
    try {
      const p = (window.location.pathname.split('/').pop() || '').toLowerCase();
      if (p === 'bonus-functions.html') return 'Bonus Reference';
      const m = p.match(/^topic(\d)\.html$/);
      if (m) return 'Topic ' + m[1];
    } catch (e) {}
    return 'Topic ' + fallbackNum;
  }

  function initChecker(el) {
    const topicNum = parseInt(el.getAttribute('data-djj-checker'), 10) || 1;
    const displayLabel = detectDisplayTopicLabel(topicNum);
    let currentQ = generateQuestion(topicNum);
    let uploadedDataUrl = '';

    el.innerHTML = `
      <div class="paper-card">
        <div class="paper-header">
          <span class="paper-badge">✍️ Paper-Work Practice &amp; Auto-Checker • ${displayLabel}</span>
          <h3>Trace Table / Calculation on Paper &amp; Photo Upload</h3>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn-outline" id="ck-new-${topicNum}">🎲 Generate New Random Set (Extra Practice)</button>
          <span style="font-size:0.78rem;color:#475569;">Generate unlimited extra random practice sets anytime without overwriting your previous records.</span>
        </div>
        <div class="paper-question-box" id="ck-q-${topicNum}"></div>

        <div class="paper-step">
          <strong>📷 Step 1 (Paper Working):</strong> Solve the problem on paper or in your exercise book, then capture or upload a photo of your working:
          <div style="margin-top:0.5rem;">
            <input type="file" id="ck-file-${topicNum}" accept="image/*" capture="environment">
          </div>
          <div id="ck-preview-wrap-${topicNum}" style="margin-top:0.6rem;display:none;">
            <img id="ck-preview-${topicNum}" class="paper-photo-preview" alt="Uploaded handwritten working preview">
          </div>
        </div>

        <div class="paper-step">
          <strong>✅ Step 2 (Automated Check):</strong> Enter your final answer for instant grading and side-by-side comparison:
          <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:0.5rem;align-items:center;">
            <input type="text" id="ck-ans-${topicNum}" class="paper-input" style="min-width:180px;">
            <button type="button" class="btn-predict-reveal" id="ck-check-${topicNum}">✅ Check Answer</button>
          </div>
          <div id="ck-result-${topicNum}" style="margin-top:0.85rem;"></div>
        </div>
      </div>`;

    const qBox = el.querySelector(`#ck-q-${topicNum}`);
    const ansIn = el.querySelector(`#ck-ans-${topicNum}`);
    const fileIn = el.querySelector(`#ck-file-${topicNum}`);
    const prevWrap = el.querySelector(`#ck-preview-wrap-${topicNum}`);
    const prevImg = el.querySelector(`#ck-preview-${topicNum}`);
    const resBox = el.querySelector(`#ck-result-${topicNum}`);

    function renderQuestion() {
      qBox.innerHTML = currentQ.prompt;
      ansIn.value = '';
      ansIn.placeholder = currentQ.placeholder;
      resBox.innerHTML = '';
    }

    el.querySelector(`#ck-new-${topicNum}`).addEventListener('click', () => {
      currentQ = generateQuestion(topicNum);
      renderQuestion();
    });

    fileIn.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        uploadedDataUrl = reader.result;
        prevImg.src = uploadedDataUrl;
        prevWrap.style.display = 'block';
      };
      reader.readAsDataURL(file);
    });

    el.querySelector(`#ck-check-${topicNum}`).addEventListener('click', () => {
      const raw = ansIn.value.trim();
      if (!raw) {
        resBox.innerHTML = '<div class="quiz-feedback incorrect" style="display:block;">Please enter your final answer first.</div>';
        return;
      }

      let isCorrect = false;
      if (currentQ.type === 'number') {
        const num = parseFloat(raw);
        isCorrect = !isNaN(num) && Math.abs(num - currentQ.expected) <= (currentQ.tolerance || 0.01);
      } else {
        isCorrect = raw.toUpperCase() === String(currentQ.expected).toUpperCase();
      }

      const photoHtml = uploadedDataUrl
        ? `<div><strong>📷 Your Handwritten Working:</strong><br><img src="${uploadedDataUrl}" class="paper-photo-preview" alt="Student handwritten work" style="margin-top:0.4rem;"></div>`
        : `<div style="padding:0.75rem;background:#FFF8E6;border:1px solid #E1AB37;border-radius:6px;font-size:0.88rem;">No handwritten photo uploaded (optional: upload in Step 1 for side-by-side comparison).</div>`;

      const stepsHtml = `<div><strong>📘 Official Step-by-Step Working:</strong><ol style="margin:0.4rem 0 0 1.2rem;">${currentQ.steps.map(s => `<li>${s}</li>`).join('')}</ol></div>`;

      resBox.innerHTML = `
        <div class="quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}" style="display:block;">
          <strong>${isCorrect ? '✅ Correct! Well done.' : '❌ Not quite right.'}</strong>
          Official answer: <code>${currentQ.expected}</code>
        </div>
        <div class="paper-side-by-side">
          ${photoHtml}
          ${stepsHtml}
        </div>`;

      if (typeof DJMTracker !== 'undefined' && DJMTracker.logRecord) {
        const secSpent = Math.max(1, Math.round((Date.now() - (el._startTs || Date.now())) / 1000));
        const timeStr = `${Math.floor(secSpent / 60)}m ${String(secSpent % 60).padStart(2, '0')}s`;
        DJMTracker.logRecord('Paper-Work', topicNum, `${isCorrect ? '1/1 (PASS)' : '0/1 (RETRY)'} | Time: ${timeStr}`, `Answer: ${raw} | Time: ${timeStr}`);
      }
    });

    el._startTs = Date.now();
    renderQuestion();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-djj-checker]').forEach(initChecker);
  });
})();
