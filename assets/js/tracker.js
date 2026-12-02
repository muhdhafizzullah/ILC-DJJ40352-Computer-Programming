/**
 * Progress Tracker & Google Sheets Cloud Logger for DJJ40352 – C Programming ILC
 * - Optional localStorage section tracker inside try/catch (memory fallback inside iframes)
 * - Default Web App endpoint embedded for logging Quiz & Paper-Work Auto-Checker scores
 */

const DJMTracker = (function () {
  const STORAGE_KEY = 'djj40352_progress_v2027_e1';
  const DEFAULT_ENDPOINT =
    (window.DJJ_AUTH_CONFIG && window.DJJ_AUTH_CONFIG.AUTH_API_URL) ||
    'https://script.google.com/macros/s/AKfycbx6p--7C3YQPqq-xWuReqtsXH2wakBqeDMakslCBOZwTh5GeHtluDKp8qEki_m0qNaD/exec';

  let memoryStore = {};
  let storageAvailable = true;

  function loadAll() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? parsed : {};
      }
    } catch (e) {
      storageAvailable = false;
    }
    return memoryStore;
  }

  function saveAll(data) {
    memoryStore = data;
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      }
    } catch (e) {
      storageAvailable = false;
    }
  }

  function isSectionDone(topicId, sectionId) {
    const all = loadAll();
    const key = 't' + topicId;
    return !!(all[key] && all[key][sectionId]);
  }

  function setSectionDone(topicId, sectionId, done) {
    const all = loadAll();
    const key = 't' + topicId;
    if (!all[key] || typeof all[key] !== 'object') all[key] = {};
    all[key][sectionId] = !!done;
    saveAll(all);
  }

  function getTopicPercent(topicId, totalSections) {
    if (!totalSections || totalSections <= 0) return 0;
    const all = loadAll();
    const map = all['t' + topicId] || {};
    let count = 0;
    Object.keys(map).forEach((k) => {
      if (map[k]) count++;
    });
    return Math.min(100, Math.round((count / totalSections) * 100));
  }

  function getEndpoint() {
    if (window.DJJAuth && typeof window.DJJAuth.getApiUrl === 'function') {
      return window.DJJAuth.getApiUrl();
    }
    return DEFAULT_ENDPOINT;
  }

  async function logRecord(activity, topicId, scoreStr, detail) {
    try {
      const sess = window.DJJAuth ? window.DJJAuth.loadSession() : null;
      const endpoint = getEndpoint();
      if (!sess || !sess.token || !endpoint) return { ok: false };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        body: JSON.stringify({
          action: 'log_progress',
          token: sess.token,
          activity: String(activity || 'Quiz'),
          topic: 'Topic ' + topicId,
          progress: String(activity || '100%'),
          score: String(scoreStr || ''),
          detail: String(detail || '')
        })
      });
      return await res.json();
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  function initTopicPage(topicId) {
    const checkboxes = document.querySelectorAll('.section-done-checkbox');
    if (!checkboxes.length) return;

    function refreshUI() {
      let doneCount = 0;
      checkboxes.forEach((cb) => {
        const secId = cb.getAttribute('data-section-id');
        const checked = cb.checked;
        if (checked) doneCount++;
        const tocLink = document.querySelector(`.toc-list a[href="#${secId}"]`);
        if (tocLink) tocLink.classList.toggle('toc-done', checked);
      });

      const pct = Math.round((doneCount / checkboxes.length) * 100);
      const pctEl = document.getElementById('topic-progress-pct');
      const fillEl = document.getElementById('topic-progress-fill');
      const noteEl = document.getElementById('topic-progress-note');
      if (pctEl) pctEl.textContent = pct + '%';
      if (fillEl) fillEl.style.width = pct + '%';
      if (noteEl && !storageAvailable) {
        noteEl.textContent = 'Progress is kept for this session (browser storage is unavailable).';
      }
    }

    checkboxes.forEach((cb) => {
      const secId = cb.getAttribute('data-section-id');
      cb.checked = isSectionDone(topicId, secId);
      cb.addEventListener('change', () => {
        setSectionDone(topicId, secId, cb.checked);
        refreshUI();
      });
    });

    refreshUI();
  }

  function initHomePage(topicTotals) {
    if (!topicTotals || typeof topicTotals !== 'object') return;
    let totalDonePct = 0;
    const ids = Object.keys(topicTotals);
    ids.forEach((tid) => {
      const pct = getTopicPercent(tid, topicTotals[tid]);
      totalDonePct += pct;
      const pctEl = document.getElementById('home-pct-t' + tid);
      const fillEl = document.getElementById('home-fill-t' + tid);
      if (pctEl) pctEl.textContent = pct + '%';
      if (fillEl) fillEl.style.width = pct + '%';
    });
    const overall = ids.length ? Math.round(totalDonePct / ids.length) : 0;
    const overallPctEl = document.getElementById('overall-progress-pct');
    const overallFillEl = document.getElementById('overall-progress-fill');
    if (overallPctEl) overallPctEl.textContent = overall + '%';
    if (overallFillEl) overallFillEl.style.width = overall + '%';
  }

  return {
    DEFAULT_ENDPOINT,
    initTopicPage,
    initHomePage,
    getTopicPercent,
    logRecord
  };
})();
