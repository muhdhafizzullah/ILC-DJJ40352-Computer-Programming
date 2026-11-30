/**
 * Main Application Logic for DJJ40352 C Programming Interactive Notes
 * Politeknik Merlimau Melaka
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Collapsible Sections
  const sectionHeaders = document.querySelectorAll('.section-header');
  sectionHeaders.forEach(header => {
    header.addEventListener('click', (e) => {
      // Do not trigger toggle if clicked on the "Mark as done" checkbox/label
      if (e.target.closest('.section-done-control')) return;
      
      const section = header.closest('.topic-section');
      if (section) {
        section.classList.toggle('open');
      }
    });
  });

  // 2. Copy Code Button
  const copyButtons = document.querySelectorAll('.btn-copy-code');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const wrapper = btn.closest('.code-block-wrapper');
      if (!wrapper) return;
      const codeElem = wrapper.querySelector('pre code');
      if (!codeElem) return;

      const codeText = codeElem.innerText;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codeText).then(() => {
          const originalText = btn.textContent;
          btn.textContent = 'Copied!';
          btn.style.backgroundColor = '#28a745';
          btn.style.color = '#FFFFFF';
          setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
          }, 2000);
        }).catch(err => {
          fallbackCopyText(codeText, btn);
        });
      } else {
        fallbackCopyText(codeText, btn);
      }
    });
  });

  function fallbackCopyText(text, btn) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      const originalText = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = originalText; }, 2000);
    } catch (err) {
      alert('Could not copy automatically. Please select the code manually.');
    }
    document.body.removeChild(textArea);
  }

  // 3. Predict the Output Widgets
  const predictBtns = document.querySelectorAll('.predict-btn-reveal');
  predictBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const widget = btn.closest('.predict-widget');
      if (!widget) return;
      const revealBox = widget.querySelector('.predict-reveal-box');
      if (!revealBox) return;

      const isHidden = window.getComputedStyle(revealBox).display === 'none';
      if (isHidden) {
        revealBox.classList.add('show');
        revealBox.style.display = 'block';
        btn.textContent = 'Hide Answer';
      } else {
        revealBox.classList.remove('show');
        revealBox.style.display = 'none';
        btn.textContent = 'Reveal Expected Output';
      }
    });
  });

  // 4. Your Task - Hint Toggle
  const hintBtns = document.querySelectorAll('.btn-toggle-hint');
  hintBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.card-task');
      if (!card) return;
      const hintContent = card.querySelector('.task-hint-content');
      if (!hintContent) return;

      const isHidden = window.getComputedStyle(hintContent).display === 'none';
      if (isHidden) {
        hintContent.classList.add('show');
        hintContent.style.display = 'block';
        btn.textContent = 'Hide Hint';
      } else {
        hintContent.classList.remove('show');
        hintContent.style.display = 'none';
        btn.textContent = '💡 Show Hint';
      }
    });
  });

  // 5. Global Search Functionality
  const searchInput = document.getElementById('global-search-input');
  const searchModal = document.getElementById('search-modal');
  const modalInput = document.getElementById('modal-search-input');
  const modalClose = document.getElementById('modal-search-close');
  const resultsContainer = document.getElementById('modal-search-results');

  function openSearchModal(initialQuery = '') {
    if (!searchModal) return;
    searchModal.classList.add('active');
    if (modalInput) {
      modalInput.value = initialQuery;
      modalInput.focus();
      renderSearchResults(initialQuery);
    }
  }

  function closeSearchModal() {
    if (!searchModal) return;
    searchModal.classList.remove('active');
  }

  if (searchInput) {
    searchInput.addEventListener('focus', () => {
      openSearchModal(searchInput.value);
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeSearchModal);
  }

  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearchModal();
    });
  }

  // Keyboard shortcut '/'
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape' && searchModal && searchModal.classList.contains('active')) {
      closeSearchModal();
    }
  });

  if (modalInput) {
    modalInput.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });
  }

  function renderSearchResults(query) {
    if (!resultsContainer) return;
    const cleanQuery = (query || '').trim().toLowerCase();
    if (!cleanQuery) {
      resultsContainer.innerHTML = '<li class="search-result-item" style="color:#718096;">Type keyword to search topics, code, concepts, and glossary...</li>';
      return;
    }

    if (typeof DJM_SEARCH_INDEX === 'undefined') {
      resultsContainer.innerHTML = '<li class="search-result-item">Search index loading...</li>';
      return;
    }

    const matches = DJM_SEARCH_INDEX.filter(item => {
      return item.title.toLowerCase().includes(cleanQuery) ||
             item.snippet.toLowerCase().includes(cleanQuery) ||
             (item.keywords && item.keywords.toLowerCase().includes(cleanQuery));
    }).slice(0, 10);

    if (matches.length === 0) {
      resultsContainer.innerHTML = `<li class="search-result-item" style="color:#718096;">No matching content found for "<strong>${cleanQuery}</strong>".</li>`;
      return;
    }

    let html = '';
    matches.forEach(m => {
      html += `
        <li class="search-result-item">
          <a href="${m.url}">
            <div class="search-result-title">${m.topic ? `<span class="badge" style="background:#EFF6FB;color:#1E69AA;font-size:0.75rem;padding:2px 6px;border-radius:4px;margin-right:6px;">${m.topic}</span>` : ''}${m.title}</div>
            <div class="search-result-snippet">${m.snippet}</div>
          </a>
        </li>
      `;
    });
    resultsContainer.innerHTML = html;
  }
});
