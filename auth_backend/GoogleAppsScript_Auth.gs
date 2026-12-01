const ADMIN_EMAIL = 'muhdhafizzullah@pmm.edu.my';
const ADMIN_DEFAULT_PASS = 'Pmm2022@hafiz';
const ADMIN_NAME = 'En. Muhammad Hafizzullah (Admin & Staf)';
const TAC_EXPIRY_MIN = 10;
const COURSE_TITLE = 'DJJ40352 - Computer Programming (PMM)';

function getSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let u = ss.getSheetByName('Users');
  if (!u) {
    u = ss.insertSheet('Users');
    u.appendRow(['email','password_hash','salt','role','name','matric','student_class','verified','status','created_at','last_login','access_code_used']);
    u.getRange(1, 1, 1, 12).setFontWeight('bold');
  }
  let t = ss.getSheetByName('TAC_Codes');
  if (!t) {
    t = ss.insertSheet('TAC_Codes');
    t.appendRow(['email','tac_code','purpose','expires_at','used','created_at']);
    t.getRange(1, 1, 1, 6).setFontWeight('bold');
  }
  let c = ss.getSheetByName('Access_Codes');
  if (!c) {
    c = ss.insertSheet('Access_Codes');
    c.appendRow(['code','label','expires_at','status','created_at']);
    c.getRange(1, 1, 1, 5).setFontWeight('bold');
  }
  ensureAdmin_(u);
  return { u: u, t: t, c: c };
}

function ensureAdmin_(u) {
  const rows = u.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === ADMIN_EMAIL.toLowerCase()) return;
  }
  const salt = Utilities.getUuid().slice(0, 12);
  u.appendRow([ADMIN_EMAIL.toLowerCase(), hashPw_(ADMIN_DEFAULT_PASS, salt), salt, 'admin,staff', ADMIN_NAME, 'STAFF-PMM', 'JKM', 'TRUE', 'active', new Date().toISOString(), '', 'ADMIN']);
}

function hashPw_(pw, salt) {
  const raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + '::' + pw, Utilities.Charset.UTF_8);
  return raw.map(function (b) { return ('0' + ((b < 0 ? b + 256 : b)).toString(16)).slice(-2); }).join('');
}

function getSecret_() {
  const props = PropertiesService.getScriptProperties();
  let s = props.getProperty('TOKEN_SECRET');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); props.setProperty('TOKEN_SECRET', s); }
  return s;
}

function makeToken_(email, role) {
  const payload = email + '|' + role + '|' + Date.now();
  const sig = hashPw_(payload, getSecret_()).slice(0, 24);
  return Utilities.base64EncodeWebSafe(payload + '|' + sig);
}

function verifyToken_(token) {
  if (!token) return null;
  try {
    const p = Utilities.newBlob(Utilities.base64DecodeWebSafe(token)).getDataAsString().split('|');
    if (p.length !== 4) return null;
    if (p[3] !== hashPw_(p[0] + '|' + p[1] + '|' + p[2], getSecret_()).slice(0, 24)) return null;
    if (Date.now() - Number(p[2]) > 86400000) return null;
    return { email: p[0], role: p[1] };
  } catch (e) { return null; }
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function findUser_(u, email) {
  const target = String(email || '').trim().toLowerCase();
  const rows = u.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === target) return { rowIndex: i + 1, row: rows[i] };
  }
  return null;
}

function checkCode_(c, rawCode) {
  const target = String(rawCode || '').trim().toUpperCase();
  if (!target) return { ok: false, error: 'Lecturer Access Code (Kod Akses) is required.' };
  const rows = c.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toUpperCase() === target) {
      if (String(rows[i][3]).trim().toLowerCase() !== 'active') return { ok: false, error: 'Access Code disabled by lecturer.' };
      const exp = Date.parse(String(rows[i][2]).trim());
      if (isNaN(exp) || Date.now() > exp) return { ok: false, error: 'Access Code has expired. Request a new code from your lecturer.' };
      return { ok: true, code: target };
    }
  }
  return { ok: false, error: 'Invalid Lecturer Access Code.' };
}

function checkTac_(t, email, tac, purpose) {
  const rows = t.getDataRange().getValues();
  for (let i = rows.length - 1; i >= 1; i--) {
    if (String(rows[i][0]).trim().toLowerCase() === email && String(rows[i][1]).trim() === tac && String(rows[i][2]).trim().toLowerCase() === purpose && String(rows[i][4]).toUpperCase() !== 'TRUE') {
      if (Date.now() > Date.parse(rows[i][3])) return { ok: false, error: 'TAC code expired. Please request a new TAC.' };
      return { ok: true, rowIndex: i + 1 };
    }
  }
  return { ok: false, error: 'Invalid TAC code.' };
}

