/**
 * DJJ40352 – Computer Programming ILC | Zero-Flash Access Gate & Session Bar
 * - Immediately hides page content before paint until authenticated
 * - Redirects unauthenticated visitors to login.html?next=<current_page_and_query>
 * - Enforces admin/staff role strictly on lecturer_dashboard.html
 * - Renders authenticated user status bar with role badge & Staff Dashboard link
 */
(function () {
  const STORAGE_KEY = 'djj40352_auth_session_v1';
  const API_URL_KEY = 'djj40352_api_url_v1';
  const cfg = window.DJJ_AUTH_CONFIG || {};
  const SESSION_MS = (cfg.SESSION_HOURS || 12) * 60 * 60 * 1000;

  function getApiUrl() {
    try {
      const saved = window.localStorage.getItem(API_URL_KEY);
      if (saved && /^https:\/\/script\.google\.com\/macros\/s\//i.test(saved.trim())) {
        return saved.trim();
      }
    } catch (e) {}
    return String(cfg.AUTH_API_URL || '').trim();
  }

  function setApiUrl(url) {
    const clean = String(url || '').trim();
    try {
      if (clean) window.localStorage.setItem(API_URL_KEY, clean);
      else window.localStorage.removeItem(API_URL_KEY);
    } catch (e) {}
    return clean || String(cfg.AUTH_API_URL || '').trim();
  }

  // Auto-sync ?api=<WEB_APP_URL> from invite links into localStorage
  try {
    const pApi = new URLSearchParams(window.location.search).get('api');
    if (pApi && /^https:\/\/script\.google\.com\/macros\/s\//i.test(pApi.trim())) {
      setApiUrl(pApi.trim());
    }
  } catch (e) {}

  // Helpers exposed globally for login.html, lecturer_dashboard.html, interactive_slides.html, tracker.js
  async function sha256Hex(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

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
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); } catch (e) {}
    return obj;
  }

  function clearSession() {
    window.DJJ_AUTH_USER = null;
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  }

  function hasStaffAccess(user) {
    const r = String((user && user.role) || '').toLowerCase();
    return r.includes('admin') || r.includes('staff');
  }

  async function apiGet(params) {
    const url = getApiUrl();
    if (!url) return { ok: false, error: 'Auth API URL not configured.' };
    try {
      const qs = new URLSearchParams(params || {}).toString();
      const res = await fetch(url + (url.includes('?') ? '&' : '?') + qs, { method: 'GET' });
      const text = await res.text();
      return JSON.parse(text);
    } catch (err) {
      return { ok: false, error: 'Connection error: ' + err.message };
    }
  }

  async function apiCall(payload) {
    const url = getApiUrl();
    if (!url) return { ok: false, error: 'Auth API URL not configured.' };
    // Map Lecturer Code (JMHZ) to official PMM admin email so JMHZ works immediately
    if (payload && payload.action === 'login') {
      const rawId = String(payload.email || payload.identifier || '').trim();
      if (rawId.toUpperCase() === String(cfg.ADMIN_CODE || 'JMHZ').toUpperCase()) {
        payload = Object.assign({}, payload, { email: cfg.ADMIN_EMAIL, identifier: cfg.ADMIN_EMAIL });
      }
    }
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      return JSON.parse(text);
    } catch (err) {
      // Offline / network fallback ONLY for Admin/Staff verified via precomputed SHA-256 hash
      if (payload.action === 'login') {
        const id = String(payload.email || payload.identifier || '').trim().toLowerCase();
        const isAdminId = id === String(cfg.ADMIN_EMAIL || '').toLowerCase() || id === String(cfg.ADMIN_CODE || '').toLowerCase();
        if (isAdminId && cfg.ADMIN_SHA256 && window.crypto && crypto.subtle) {
          const hashed = await sha256Hex(payload.password || '');
          if (hashed === cfg.ADMIN_SHA256) {
            const reqRole = String(payload.requested_role || 'admin,staff').toLowerCase();
            return {
              ok: true,
              token: 'offline_sha256_admin',
              user: {
                email: cfg.ADMIN_EMAIL,
                role: reqRole === 'staff' ? 'staff' : 'admin,staff',
                name: cfg.ADMIN_NAME || 'Muhammad Hafizzullah bin Zakaria (JMHZ)',
                matric: cfg.ADMIN_CODE || 'JMHZ',
                student_class: 'JKM PMM'
              }
            };
          }
        }
      }
      return { ok: false, error: 'Connection error: ' + err.message };
    }
  }

  window.DJJAuth = {
    loadSession,
    saveSession,
    clearSession,
    hasStaffAccess,
    getApiUrl,
    setApiUrl,
    apiGet,
    apiCall,
    sha256Hex
  };

  // Skip auto-lock on login.html itself or inside Streamlit srcdoc iframe
  const fileName = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (fileName === 'login.html' || window.location.protocol === 'about:' || window.location.href.startsWith('about:srcdoc')) {
    return;
  }

  // Zero-flash pre-paint lock
  const lockStyle = document.createElement('style');
  lockStyle.id = 'djj-auth-lock-style';
  lockStyle.textContent = `
    html.djj-locked body { display: none !important; }
    .djj-user-bar {
      background: #0B1B2D; color: #E2E8F0; font-size: 0.84rem;
      padding: 6px 14px; display: flex; align-items: center;
      justify-content: space-between; gap: 8px; flex-wrap: wrap;
      border-bottom: 1px solid rgba(225, 171, 55, 0.35);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .djj-role-pill {
      display: inline-block; padding: 2px 8px; border-radius: 999px;
      font-size: 0.74rem; font-weight: 700; margin-left: 6px; text-transform: uppercase;
    }
    .djj-role-admin { background: #E1AB37; color: #14304E; }
    .djj-role-staff { background: #38BDF8; color: #0F172A; }
    .djj-role-student { background: #1E69AA; color: #FFFFFF; }
    .djj-bar-btn {
      background: rgba(255,255,255,0.12); color: #FFFFFF; border: 1px solid rgba(255,255,255,0.28);
      padding: 4px 10px; border-radius: 5px; font-size: 0.8rem; font-weight: 600;
      cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 4px;
    }
    .djj-bar-btn:hover { background: rgba(255,255,255,0.24); color: #FFFFFF; }
    .djj-bar-btn-gold { background: #E1AB37; color: #14304E; border-color: #E1AB37; }
    .djj-bar-btn-gold:hover { background: #F0BC4D; color: #14304E; }
  `;
  document.head.appendChild(lockStyle);

  const session = loadSession();
  if (!session) {
    document.documentElement.classList.add('djj-locked');
    const nextUrl = fileName + window.location.search + window.location.hash;
    window.location.replace('login.html?next=' + encodeURIComponent(nextUrl));
    return;
  }

  // Strictly block students from lecturer_dashboard.html before paint
  if (fileName === 'lecturer_dashboard.html' && !hasStaffAccess(session.user)) {
    document.documentElement.classList.add('djj-locked');
    window.location.replace('index.html');
    return;
  }

  window.DJJ_AUTH_USER = session.user;

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.body || document.getElementById('djj-user-bar')) return;
    const u = session.user;
    const r = String(u.role || 'student').toLowerCase();
    const isAdmin = r.includes('admin');
    const isStaff = r.includes('staff');
    const badgeCls = isAdmin ? 'djj-role-admin' : (isStaff ? 'djj-role-staff' : 'djj-role-student');
    const badgeTxt = isAdmin ? 'ADMIN' : (isStaff ? 'STAFF' : 'STUDENT');
    const displayName = (isAdmin || isStaff) && !String(u.name || '').includes('JMHZ')
      ? (cfg.ADMIN_NAME || u.name)
      : u.name;

    const bar = document.createElement('div');
    bar.id = 'djj-user-bar';
    bar.className = 'djj-user-bar';
    bar.innerHTML = `
      <div>
        <span>👤 <strong>${displayName}</strong> (${u.matric || u.email})</span>
        <span class="djj-role-pill ${badgeCls}">${badgeTxt}</span>
      </div>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
        ${(isAdmin || isStaff) ? '<a href="lecturer_dashboard.html" class="djj-bar-btn djj-bar-btn-gold">📊 Staff Dashboard</a>' : ''}
        <button type="button" class="djj-bar-btn" id="djj-logout-btn">🚪 Logout</button>
      </div>
    `;
    document.body.insertBefore(bar, document.body.firstChild);

    document.getElementById('djj-logout-btn').addEventListener('click', () => {
      clearSession();
      window.location.replace('login.html');
    });
  });
})();
