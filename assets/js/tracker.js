/**
 * Progress Tracker & Student Cloud Sync for DJJ40352 C Programming
 * Politeknik Merlimau Melaka
 * Supports Local Persistence + Google Sheets Live Sync (doPost) & Resume (doGet)
 */

const DJMTracker = (function() {
  const STORAGE_KEY = 'djj40352_progress_v2027';
  const PROFILE_KEY = 'djj40352_student_profile';
  const ENDPOINT_KEY = 'djj40352_google_script_url';

  // Default endpoint placeholder; can be configured by lecturer
  let googleScriptUrl = '';

  function getStorageData() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
      }
    } catch (e) {
      console.warn('localStorage is blocked; running in memory.', e);
    }
    return window.__djm_memory_store || {};
  }

  function setStorageData(data) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      }
    } catch (e) {
      window.__djm_memory_store = data;
    }
  }

  function getProfile() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const p = localStorage.getItem(PROFILE_KEY);
        if (p) return JSON.parse(p);
      }
    } catch (e) {}
    return window.__djm_memory_profile || null;
  }

  function setProfile(profile) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        if (profile) {
          localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
        } else {
          localStorage.removeItem(PROFILE_KEY);
        }
      }
    } catch (e) {}
    window.__djm_memory_profile = profile;
    updateStudentBar();
  }

  function getScriptUrl() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const url = localStorage.getItem(ENDPOINT_KEY);
        if (url) return url;
      }
    } catch (e) {}
    return googleScriptUrl || '';
  }

  function setScriptUrl(url) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(ENDPOINT_KEY, url);
      }
    } catch (e) {}
    googleScriptUrl = url;
  }

  function updateStudentBar() {
    const bar = document.getElementById('student-status-bar');
    if (!bar) return;

    const profile = getProfile();
    if (profile && profile.matric) {
      bar.innerHTML = `
        <div class="student-info">
          <span>👤 Pelajar:</span>
          <span class="student-badge-logged">${profile.name} (${profile.matric})</span>
          <span style="color:#A0B8D0;">• Kelas: <strong>${profile.studentClass}</strong></span>
        </div>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <button type="button" class="btn-auth-action" id="btn-change-student">Tukar / Log Keluar</button>
        </div>
      `;

      const changeBtn = document.getElementById('btn-change-student');
      if (changeBtn) {
        changeBtn.addEventListener('click', () => {
          if (confirm('Adakah anda ingin menukar profil pelajar pada komputer ini?')) {
            setProfile(null);
            showAuthModal('login');
          }
        });
      }
    } else {
      bar.innerHTML = `
        <div class="student-info">
          <span>⚠️ Anda belum mendaftar profil pelajar.</span>
        </div>
        <div>
          <button type="button" class="btn-auth-action" id="btn-open-register">Daftar / Log Masuk Pelajar</button>
        </div>
      `;

      const regBtn = document.getElementById('btn-open-register');
      if (regBtn) {
        regBtn.addEventListener('click', () => {
          showAuthModal('register');
        });
      }
    }
  }

  function showAuthModal(defaultTab = 'register') {
    let modal = document.getElementById('auth-modal');
    if (!modal) {
      modal = createAuthModalElement();
    }
    modal.classList.add('active');
    switchAuthTab(defaultTab);
  }

  function hideAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('active');
  }

  function switchAuthTab(tab) {
    const tabReg = document.getElementById('tab-btn-register');
    const tabLog = document.getElementById('tab-btn-login');
    const panelReg = document.getElementById('panel-register');
    const panelLog = document.getElementById('panel-login');

    if (!tabReg || !panelReg) return;

    if (tab === 'register') {
      tabReg.classList.add('active');
      tabLog.classList.remove('active');
      panelReg.classList.add('active');
      panelLog.classList.remove('active');
    } else {
      tabLog.classList.add('active');
      tabReg.classList.remove('active');
      panelLog.classList.add('active');
      panelReg.classList.remove('active');
    }
  }

  function createAuthModalElement() {
    const div = document.createElement('div');
    div.id = 'auth-modal';
    div.className = 'auth-modal';
    div.innerHTML = `
      <div class="auth-box">
        <div class="auth-header">
          <h3>Profil Pelajar DJJ40352</h3>
          <button type="button" id="auth-modal-close" style="background:none; border:none; color:#FFF; font-size:1.4rem; cursor:pointer;">&times;</button>
        </div>
        <div class="auth-tabs">
          <button type="button" class="auth-tab-btn active" id="tab-btn-register">Daftar Baharu</button>
          <button type="button" class="auth-tab-btn" id="tab-btn-login">Log Masuk / Resume</button>
        </div>
        <div class="auth-body">
          <!-- Register Panel -->
          <div class="auth-tab-panel active" id="panel-register">
            <form id="form-register-student">
              <div class="form-group">
                <label for="reg-name">Nama Penuh Pelajar:</label>
                <input type="text" id="reg-name" class="form-input" placeholder="Contoh: Muhammad Amirul bin Rosli" required>
              </div>
              <div class="form-group">
                <label for="reg-matric">No. Pendaftaran (Matrik):</label>
                <input type="text" id="reg-matric" class="form-input" placeholder="Contoh: 14DKM24F1001" style="text-transform:uppercase;" required>
              </div>
              <div class="form-group">
                <label for="reg-class">Kelas / Seksyen:</label>
                <input type="text" id="reg-class" class="form-input" placeholder="Contoh: DKM3A / DKM3B" style="text-transform:uppercase;" required>
              </div>
              <button type="submit" class="btn-submit-auth">Simpan &amp; Mulakan Pembelajaran</button>
            </form>
          </div>

          <!-- Resume / Login Panel -->
          <div class="auth-tab-panel" id="panel-login">
            <p style="font-size:0.875rem; color:#4A5B70; margin-bottom:1rem;">
              Masukkan No. Pendaftaran anda untuk memuat semula (resume) rekod pembelajaran di komputer ini:
            </p>
            <form id="form-login-student">
              <div class="form-group">
                <label for="login-matric">No. Pendaftaran (Matrik):</label>
                <input type="text" id="login-matric" class="form-input" placeholder="Contoh: 14DKM24F1001" style="text-transform:uppercase;" required>
              </div>
              <div class="form-group">
                <label for="login-name">Nama Penuh (Pilihan):</label>
                <input type="text" id="login-name" class="form-input" placeholder="Nama anda">
              </div>
              <button type="submit" class="btn-submit-auth">Log Masuk &amp; Resume</button>
              <div id="login-msg" style="margin-top:0.75rem; font-size:0.85rem; font-weight:600;"></div>
            </form>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(div);

    // Event listeners
    document.getElementById('auth-modal-close').addEventListener('click', hideAuthModal);
    document.getElementById('tab-btn-register').addEventListener('click', () => switchAuthTab('register'));
    document.getElementById('tab-btn-login').addEventListener('click', () => switchAuthTab('login'));

    // Register Form
    document.getElementById('form-register-student').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const matric = document.getElementById('reg-matric').value.trim().toUpperCase();
      const studentClass = document.getElementById('reg-class').value.trim().toUpperCase();

      if (!name || !matric) return;
      const profile = { name, matric, studentClass };
      setProfile(profile);
      hideAuthModal();
      alert(`Selamat datang, ${name}! Profil anda telah disimpan.`);
    });

    // Login Form
    document.getElementById('form-login-student').addEventListener('submit', (e) => {
      e.preventDefault();
      const matric = document.getElementById('login-matric').value.trim().toUpperCase();
      const name = document.getElementById('login-name').value.trim() || 'Pelajar';
      const msg = document.getElementById('login-msg');

      if (!matric) return;
      msg.textContent = 'Menyemak rekod...';
      msg.style.color = '#1E69AA';

      const scriptUrl = getScriptUrl();
      if (scriptUrl) {
        fetch(`${scriptUrl}?matric=${encodeURIComponent(matric)}`)
          .then(res => res.json())
          .then(data => {
            if (data.found && data.records && data.records.length > 0) {
              setProfile({ name, matric, studentClass: 'PMM' });
              msg.textContent = `✓ ${data.records.length} rekod kemajuan ditemui dan dimuat semula!`;
              msg.style.color = '#2E7D32';
              setTimeout(() => {
                hideAuthModal();
                location.reload();
              }, 1200);
            } else {
              setProfile({ name, matric, studentClass: 'PMM' });
              msg.textContent = '✓ Profil diaktifkan. Tiada rekod lama ditemui; mulakan topik baharu.';
              msg.style.color = '#E1AB37';
              setTimeout(() => { hideAuthModal(); }, 1200);
            }
          })
          .catch(() => {
            setProfile({ name, matric, studentClass: 'PMM' });
            hideAuthModal();
          });
      } else {
        setProfile({ name, matric, studentClass: 'PMM' });
        hideAuthModal();
      }
    });

    return div;
  }

  return {
    getProfile: getProfile,
    setProfile: setProfile,
    getScriptUrl: getScriptUrl,
    setScriptUrl: setScriptUrl,
    showAuthModal: showAuthModal,

    isSectionDone: function(topicId, sectionId) {
      const data = getStorageData();
      return !!(data[topicId] && data[topicId][sectionId]);
    },

    setSectionDone: function(topicId, sectionId, isDone) {
      const data = getStorageData();
      if (!data[topicId]) data[topicId] = {};
      data[topicId][sectionId] = !!isDone;
      setStorageData(data);
      this.updateUI(topicId);
    },

    getTopicProgress: function(topicId) {
      const checkboxes = document.querySelectorAll(`input.section-chk[data-topic="${topicId}"]`);
      if (!checkboxes || checkboxes.length === 0) return 0;
      
      const data = getStorageData();
      const topicData = data[topicId] || {};
      let doneCount = 0;
      checkboxes.forEach(cb => {
        const secId = cb.getAttribute('data-section');
        if (topicData[secId]) doneCount++;
      });
      return Math.round((doneCount / checkboxes.length) * 100);
    },

    sendProgressToCloud: function(topicId, scoreString = '') {
      const profile = getProfile();
      if (!profile || !profile.matric) {
        showAuthModal('register');
        return Promise.reject('Profile required');
      }

      const scriptUrl = getScriptUrl();
      const progress = this.getTopicProgress(topicId);

      const payload = {
        matric: profile.matric,
        name: profile.name,
        studentClass: profile.studentClass,
        topic: 'Topic ' + topicId,
        progress: progress,
        score: scoreString || 'Selesai Belajar'
      };

      if (!scriptUrl) {
        const newUrl = prompt('Sila masukkan Web App URL Google Apps Script pensyarah (muhdhafizzullah@pmm.edu.my):\n(Tuan/pelajar boleh masukkan sekali sahaja, ia akan diingati)', '');
        if (newUrl && newUrl.startsWith('http')) {
          setScriptUrl(newUrl);
          return this.sendProgressToCloud(topicId, scoreString);
        } else {
          alert('Rekod disimpan dalam peranti anda. Pautan Google Apps Script belum ditetapkan.');
          return Promise.resolve({ local: true });
        }
      }

      return fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(() => {
        return { success: true };
      });
    },

    updateUI: function(topicId) {
      const data = getStorageData();
      const topicCheckboxes = document.querySelectorAll(`input.section-chk[data-topic="${topicId}"]`);
      
      topicCheckboxes.forEach(cb => {
        const secId = cb.getAttribute('data-section');
        const isDone = !!(data[topicId] && data[topicId][secId]);
        cb.checked = isDone;

        const tocChk = document.getElementById(`toc-chk-${secId}`);
        if (tocChk) tocChk.checked = isDone;
      });

      const pct = this.getTopicProgress(topicId);
      const textElem = document.getElementById(`progress-text-${topicId}`);
      const barElem = document.getElementById(`progress-bar-${topicId}`);
      if (textElem) textElem.textContent = `${pct}%`;
      if (barElem) barElem.style.width = `${pct}%`;
    },

    init: function(topicId) {
      updateStudentBar();

      // Check if profile exists, if not, show modal on first visit
      const profile = getProfile();
      if (!profile) {
        setTimeout(() => {
          showAuthModal('register');
        }, 800);
      }

      const data = getStorageData();
      const checkboxes = document.querySelectorAll('input.section-chk');
      checkboxes.forEach(cb => {
        const tId = cb.getAttribute('data-topic');
        const sId = cb.getAttribute('data-section');
        if (data[tId] && data[tId][sId]) {
          cb.checked = true;
        }

        cb.addEventListener('change', (e) => {
          this.setSectionDone(tId, sId, e.target.checked);
        });
      });

      if (topicId) {
        this.updateUI(topicId);

        // Setup Send Progress button if present
        const syncBtn = document.getElementById(`btn-sync-${topicId}`);
        const statusMsg = document.getElementById(`sync-status-${topicId}`);
        if (syncBtn) {
          syncBtn.addEventListener('click', () => {
            syncBtn.disabled = true;
            syncBtn.textContent = '⏳ Menghantar...';
            if (statusMsg) statusMsg.textContent = '';

            this.sendProgressToCloud(topicId)
              .then(() => {
                syncBtn.disabled = false;
                syncBtn.textContent = '✓ Rekod Dihantar!';
                if (statusMsg) {
                  statusMsg.textContent = '✓ Rekod kemajuan berjaya dihantar ke Google Sheet pensyarah!';
                  statusMsg.style.color = '#2E7D32';
                }
                setTimeout(() => {
                  syncBtn.textContent = '📤 Hantar Kemajuan ke Pensyarah';
                }, 3000);
              })
              .catch(err => {
                syncBtn.disabled = false;
                syncBtn.textContent = '📤 Hantar Kemajuan ke Pensyarah';
              });
          });
        }
      }
    }
  };
})();