function doGet() {
  return out_({ ok: true, service: 'DJJ40352 Auth & Email TAC API' });
}

function doPost(e) {
  try {
    const b = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const act = String(b.action || '').trim();
    const s = getSheets_();

    if (act === 'request_tac') {
      const email = String(b.email || '').trim().toLowerCase();
      const matric = String(b.matric || '').trim().toUpperCase();
      if (matric.length < 5) return out_({ ok: false, error: 'Enter valid No. Pendaftaran Pelajar.' });
      const cc = checkCode_(s.c, b.access_code);
      if (!cc.ok) return out_(cc);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return out_({ ok: false, error: 'Invalid email address.' });
      if (findUser_(s.u, email)) return out_({ ok: false, error: 'Email already registered. Please login.' });
      const tac = String(Math.floor(100000 + Math.random() * 900000));
      const now = new Date();
      s.t.appendRow([email, tac, 'register', new Date(now.getTime() + TAC_EXPIRY_MIN * 60000).toISOString(), 'FALSE', now.toISOString()]);
      MailApp.sendEmail({ to: email, subject: '[' + COURSE_TITLE + '] Kod TAC Pendaftaran: ' + tac, body: 'Kod TAC 6-digit pendaftaran anda: ' + tac + ' (sah ' + TAC_EXPIRY_MIN + ' minit).' });
      return out_({ ok: true, message: '6-digit TAC sent to ' + email + ' (valid ' + TAC_EXPIRY_MIN + ' min).' });
    }

    if (act === 'verify_register') {
      const email = String(b.email || '').trim().toLowerCase();
      const tac = String(b.tac || '').trim();
      const pw = String(b.password || '');
      const name = String(b.name || '').trim();
      const matric = String(b.matric || '').trim().toUpperCase();
      const cls = String(b.student_class || '').trim().toUpperCase();
      const code = String(b.access_code || '').trim().toUpperCase();
      if (!email || !tac || !name || !matric || !cls || !code || pw.length < 6) return out_({ ok: false, error: 'All fields required (password min 6 chars).' });
      const cc = checkCode_(s.c, code);
      if (!cc.ok) return out_(cc);
      if (findUser_(s.u, email)) return out_({ ok: false, error: 'Email already registered.' });
      const tc = checkTac_(s.t, email, tac, 'register');
      if (!tc.ok) return out_(tc);
      s.t.getRange(tc.rowIndex, 5).setValue('TRUE');
      const salt = Utilities.getUuid().slice(0, 12);
      const now = new Date().toISOString();
      s.u.appendRow([email, hashPw_(pw, salt), salt, 'student', name, matric, cls, 'TRUE', 'active', now, now, code]);
      return out_({ ok: true, user: { email: email, role: 'student', name: name, matric: matric, student_class: cls }, token: makeToken_(email, 'student') });
    }

    if (act === 'login') {
      const email = String(b.email || '').trim().toLowerCase();
      const pw = String(b.password || '');
      const f = findUser_(s.u, email);
      if (!f) return out_({ ok: false, error: 'Account not found. Please register first.' });
      if (String(f.row[8]).toLowerCase() !== 'active') return out_({ ok: false, error: 'Account suspended. Contact lecturer.' });
      if (hashPw_(pw, String(f.row[2])) !== String(f.row[1])) return out_({ ok: false, error: 'Incorrect password.' });
      s.u.getRange(f.rowIndex, 11).setValue(new Date().toISOString());
      return out_({ ok: true, user: { email: f.row[0], role: String(f.row[3]), name: f.row[4], matric: f.row[5], student_class: f.row[6] }, token: makeToken_(email, String(f.row[3])) });
    }

    if (act === 'request_reset_tac') {
      const email = String(b.email || '').trim().toLowerCase();
      const f = findUser_(s.u, email);
      if (!f) return out_({ ok: false, error: 'Email not found.' });
      if (String(f.row[8]).toLowerCase() !== 'active') return out_({ ok: false, error: 'Account suspended.' });
      const tac = String(Math.floor(100000 + Math.random() * 900000));
      const now = new Date();
      s.t.appendRow([email, tac, 'reset', new Date(now.getTime() + TAC_EXPIRY_MIN * 60000).toISOString(), 'FALSE', now.toISOString()]);
      MailApp.sendEmail({ to: email, subject: '[' + COURSE_TITLE + '] Kod TAC Reset Password: ' + tac, body: 'Kod TAC 6-digit reset kata laluan anda: ' + tac + ' (sah ' + TAC_EXPIRY_MIN + ' minit).' });
      return out_({ ok: true, message: 'Reset TAC sent to ' + email + '.' });
    }

    if (act === 'verify_reset_password') {
      const email = String(b.email || '').trim().toLowerCase();
      const pw = String(b.new_password || '');
      if (pw.length < 6) return out_({ ok: false, error: 'New password min 6 chars.' });
      const f = findUser_(s.u, email);
      if (!f) return out_({ ok: false, error: 'Account not found.' });
      const tc = checkTac_(s.t, email, String(b.tac || '').trim(), 'reset');
      if (!tc.ok) return out_(tc);
      s.t.getRange(tc.rowIndex, 5).setValue('TRUE');
      const salt = Utilities.getUuid().slice(0, 12);
      s.u.getRange(f.rowIndex, 2).setValue(hashPw_(pw, salt));
      s.u.getRange(f.rowIndex, 3).setValue(salt);
      return out_({ ok: true, message: 'Password updated! Please login.' });
    }

    const auth = verifyToken_(b.token);
    if (!auth || auth.role.indexOf('admin') === -1) return out_({ ok: false, error: 'Administrator access required.' });

    if (act === 'admin_list_users') {
      const rows = s.u.getDataRange().getValues();
      const users = [];
      for (let i = 1; i < rows.length; i++) users.push({ email: rows[i][0], role: rows[i][3], name: rows[i][4], matric: rows[i][5], student_class: rows[i][6], verified: rows[i][7], status: rows[i][8] });
      return out_({ ok: true, users: users });
    }

    if (act === 'admin_reset_password') {
      const email = String(b.target_email || '').trim().toLowerCase();
      const pw = String(b.new_password || '');
      if (pw.length < 6) return out_({ ok: false, error: 'Password min 6 chars.' });
      const f = findUser_(s.u, email);
      if (!f) return out_({ ok: false, error: 'User not found.' });
      const salt = Utilities.getUuid().slice(0, 12);
      s.u.getRange(f.rowIndex, 2).setValue(hashPw_(pw, salt));
      s.u.getRange(f.rowIndex, 3).setValue(salt);
      if (b.notify_email !== false) {
        try { MailApp.sendEmail({ to: email, subject: '[' + COURSE_TITLE + '] Kata Laluan Ditetapkan Semula', body: 'Kata laluan sementara baharu anda: ' + pw }); } catch (err) {}
      }
      return out_({ ok: true, message: 'Password reset for ' + email + '.' });
    }

    if (act === 'admin_list_access_codes') {
      const rows = s.c.getDataRange().getValues();
      const codes = [];
      for (let i = 1; i < rows.length; i++) {
        const exp = String(rows[i][2]);
        codes.push({ code: String(rows[i][0]), label: String(rows[i][1]), expires_at: exp, status: String(rows[i][3]).toLowerCase(), expired: isNaN(Date.parse(exp)) || Date.now() > Date.parse(exp) });
      }
      return out_({ ok: true, codes: codes });
    }

    if (act === 'admin_create_access_code') {
      const code = String(b.code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      const label = String(b.label || 'Class Code').trim();
      const exp = String(b.expires_at || '').trim();
      if (code.length < 4 || isNaN(Date.parse(exp))) return out_({ ok: false, error: 'Valid code (min 4 chars) & expiry date required.' });
      const rows = s.c.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]).trim().toUpperCase() === code) {
          s.c.getRange(i + 1, 2).setValue(label);
          s.c.getRange(i + 1, 3).setValue(new Date(exp).toISOString());
          s.c.getRange(i + 1, 4).setValue('active');
          return out_({ ok: true, message: 'Access Code ' + code + ' updated.' });
        }
      }
      s.c.appendRow([code, label, new Date(exp).toISOString(), 'active', new Date().toISOString()]);
      return out_({ ok: true, message: 'Access Code ' + code + ' created.' });
    }

    if (act === 'admin_toggle_access_code') {
      const code = String(b.code || '').trim().toUpperCase();
      const st = String(b.status || 'disabled').trim().toLowerCase();
      const rows = s.c.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]).trim().toUpperCase() === code) {
          s.c.getRange(i + 1, 4).setValue(st);
          return out_({ ok: true, message: 'Access Code ' + code + ' set to ' + st + '.' });
        }
      }
      return out_({ ok: false, error: 'Code not found.' });
    }

    return out_({ ok: false, error: 'Unknown action.' });
  } catch (err) {
    return out_({ ok: false, error: 'Server error: ' + err.message });
  }
}
