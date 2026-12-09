/**
 * Core Interactive UI for DJJ40352 – Computer Programming
 * Politeknik Merlimau Melaka (PMM)
 * - Collapsible sections (keyboard & screen-reader accessible)
 * - Mobile TOC drawer
 * - Copy code button (no in-site C execution)
 * - Predict the Output reveal widget
 * - Your Task hint toggle
 * - Cross-topic search modal
 * - Iframe detection for Google Sites embedding
 */

document.addEventListener('DOMContentLoaded', () => {
  // 0. Detect iframe (e.g., Google Sites Embed > By URL)
  try {
    if (window.self !== window.top) {
      document.body.classList.add('in-iframe');
    }
  } catch (e) {
    document.body.classList.add('in-iframe');
  }

  // 0B. Dynamically load Task Time & Authorship Telemetry and Learning Progression Studios if needed
  if (document.querySelector('.card-task') && !document.querySelector('script[src*="task-telemetry.js"]')) {
    const sc = document.createElement('script');
    sc.src = 'assets/js/task-telemetry.js';
    document.body.appendChild(sc);
  }
  if ((document.querySelector('[data-djj-video]') || document.querySelector('[data-djj-visual]')) && !document.querySelector('script[src*="learning-progression.js"]')) {
    const lp = document.createElement('script');
    lp.src = 'assets/js/learning-progression.js';
    document.body.appendChild(lp);
  }

  // 1. Collapsible sections
  document.querySelectorAll('.section-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const section = btn.closest('.topic-section');
      if (!section) return;
      const isOpen = section.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // Expand / Collapse all buttons
  const expandAllBtn = document.getElementById('btn-expand-all');
  const collapseAllBtn = document.getElementById('btn-collapse-all');
  if (expandAllBtn) {
    expandAllBtn.addEventListener('click', () => {
      document.querySelectorAll('.topic-section').forEach((sec) => {
        sec.classList.add('open');
        const btn = sec.querySelector('.section-toggle-btn');
        if (btn) btn.setAttribute('aria-expanded', 'true');
      });
    });
  }
  if (collapseAllBtn) {
    collapseAllBtn.addEventListener('click', () => {
      document.querySelectorAll('.topic-section').forEach((sec) => {
        sec.classList.remove('open');
        const btn = sec.querySelector('.section-toggle-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Open target section when clicking TOC link or loading with #hash
  function openSectionByHash(hash) {
    if (!hash || hash.length < 2) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    const section = target.classList.contains('topic-section')
      ? target
      : target.closest('.topic-section');
    if (section) {
      section.classList.add('open');
      const btn = section.querySelector('.section-toggle-btn');
      if (btn) btn.setAttribute('aria-expanded', 'true');
    }
  }

  document.querySelectorAll('.toc-list a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      openSectionByHash(link.getAttribute('href'));
    });
  });
  if (window.location.hash) {
    openSectionByHash(window.location.hash);
  }

  // Mobile TOC toggle
  const tocToggle = document.getElementById('toc-mobile-toggle');
  const tocBody = document.getElementById('toc-body');
  if (tocToggle && tocBody) {
    tocToggle.addEventListener('click', () => {
      const open = tocBody.classList.toggle('open');
      tocToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Desktop / Tablet Left Sidebar Hide & Expand Toggle (remembers preference)
  const topicLayout = document.querySelector('.topic-layout');
  const tocSidebar = document.querySelector('.toc-sidebar');
  const tocHeaderRow = document.querySelector('.toc-header-row');
  if (topicLayout && tocSidebar && tocHeaderRow) {
    const TOC_COLLAPSE_KEY = 'djj40352_toc_collapsed_v1';

    const hideBtn = document.createElement('button');
    hideBtn.type = 'button';
    hideBtn.className = 'toc-desktop-toggle';
    hideBtn.setAttribute('aria-label', 'Hide Topic Contents sidebar');
    hideBtn.title = 'Hide sidebar for wider reading view';
    hideBtn.innerHTML = '&#9664; Hide';
    tocHeaderRow.appendChild(hideBtn);

    const expandBtn = document.createElement('button');
    expandBtn.type = 'button';
    expandBtn.className = 'toc-expand-rail-btn';
    expandBtn.setAttribute('aria-label', 'Expand Topic Contents sidebar');
    expandBtn.title = 'Expand Topic Contents sidebar';
    expandBtn.innerHTML = '&#9654;';
    tocSidebar.insertBefore(expandBtn, tocSidebar.firstChild);

    function setSidebarCollapsed(collapsed) {
      topicLayout.classList.toggle('toc-collapsed', collapsed);
      hideBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      expandBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      try {
        window.localStorage.setItem(TOC_COLLAPSE_KEY, collapsed ? '1' : '0');
      } catch (e) {}
    }

    hideBtn.addEventListener('click', () => setSidebarCollapsed(true));
    expandBtn.addEventListener('click', () => setSidebarCollapsed(false));

    try {
      if (window.localStorage.getItem(TOC_COLLAPSE_KEY) === '1') {
        setSidebarCollapsed(true);
      }
    } catch (e) {}
  }

  // 2. Copy Code button
  document.querySelectorAll('.btn-copy-code').forEach((btn) => {
    btn.addEventListener('click', () => {
      const wrapper = btn.closest('.code-block-wrapper');
      const codeEl = wrapper ? wrapper.querySelector('pre code') : null;
      if (!codeEl) return;
      const text = codeEl.textContent;

      function showCopied() {
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = orig;
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showCopied).catch(() => fallbackCopy(text, showCopied));
      } else {
        fallbackCopy(text, showCopied);
      }
    });
  });

  function fallbackCopy(text, onSuccess) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch (e) {
      // Ignore if copy is blocked
    }
    document.body.removeChild(ta);
  }

  // 3. Predict the Output widgets
  document.querySelectorAll('.btn-predict-reveal').forEach((btn) => {
    btn.addEventListener('click', () => {
      const widget = btn.closest('.predict-widget');
      const revealBox = widget ? widget.querySelector('.predict-reveal-box') : null;
      if (!revealBox) return;
      const shown = revealBox.classList.toggle('show');
      btn.setAttribute('aria-expanded', shown ? 'true' : 'false');
      btn.textContent = shown ? 'Hide Expected Output' : 'Reveal Expected Output';
    });
  });

  // 4. Your Task hint toggles
  document.querySelectorAll('.btn-toggle-hint').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.card-task');
      const hint = card ? card.querySelector('.task-hint-content') : null;
      if (!hint) return;
      const shown = hint.classList.toggle('show');
      btn.setAttribute('aria-expanded', shown ? 'true' : 'false');
      btn.textContent = shown ? 'Hide Hint' : 'Show Hint';
    });
  });

  // 5. Global Search Modal
  const searchInput = document.getElementById('global-search-input');
  const searchModal = document.getElementById('search-modal');
  const modalInput = document.getElementById('modal-search-input');
  const modalClose = document.getElementById('modal-search-close');
  const resultsList = document.getElementById('modal-search-results');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderResults(query) {
    if (!resultsList) return;
    const q = (query || '').trim().toLowerCase();
    if (!q) {
      resultsList.innerHTML =
        '<li class="search-result-item" style="padding:0.85rem;color:#46586C;">Type a keyword to search across Topics 1–6 and the Glossary (for example: <code>printf</code>, <code>switch</code>, <code>pointer</code>, <code>volatile</code>, <code>hysteresis</code>).</li>';
      return;
    }
    if (typeof DJJ_SEARCH_INDEX === 'undefined' || !Array.isArray(DJJ_SEARCH_INDEX)) {
      resultsList.innerHTML = '<li class="search-result-item" style="padding:0.85rem;">Search index unavailable.</li>';
      return;
    }

    const matches = DJJ_SEARCH_INDEX.filter((item) => {
      const hay = `${item.topic || ''} ${item.title || ''} ${item.snippet || ''} ${item.keywords || ''}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 15);

    if (!matches.length) {
      resultsList.innerHTML = `<li class="search-result-item" style="padding:0.85rem;color:#46586C;">No results found for "<strong>${escapeHtml(q)}</strong>".</li>`;
      return;
    }

    resultsList.innerHTML = matches
      .map(
        (m) => `
        <li class="search-result-item">
          <a href="${escapeHtml(m.url)}">
            <div class="search-result-title">${m.topic ? `[${escapeHtml(m.topic)}] ` : ''}${escapeHtml(m.title)}</div>
            <div class="search-result-snippet">${escapeHtml(m.snippet)}</div>
          </a>
        </li>`
      )
      .join('');
  }

  function openModal(initial) {
    if (!searchModal) return;
    searchModal.classList.add('active');
    if (modalInput) {
      modalInput.value = initial || '';
      modalInput.focus();
      renderResults(modalInput.value);
    }
  }

  function closeModal() {
    if (!searchModal) return;
    searchModal.classList.remove('active');
  }

  if (searchInput) {
    searchInput.addEventListener('focus', () => openModal(searchInput.value));
    searchInput.addEventListener('input', () => openModal(searchInput.value));
  }
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeModal();
    });
  }
  if (modalInput) {
    modalInput.addEventListener('input', (e) => renderResults(e.target.value));
  }
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      e.preventDefault();
      openModal('');
    } else if (e.key === 'Escape' && searchModal && searchModal.classList.contains('active')) {
      closeModal();
    }
  });
});
