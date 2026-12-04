/**
 * Task Time Tracker & Authorship Authenticity Telemetry for DJJ40352 – Computer Programming ILC
 * - Injects a coding submission workspace into every .card-task across Topics 1–5 & Bonus Reference
 * - Records exact active elapsed time per task (pauses when tab is hidden)
 * - Tracks objective behavioral signals: typed chars vs. pasted chars, backspace/edit count,
 *   typing bursts, tab switches, and markdown/AI copy-paste artifacts
 * - Logs clear evidence to Google Sheets (Rekod_Kemajuan_Kuiz) via DJMTracker.logRecord()
 */
(function () {
  function formatTime(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}m ${String(r).padStart(2, '0')}s`;
  }

  function detectTopicId() {
    const path = (window.location.pathname.split('/').pop() || '').toLowerCase();
    if (path === 'bonus-functions.html') return 'Bonus';
    const m = path.match(/topic(\d)\.html/);
    return m ? m[1] : '1';
  }

  function analyzeAuthorship(code, stats) {
    const clean = String(code || '').trim();
    const totalChars = clean.length;
    const pasted = Math.min(totalChars, stats.pastedChars);
    const pastePct = totalChars > 0 ? Math.round((pasted / totalChars) * 100) : 0;
    const activeSec = Math.max(1, stats.activeSeconds);
    const words = totalChars / 5;
    const wpm = Math.round((words / activeSec) * 60);

    // Secondary text heuristics (only supporting signals, never sole proof)
    let aiArtifacts = 0;
    if (/```[a-z]*\n/i.test(clean)) aiArtifacts++;
    if (/\b(Here is the|Below is a|Output the result to the console|This program demonstrates)\b/i.test(clean)) aiArtifacts++;
    if (stats.largeBursts >= 2) aiArtifacts++;

    let verdict = 'HUMAN-TYPED';
    let badge = '✅ HUMAN-TYPED';
    let reasons = [];

    if (pastePct >= 45 || (totalChars >= 120 && stats.keystrokes < totalChars * 0.25) || (pastePct >= 25 && aiArtifacts >= 1)) {
      verdict = 'HIGH_PASTE_POSSIBLE_AI';
      badge = `🚨 HIGH PASTE / POSSIBLE AI (${pastePct}% pasted)`;
      if (pastePct >= 45) reasons.push(`${pastePct}% pasted`);
      if (totalChars >= 120 && stats.keystrokes < totalChars * 0.25) reasons.push('very low manual keystrokes');
      if (aiArtifacts >= 1) reasons.push('AI/markdown copy pattern');
    } else if (pastePct >= 15 || (stats.tabSwitches >= 4 && pastePct >= 10) || (wpm > 140 && totalChars >= 100)) {
      verdict = 'MIXED_PARTIAL_PASTE';
      badge = `⚠️ MIXED / PARTIAL PASTE (${pastePct}% pasted)`;
      if (pastePct >= 15) reasons.push(`${pastePct}% pasted`);
      if (wpm > 140) reasons.push(`high speed ${wpm} WPM`);
      if (stats.tabSwitches >= 4) reasons.push(`${stats.tabSwitches} tab switches`);
    } else {
      reasons.push(`natural typing (${stats.keystrokes} keys, ${stats.edits} edits, ${pastePct}% paste)`);
    }

    return {
      verdict,
      badge,
      totalChars,
      pastePct,
      wpm,
      activeSec,
      reasonText: reasons.join('; ')
    };
  }

  function injectTaskWorkspace(card, idx, topicId) {
    if (card.querySelector('.djj-task-workspace')) return;
    const titleEl = card.querySelector('.card-task-title');
    const taskTitle = titleEl ? titleEl.textContent.trim().replace(/\s+/g, ' ') : `Task ${idx + 1}`;

    const wrap = document.createElement('div');
    wrap.className = 'djj-task-workspace';
    wrap.style.cssText = 'margin-top:0.9rem;padding-top:0.85rem;border-top:1px dashed #C9DCEB;';
    wrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.45rem;">
        <strong style="color:#14304E;font-size:0.9rem;">✍️ Write &amp; Submit Your C Code / Answer</strong>
        <span class="djj-task-timer" style="font-size:0.82rem;font-weight:700;color:#1E69AA;background:#EFF6FB;padding:2px 8px;border-radius:999px;">⏱️ Time: 0m 00s</span>
      </div>
      <textarea class="djj-task-editor" rows="6" spellcheck="false" placeholder="Type your C program or task answer here (your active task time & typing activity are recorded for self-study evidence)..." style="width:100%;font-family:Consolas,'Courier New',monospace;font-size:0.88rem;line-height:1.45;padding:0.65rem 0.75rem;background:#18222E;color:#E2E8F0;border:1.5px solid #334155;border-radius:6px;resize:vertical;"></textarea>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;flex-wrap:wrap;margin-top:0.5rem;">
        <span class="djj-task-meta" style="font-size:0.78rem;color:#46586C;">Notice: Typing cadence &amp; paste ratio are logged to support authentic learning.</span>
        <button type="button" class="djj-task-submit" style="background:#1E69AA;color:#FFFFFF;border:none;padding:0.45rem 0.95rem;border-radius:5px;font-weight:700;font-size:0.86rem;cursor:pointer;">📤 Submit Task to Record</button>
      </div>
      <div class="djj-task-status" role="status" style="display:none;margin-top:0.55rem;padding:0.55rem 0.75rem;border-radius:6px;font-size:0.85rem;"></div>
    `;
    card.appendChild(wrap);

    const editor = wrap.querySelector('.djj-task-editor');
    const timerEl = wrap.querySelector('.djj-task-timer');
    const submitBtn = wrap.querySelector('.djj-task-submit');
    const statusEl = wrap.querySelector('.djj-task-status');

    const stats = {
      started: false,
      activeSeconds: 0,
      keystrokes: 0,
      edits: 0,
      pastedChars: 0,
      pasteEvents: 0,
      largeBursts: 0,
      tabSwitches: 0,
      lastLen: 0,
      lastInputTs: 0
    };

    let timerIv = null;
    function ensureTimerRunning() {
      if (stats.started) return;
      stats.started = true;
      timerIv = setInterval(() => {
        if (document.visibilityState === 'visible') {
          stats.activeSeconds++;
          timerEl.textContent = '⏱️ Time: ' + formatTime(stats.activeSeconds);
        }
      }, 1000);
    }

    document.addEventListener('visibilitychange', () => {
      if (stats.started && document.visibilityState === 'hidden') {
        stats.tabSwitches++;
      }
    });

    editor.addEventListener('focus', ensureTimerRunning);

    editor.addEventListener('keydown', (e) => {
      ensureTimerRunning();
      if (e.key === 'Backspace' || e.key === 'Delete') {
        stats.edits++;
      } else if (e.key.length === 1 || e.key === 'Enter' || e.key === 'Tab') {
        if (!e.ctrlKey && !e.metaKey) stats.keystrokes++;
      }
    });

    editor.addEventListener('paste', (e) => {
      ensureTimerRunning();
      const pastedText = (e.clipboardData || window.clipboardData)?.getData('text') || '';
      if (pastedText.length > 0) {
        stats.pasteEvents++;
        stats.pastedChars += pastedText.length;
        if (pastedText.length >= 40) stats.largeBursts++;
      }
    });

    editor.addEventListener('drop', (e) => {
      ensureTimerRunning();
      const droppedText = e.dataTransfer?.getData('text') || '';
      if (droppedText.length > 0) {
        stats.pasteEvents++;
        stats.pastedChars += droppedText.length;
        if (droppedText.length >= 40) stats.largeBursts++;
      }
    });

    editor.addEventListener('input', () => {
      const now = Date.now();
      const curLen = editor.value.length;
      const delta = curLen - stats.lastLen;
      // Detect non-paste programmatic/extension bursts (>25 chars inserted in <120ms)
      if (delta >= 25 && stats.lastInputTs && (now - stats.lastInputTs) < 120) {
        stats.pastedChars += delta;
        stats.largeBursts++;
      }
      stats.lastLen = curLen;
      stats.lastInputTs = now;
    });

    submitBtn.addEventListener('click', async () => {
      const code = editor.value.trim();
      if (code.length < 10) {
        statusEl.style.display = 'block';
        statusEl.style.background = '#FEF2F2';
        statusEl.style.color = '#991B1B';
        statusEl.style.border = '1px solid #FCA5A5';
        statusEl.textContent = 'Please write at least 10 characters of your C code or task solution before submitting.';
        return;
      }

      const analysis = analyzeAuthorship(code, stats);
      const timeLabel = formatTime(analysis.activeSec);
      const scoreSummary = `${analysis.badge} | Time: ${timeLabel}`;
      const snippet = code.replace(/\s+/g, ' ').slice(0, 100);
      const detail = `${taskTitle} | Chars:${analysis.totalChars} | Keys:${stats.keystrokes} | Edits:${stats.edits} | Paste:${analysis.pastePct}% (${stats.pasteEvents}x) | Tabs:${stats.tabSwitches} | ${analysis.reasonText} | Code: ${snippet}`;

      statusEl.style.display = 'block';
      statusEl.style.background = '#FFF8E6';
      statusEl.style.color = '#7A5200';
      statusEl.style.border = '1px solid #E1AB37';
      statusEl.textContent = '☁️ Recording your task submission & time to lecturer dashboard...';
      submitBtn.disabled = true;

      let res = { ok: false };
      if (typeof DJMTracker !== 'undefined' && DJMTracker.logRecord) {
        res = await DJMTracker.logRecord('Task Submission', topicId, scoreSummary, detail);
      }

      submitBtn.disabled = false;
      if (res && res.ok) {
        statusEl.style.background = analysis.verdict === 'HIGH_PASTE_POSSIBLE_AI' ? '#FEF2F2' : '#E8F6EC';
        statusEl.style.color = analysis.verdict === 'HIGH_PASTE_POSSIBLE_AI' ? '#991B1B' : '#14532D';
        statusEl.style.border = analysis.verdict === 'HIGH_PASTE_POSSIBLE_AI' ? '1px solid #FCA5A5' : '1px solid #86EFAC';
        statusEl.textContent = `✅ Submitted & logged! (${scoreSummary})`;
      } else {
        statusEl.style.background = '#FEF2F2';
        statusEl.style.color = '#991B1B';
        statusEl.style.border = '1px solid #FCA5A5';
        statusEl.textContent = '⚠️ Could not sync to Google Sheets right now. Please check your internet connection and try again.';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card-task');
    if (!cards.length) return;
    const topicId = detectTopicId();
    cards.forEach((card, idx) => injectTaskWorkspace(card, idx, topicId));
  });
})();
