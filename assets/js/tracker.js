/**
 * Optional Progress Tracker for DJJ40352 – Computer Programming
 * Uses localStorage inside try/catch; degrades gracefully to in-memory storage
 * when localStorage is empty or blocked (e.g., inside a Google Sites iframe).
 */

const DJMTracker = (function () {
  const STORAGE_KEY = 'djj40352_progress_v2027_e1';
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
    if (!all[key] || typeof all[key] !== 'object') {
      all[key] = {};
    }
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
        if (tocLink) {
          tocLink.classList.toggle('toc-done', checked);
        }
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
    initTopicPage,
    initHomePage,
    getTopicPercent
  };
})();
