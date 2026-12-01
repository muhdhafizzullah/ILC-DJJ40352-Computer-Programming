/**
 * DJJ40352 – Computer Programming | Unified Login & Email TAC Access Gate
 * Blocks all page content until the user logs in or completes Email TAC registration.
 * Roles: admin,staff (Administrator & Staff) | student (Registered Student)
 */
(function () {
  // When embedded inside Streamlit srcdoc iframe, Streamlit already enforces server-side auth.
  if (window.location.protocol === 'about:' || window.location.href.startsWith('about:srcdoc')) {
    return;
  }

  const STORAGE_KEY = 'djj40352_auth_session_v1';
  const cfg = window.DJJ_AUTH_CONFIG || {};
  const API_URL = (cfg.AUTH_API_URL || '').trim();
  const SESSION_MS = (cfg.SESSION_HOURS || 12) * 60 * 60 * 1000;

  // 1. Immediately lock page BEFORE body renders so unauthenticated users see zero content
  const lockStyle = document.createElement('style');
  lockStyle.id = 'djj-auth-style';
  lockStyle.textContent = `
    html.djj-locked body { overflow: hidden !important; background: #0E2339 !important; }
    html.djj-locked body > *:not(#djj-auth-gate) { display: none !important; }
    #djj-auth-gate {
      position: fixed; inset: 0; z-index: 99999;
      background: linear-gradient(135deg, #0E2339 0%, #14304E 55%, #1E69AA 100%);
      display: flex; align-items: center; justify-content: center;
      padding: 16px; overflow-y: auto;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .djj-auth-card {
      background: #FFFFFF; color: #1B2838; width: 100%; max-width: 460px;
      border-radius: 14px; border-top: 5px solid #E1AB37;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35); overflow: hidden;
    }
    .djj-auth-head {
      background: #14304E; color: #FFFFFF; padding: 18px 20px;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
    }
    .djj-auth-head h2 { font-size: 1.1rem; margin: 0 0 3px 0; color: #FFFFFF; }
    .djj-auth-head p { font-size: 0.82rem; margin: 0; color: #D2E3F4; }
    .djj-auth-head img { height: 42px; background: #FFF; padding: 3px 6px; border-radius: 6px; }
    .djj-auth-tabs { display: flex; background: #EFF6FB; border-bottom: 1px solid #C9DCEB; }
    .djj-auth-tab {
      flex: 1; padding: 11px; border: none; background: transparent;
      font-weight: 700; font-size: 0.92rem; color: #46586C; cursor: pointer;
    }
    .djj-auth-tab.active {
      background: #FFFFFF; color: #14304E; border-bottom: 3px solid #1E69AA;
    }
    .djj-auth-body { padding: 18px 20px 20px; }
    .djj-field { margin-bottom: 11px; }
    .djj-field label { display: block; font-size: 0.84rem; font-weight: 700; color: #14304E; margin-bottom: 4px; }
    .djj-field input {
      width: 100%; padding: 9px 11px; font-size: 0.95rem;
      border: 1.5px solid #C9DCEB; border-radius: 6px; color: #1B2838;
    }
    .djj-field input:focus { outline: none; border-color: #1E69AA; }
    .djj-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .djj-btn {
      width: 100%; padding: 10px 14px; border: none; border-radius: 6px;
      font-size: 0.95rem; font-weight: 700; cursor: pointer; margin-top: 4px;
    }
    .djj-btn-primary { background: #1E69AA; color: #FFFFFF; }
    .djj-btn-primary:hover { background: #154C7D; }
    .djj-btn-gold { background: #E1AB37; color: #14304E; }
    .djj-btn-gold:hover { background: #F0BC4D; }
    .djj-msg {
      margin-top: 10px; padding: 9px 11px; border-radius: 6px;
      font-size: 0.86rem; line-height: 1.4; display: none;
    }
    .djj-msg.error { display: block; background: #FEF2F2; color: #991B1B; border: 1px solid #FCA5A5; }
    .djj-msg.ok { display: block; background: #E8F6EC; color: #14532D; border: 1px solid #86EFAC; }
    .djj-msg.info { display: block; background: #FFF8E6; color: #7A5200; border: 1px solid #E1AB37; }
    .djj-user-bar {
      background: #0B1B2D; color: #E2E8F0; font-size: 0.84rem;
      padding: 6px 14px; display: flex; align-items: center;
      justify-content: space-between; gap: 8px; flex-wrap: wrap;
      border-bottom: 1px solid rgba(225, 171, 55, 0.35);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .djj-role-pill {
      display: inline-block; padding: 2px 8px; border-radius: 999px;
      font-size: 0.75rem; font-weight: 700; margin-left: 6px; text-transform: uppercase;
    }
    .djj-role-admin { background: #E1AB37; color: #14304E; }
    .djj-role-student { background: #1E69AA; color: #FFFFFF; }
    .djj-bar-btn {
      background: rgba(255,255,255,0.12); color: #FFFFFF; border: 1px solid rgba(255,255,255,0.28);
      padding: 3px 10px; border-radius: 5px; font-size: 0.8rem; font-weight: 600; cursor: pointer;
    }
    .djj-bar-btn:hover { background: rgba(255,255,255,0.24); }
    #djj-admin-modal {
      position: fixed; inset: 0; z-index: 99998; background: rgba(14,35,57,0.75);
      display: none; align-items: center; justify-content: center; padding: 16px;
    }
    #djj-admin-modal.open { display: flex; }
    .djj-admin-box {
      background: #FFF; color: #1B2838; width: 100%; max-width: 780px; max-height: 85vh;
      border-radius: 10px; overflow: hidden; display: flex; flex-direction: column;
    }
    .djj-admin-body { padding: 14px; overflow: auto; }
    .djj-admin-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
    .djj-admin-table th, .djj-admin-table td { border: 1px solid #D0E1F0; padding: 6px 8px; text-align: left; }
    .djj-admin-table th { background: #14304E; color: #FFF; }
  `;
  document.head.appendChild(lockStyle);

  function loadSession() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || !obj.user || !obj.expiresAt || Date.now() > obj.expiresAt) {
        window.localStorage.removeItem(STORAGE_KEY);
        return null;
      }
      return obj;
    } catch (e) {
      return null;
    }
  }

  function saveSession(user, token) {
    const obj = { user, token, expiresAt: Date.now() + SESSION_MS };
    window.DJJ_AUTH_USER = user;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (e) {}
    return obj;
  }

  function clearSession() {
    window.DJJ_AUTH_USER = null;
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  }

  async function apiCall(payload) {
    if (!API_URL) {
      // Local admin preview fallback before Apps Script URL is configured
      if (
        payload.action === 'login' &&
        String(payload.email || '').trim().toLowerCase() === (cfg.ADMIN_EMAIL || 'muhdhafizzullah@pmm.edu.my').toLowerCase() &&
        payload.password === 'Pmm2022@hafiz'
      ) {
        return {
          ok: true,
          token: 'local_admin_preview',
          user: {
            email: cfg.ADMIN_EMAIL || 'muhdhafizzullah@pmm.edu.my',
            role: 'admin,staff',
            name: 'En. Muhammad Hafizzullah',
            matric: 'STAFF-PMM',
            student_class: 'JKM'
          }
        };
      }
      return {
        ok: false,
        error: 'Auth backend URL is not configured yet. Administrator: paste your Google Apps Script Web App URL in assets/js/auth-config.js (see auth_backend/AUTH_SETUP_GUIDE.md).'
      };
    }

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  }

  function injectUserBar(session) {
    if (!document.body || document.getElementById('djj-user-bar')) return;
    const u = session.user;
    const isAdmin = String(u.role || '').toLowerCase().includes('admin');
    const isStaff = String(u.role || '').toLowerCase().includes('staff');
    const roleLabel = isAdmin && isStaff ? 'Admin & Staff' : (isAdmin ? 'Admin' : 'Student');

    const bar = document.createElement('div');
    bar.id = 'djj-user-bar';
    bar.className = 'djj-user-bar';
    bar.innerHTML = `
      <div>
        <span>👤 <strong>${u.name}</strong> (${u.email})</span>
        <span class="djj-role-pill ${isAdmin ? 'djj-role-admin' : 'djj-role-student'}">${roleLabel}</span>
      </div>
      <div style="display:flex;gap:6px;align-items:center;">
        ${isAdmin ? '<button type="button" class="djj-bar-btn" id="djj-open-admin">🔑 Admin: Users &amp; Access Codes</button>' : ''}
        <button type="button" class="djj-bar-btn" id="djj-logout-btn">🚪 Logout</button>
      </div>
    `;
    document.body.insertBefore(bar, document.body.firstChild);

    document.getElementById('djj-logout-btn').addEventListener('click', () => {
      clearSession();
      window.location.reload();
    });

    const adminBtn = document.getElementById('djj-open-admin');
    if (adminBtn) {
      adminBtn.addEventListener('click', () => openAdminModal(session.token));
    }
  }

  async function openAdminModal(token) {
    let modal = document.getElementById('djj-admin-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'djj-admin-modal';
      modal.innerHTML = `
        <div class="djj-admin-box">
          <div class="djj-auth-head">
            <div><h2>🛡️ Admin Console • Users &amp; Access Codes</h2><p>Manage registered accounts and set Lecturer Access Code expiry</p></div>
            <button type="button" class="djj-bar-btn" id="djj-close-admin">✖ Close</button>
          </div>
          <div class="djj-auth-tabs">
            <button type="button" class="djj-auth-tab active" id="djj-adm-tab-codes">🔑 Access Codes (Tempoh Luput)</button>
            <button type="button" class="djj-auth-tab" id="djj-adm-tab-users">👥 Registered Users</button>
          </div>
          <div class="djj-admin-body" id="djj-admin-body">Loading...</div>
        </div>
      `;
      document.body.appendChild(modal);
      document.getElementById('djj-close-admin').addEventListener('click', () => modal.classList.remove('open'));
    }
    modal.classList.add('open');

    const tabCodes = document.getElementById('djj-adm-tab-codes');
    const tabUsers = document.getElementById('djj-adm-tab-users');
    const bodyEl = document.getElementById('djj-admin-body');

    async function loadCodesView() {
      tabCodes.classList.add('active');
      tabUsers.classList.remove('active');
      const defDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
      const pad = n => String(n).padStart(2, '0');
      const defLocal = `${defDate.getFullYear()}-${pad(defDate.getMonth() + 1)}-${pad(defDate.getDate())}T23:59`;

      bodyEl.innerHTML = `
        <form id="djj-create-code-form" style="background:#EFF6FB;padding:12px;border-radius:8px;margin-bottom:14px;border:1px solid #C9DCEB;">
          <div style="font-weight:700;color:#14304E;margin-bottom:8px;">➕ Create / Update Access Code (Kod Akses Pelajar)</div>
          <div class="djj-row-2">
            <div class="djj-field">
              <label for="djj-new-code">Access Code (e.g. DKM3A-2026)</label>
              <input type="text" id="djj-new-code" placeholder="e.g. DJJ40352-W1" style="text-transform:uppercase;" required>
            </div>
            <div class="djj-field">
              <label for="djj-new-exp">Expiry Date &amp; Time (Tempoh Luput)</label>
              <input type="datetime-local" id="djj-new-exp" value="${defLocal}" required>
            </div>
          </div>
          <div class="djj-field">
            <label for="djj-new-label">Note / Class Label (Optional)</label>
            <input type="text" id="djj-new-label" placeholder="e.g. Sesi 1 2026/2027 - DKM3A">
          </div>
          <button type="submit" class="djj-btn djj-btn-primary">💾 Save Access Code</button>
          <div id="djj-code-msg" class="djj-msg"></div>
        </form>
        <div id="djj-codes-list">Loading access codes...</div>
      `;

      document.getElementById('djj-create-code-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const msg = document.getElementById('djj-code-msg');
        const code = document.getElementById('djj-new-code').value.trim().toUpperCase();
        const expLocal = document.getElementById('djj-new-exp').value;
        const label = document.getElementById('djj-new-label').value.trim();
        msg.className = 'djj-msg info';
        msg.textContent = 'Saving access code...';
        try {
          const resp = await apiCall({
            action: 'admin_create_access_code',
            token,
            code,
            label,
            expires_at: new Date(expLocal).toISOString()
          });
          if (!resp.ok) {
            msg.className = 'djj-msg error';
            msg.textContent = resp.error || 'Failed to save code.';
            return;
          }
          msg.className = 'djj-msg ok';
          msg.textContent = resp.message || 'Access code saved!';
          refreshCodesTable();
        } catch (err) {
          msg.className = 'djj-msg error';
          msg.textContent = 'Error: ' + err.message;
        }
      });

      async function refreshCodesTable() {
        const listEl = document.getElementById('djj-codes-list');
        try {
          const resp = await apiCall({ action: 'admin_list_access_codes', token });
          if (!resp.ok) {
            listEl.innerHTML = `<div class="djj-msg error" style="display:block;">${resp.error || 'Unable to load access codes.'}</div>`;
            return;
          }
          const rows = (resp.codes || []).map(c => {
            const expReadable = c.expires_at ? new Date(c.expires_at).toLocaleString() : '-';
            const stateTxt = c.status !== 'active' ? 'DISABLED' : (c.expired ? 'EXPIRED' : 'ACTIVE');
            const nextStatus = c.status === 'active' ? 'disabled' : 'active';
            const btnTxt = c.status === 'active' ? 'Disable' : 'Enable';
            return `
              <tr>
                <td><strong><code>${c.code}</code></strong></td>
                <td>${c.label}</td>
                <td>${expReadable}</td>
                <td><strong>${stateTxt}</strong></td>
                <td><button type="button" class="djj-bar-btn" style="background:#14304E;" data-toggle-code="${c.code}" data-next="${nextStatus}">${btnTxt}</button></td>
              </tr>`;
          }).join('');
          listEl.innerHTML = `
            <table class="djj-admin-table">
              <thead><tr><th>Access Code</th><th>Label</th><th>Expires At</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>${rows || '<tr><td colspan="5">No access codes yet.</td></tr>'}</tbody>
            </table>`;
          listEl.querySelectorAll('[data-toggle-code]').forEach(btn => {
            btn.addEventListener('click', async () => {
              await apiCall({
                action: 'admin_toggle_access_code',
                token,
                code: btn.getAttribute('data-toggle-code'),
                status: btn.getAttribute('data-next')
              });
              refreshCodesTable();
            });
          });
        } catch (e) {
          listEl.innerHTML = `<div class="djj-msg error" style="display:block;">Error: ${e.message}</div>`;
        }
      }
      refreshCodesTable();
    }

    async function loadUsersView() {
      tabUsers.classList.add('active');
      tabCodes.classList.remove('active');
      bodyEl.textContent = 'Loading registered users...';
      try {
        const resp = await apiCall({ action: 'admin_list_users', token });
        if (!resp.ok) {
          bodyEl.innerHTML = `<div class="djj-msg error" style="display:block;">${resp.error || 'Unable to load users.'}</div>`;
          return;
        }
        const rows = (resp.users || []).map(u => `
          <tr>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${u.matric} (${u.student_class})</td>
            <td><strong>${u.role}</strong></td>
            <td>${u.status}</td>
            <td><button type="button" class="djj-bar-btn" style="background:#1E69AA;" data-reset-user="${u.email}">🔑 Reset Pass</button></td>
          </tr>
        `).join('');
        bodyEl.innerHTML = `
          <p style="margin-bottom:8px;font-size:0.88rem;">Total registered accounts: <strong>${(resp.users || []).length}</strong></p>
          <div id="djj-admin-user-msg" class="djj-msg"></div>
          <table class="djj-admin-table">
            <thead><tr><th>Name</th><th>Email</th><th>Matric / Class</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        `;
        bodyEl.querySelectorAll('[data-reset-user]').forEach(btn => {
          btn.addEventListener('click', async () => {
            const targetEmail = btn.getAttribute('data-reset-user');
            const newPass = prompt(`Enter new temporary password for ${targetEmail} (min 6 characters):`);
            if (!newPass) return;
            if (newPass.length < 6) {
              alert('Password must be at least 6 characters.');
              return;
            }
            const notify = confirm(`Also email the new temporary password to ${targetEmail}?`);
            const msgEl = document.getElementById('djj-admin-user-msg');
            msgEl.className = 'djj-msg info';
            msgEl.textContent = `Resetting password for ${targetEmail}...`;
            try {
              const r = await apiCall({
                action: 'admin_reset_password',
                token,
                target_email: targetEmail,
                new_password: newPass,
                notify_email: notify
              });
              if (!r.ok) {
                msgEl.className = 'djj-msg error';
                msgEl.textContent = r.error || 'Reset failed.';
              } else {
                msgEl.className = 'djj-msg ok';
                msgEl.textContent = r.message || `Password reset for ${targetEmail}.`;
              }
            } catch (err) {
              msgEl.className = 'djj-msg error';
              msgEl.textContent = 'Error: ' + err.message;
            }
          });
        });
      } catch (e) {
        bodyEl.innerHTML = `<div class="djj-msg error" style="display:block;">Error loading users: ${e.message}</div>`;
      }
    }

    tabCodes.onclick = loadCodesView;
    tabUsers.onclick = loadUsersView;
    loadCodesView();
  }

  function renderAuthGate() {
    const gate = document.createElement('div');
    gate.id = 'djj-auth-gate';
    gate.innerHTML = `
      <div class="djj-auth-card" role="dialog" aria-modal="true" aria-labelledby="djj-auth-heading">
        <div class="djj-auth-head">
          <div>
            <h2 id="djj-auth-heading">🔒 DJJ40352 – Computer Programming</h2>
            <p>Restricted Access • Login or Register with Email TAC</p>
          </div>
          <img src="assets/img/pmm-logo.png" alt="PMM Logo" onerror="this.style.display='none'">
        </div>
        <div class="djj-auth-tabs">
          <button type="button" class="djj-auth-tab active" id="djj-tab-login">Login</button>
          <button type="button" class="djj-auth-tab" id="djj-tab-register">Register (Email TAC)</button>
        </div>
        <div class="djj-auth-body">
          <!-- Login Panel -->
          <form id="djj-login-form">
            <div class="djj-field">
              <label for="djj-login-email">Registered Email</label>
              <input type="email" id="djj-login-email" placeholder="e.g. student@gmail.com or muhdhafizzullah@pmm.edu.my" required>
            </div>
            <div class="djj-field">
              <label for="djj-login-pass">Password</label>
              <input type="password" id="djj-login-pass" placeholder="Enter your password" required>
            </div>
            <button type="submit" class="djj-btn djj-btn-primary" id="djj-login-submit">🔓 Login to Full Access</button>
            <button type="button" id="djj-open-reset-btn" style="background:none;border:none;color:#1E69AA;font-weight:700;font-size:0.86rem;cursor:pointer;margin-top:10px;width:100%;text-decoration:underline;">🔑 Forgot / Reset Password?</button>
            <div id="djj-login-msg" class="djj-msg"></div>
          </form>

          <!-- Self-Service Reset Password (Email TAC) Panel -->
          <form id="djj-reset-form" style="display:none;">
            <p style="font-size:0.84rem;color:#46586C;margin-bottom:10px;">Enter your registered email to receive a 6-digit Reset TAC.</p>
            <div class="djj-field">
              <label for="djj-reset-email">Registered Email</label>
              <input type="email" id="djj-reset-email" placeholder="Enter your registered email" required>
            </div>
            <button type="button" class="djj-btn djj-btn-gold" id="djj-send-reset-tac-btn">📧 Step 1: Send Reset TAC to Email</button>
            <div id="djj-reset-step2" style="display:none;margin-top:12px;padding-top:12px;border-top:1px dashed #C9DCEB;">
              <div class="djj-field">
                <label for="djj-reset-tac">6-Digit Reset TAC from Email</label>
                <input type="text" id="djj-reset-tac" maxlength="6" inputmode="numeric" placeholder="e.g. 482910" style="letter-spacing:4px;font-weight:700;text-align:center;">
              </div>
              <div class="djj-field">
                <label for="djj-reset-newpass">New Password (min 6 characters)</label>
                <input type="password" id="djj-reset-newpass" minlength="6" placeholder="Enter new password">
              </div>
              <button type="submit" class="djj-btn djj-btn-primary">✅ Step 2: Confirm New Password</button>
            </div>
            <button type="button" id="djj-back-login-btn" style="background:none;border:none;color:#46586C;font-weight:600;font-size:0.84rem;cursor:pointer;margin-top:10px;width:100%;">&larr; Back to Login</button>
            <div id="djj-reset-msg" class="djj-msg"></div>
          </form>

          <!-- Register + Email TAC Panel -->
          <form id="djj-reg-form" style="display:none;">
            <div class="djj-field">
              <label for="djj-reg-name">Full Name</label>
              <input type="text" id="djj-reg-name" placeholder="e.g. Muhammad Amirul bin Rosli" required>
            </div>
            <div class="djj-row-2">
              <div class="djj-field">
                <label for="djj-reg-matric">No. Pendaftaran Pelajar</label>
                <input type="text" id="djj-reg-matric" placeholder="e.g. 14DKM24F1001" style="text-transform:uppercase;" required>
              </div>
              <div class="djj-field">
                <label for="djj-reg-class">Class</label>
                <input type="text" id="djj-reg-class" placeholder="e.g. DKM3A" style="text-transform:uppercase;" required>
              </div>
            </div>
            <div class="djj-field">
              <label for="djj-reg-code">🔑 Kod Akses Pensyarah (Lecturer Access Code)</label>
              <input type="text" id="djj-reg-code" placeholder="Masukkan kod akses dari pensyarah" style="text-transform:uppercase;font-weight:700;" required>
            </div>
            <div class="djj-field">
              <label for="djj-reg-email">Email Address (TAC will be sent here)</label>
              <input type="email" id="djj-reg-email" placeholder="Enter your active email" required>
            </div>
            <div class="djj-field">
              <label for="djj-reg-pass">Create Password (min 6 characters)</label>
              <input type="password" id="djj-reg-pass" minlength="6" placeholder="Choose a password" required>
            </div>
            <button type="button" class="djj-btn djj-btn-gold" id="djj-send-tac-btn">📧 Step 1: Send 6-Digit TAC to Email</button>

            <div id="djj-tac-step" style="display:none;margin-top:12px;padding-top:12px;border-top:1px dashed #C9DCEB;">
              <div class="djj-field">
                <label for="djj-reg-tac">Enter 6-Digit TAC from Your Email</label>
                <input type="text" id="djj-reg-tac" maxlength="6" inputmode="numeric" placeholder="e.g. 482910" style="letter-spacing:4px;font-weight:700;text-align:center;">
              </div>
              <button type="submit" class="djj-btn djj-btn-primary" id="djj-verify-reg-btn">✅ Step 2: Verify TAC & Complete Registration</button>
            </div>
            <div id="djj-reg-msg" class="djj-msg"></div>
          </form>

          <p style="margin-top:14px;font-size:0.78rem;color:#46586C;text-align:center;">
            Politeknik Merlimau Melaka • Only registered students, staff &amp; administrator may access course materials.
          </p>
        </div>
      </div>
    `;
    document.body.appendChild(gate);

    const tabLogin = document.getElementById('djj-tab-login');
    const tabReg = document.getElementById('djj-tab-register');
    const loginForm = document.getElementById('djj-login-form');
    const regForm = document.getElementById('djj-reg-form');
    const resetForm = document.getElementById('djj-reset-form');
    const loginMsg = document.getElementById('djj-login-msg');
    const regMsg = document.getElementById('djj-reg-msg');
    const resetMsg = document.getElementById('djj-reset-msg');

    function showMsg(el, type, text) {
      el.className = 'djj-msg ' + type;
      el.textContent = text;
    }

    tabLogin.addEventListener('click', () => {
      tabLogin.classList.add('active');
      tabReg.classList.remove('active');
      loginForm.style.display = 'block';
      regForm.style.display = 'none';
      resetForm.style.display = 'none';
    });
    tabReg.addEventListener('click', () => {
      tabReg.classList.add('active');
      tabLogin.classList.remove('active');
      regForm.style.display = 'block';
      loginForm.style.display = 'none';
      resetForm.style.display = 'none';
    });

    document.getElementById('djj-open-reset-btn').addEventListener('click', () => {
      loginForm.style.display = 'none';
      regForm.style.display = 'none';
      resetForm.style.display = 'block';
      resetMsg.className = 'djj-msg';
    });
    document.getElementById('djj-back-login-btn').addEventListener('click', () => {
      resetForm.style.display = 'none';
      loginForm.style.display = 'block';
    });

    document.getElementById('djj-send-reset-tac-btn').addEventListener('click', async () => {
      const email = document.getElementById('djj-reset-email').value.trim();
      if (!email) {
        showMsg(resetMsg, 'error', 'Please enter your registered email.');
        return;
      }
      showMsg(resetMsg, 'info', 'Sending 6-digit Reset TAC to ' + email + '...');
      try {
        const resp = await apiCall({ action: 'request_reset_tac', email });
        if (!resp.ok) {
          showMsg(resetMsg, 'error', resp.error || 'Failed to send Reset TAC.');
          return;
        }
        document.getElementById('djj-reset-step2').style.display = 'block';
        showMsg(resetMsg, 'ok', resp.message || 'Reset TAC sent! Check your email.');
      } catch (err) {
        showMsg(resetMsg, 'error', 'Connection error: ' + err.message);
      }
    });

    resetForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('djj-reset-email').value.trim();
      const tac = document.getElementById('djj-reset-tac').value.trim();
      const newPassword = document.getElementById('djj-reset-newpass').value;
      showMsg(resetMsg, 'info', 'Verifying Reset TAC & updating password...');
      try {
        const resp = await apiCall({ action: 'verify_reset_password', email, tac, new_password: newPassword });
        if (!resp.ok) {
          showMsg(resetMsg, 'error', resp.error || 'Password reset failed.');
          return;
        }
        resetForm.style.display = 'none';
        loginForm.style.display = 'block';
        document.getElementById('djj-login-email').value = email;
        showMsg(loginMsg, 'ok', resp.message || 'Password reset successful! Please log in with your new password.');
      } catch (err) {
        showMsg(resetMsg, 'error', 'Connection error: ' + err.message);
      }
    });

    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('djj-login-email').value.trim();
      const password = document.getElementById('djj-login-pass').value;
      showMsg(loginMsg, 'info', 'Verifying credentials...');
      try {
        const resp = await apiCall({ action: 'login', email, password });
        if (!resp.ok) {
          showMsg(loginMsg, 'error', resp.error || 'Login failed.');
          return;
        }
        const sess = saveSession(resp.user, resp.token);
        document.documentElement.classList.remove('djj-locked');
        gate.remove();
        injectUserBar(sess);
      } catch (err) {
        showMsg(loginMsg, 'error', 'Connection error: ' + err.message);
      }
    });

    document.getElementById('djj-send-tac-btn').addEventListener('click', async () => {
      const email = document.getElementById('djj-reg-email').value.trim();
      const matric = document.getElementById('djj-reg-matric').value.trim().toUpperCase();
      const accessCode = document.getElementById('djj-reg-code').value.trim().toUpperCase();
      if (!matric || !accessCode || !email) {
        showMsg(regMsg, 'error', 'Please enter No. Pendaftaran Pelajar, Lecturer Access Code, and Email first.');
        return;
      }
      showMsg(regMsg, 'info', 'Validating Access Code & sending 6-digit TAC to ' + email + '...');
      try {
        const resp = await apiCall({ action: 'request_tac', email, matric, access_code: accessCode });
        if (!resp.ok) {
          showMsg(regMsg, 'error', resp.error || 'Failed to send TAC.');
          return;
        }
        document.getElementById('djj-tac-step').style.display = 'block';
        showMsg(regMsg, 'ok', resp.message || 'TAC sent! Please check your email.');
      } catch (err) {
        showMsg(regMsg, 'error', 'Connection error: ' + err.message);
      }
    });

    regForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        action: 'verify_register',
        name: document.getElementById('djj-reg-name').value.trim(),
        matric: document.getElementById('djj-reg-matric').value.trim().toUpperCase(),
        student_class: document.getElementById('djj-reg-class').value.trim().toUpperCase(),
        access_code: document.getElementById('djj-reg-code').value.trim().toUpperCase(),
        email: document.getElementById('djj-reg-email').value.trim(),
        password: document.getElementById('djj-reg-pass').value,
        tac: document.getElementById('djj-reg-tac').value.trim()
      };
      showMsg(regMsg, 'info', 'Verifying TAC and creating account...');
      try {
        const resp = await apiCall(payload);
        if (!resp.ok) {
          showMsg(regMsg, 'error', resp.error || 'Verification failed.');
          return;
        }
        const sess = saveSession(resp.user, resp.token);
        document.documentElement.classList.remove('djj-locked');
        gate.remove();
        injectUserBar(sess);
      } catch (err) {
        showMsg(regMsg, 'error', 'Connection error: ' + err.message);
      }
    });
  }

  // Execute gate immediately
  const existing = loadSession();
  if (existing) {
    window.DJJ_AUTH_USER = existing.user;
    document.addEventListener('DOMContentLoaded', () => injectUserBar(existing));
  } else {
    document.documentElement.classList.add('djj-locked');
    document.addEventListener('DOMContentLoaded', renderAuthGate);
  }
})();
