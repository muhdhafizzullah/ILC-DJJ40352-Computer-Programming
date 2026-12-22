var ADMIN_DEPT = 'JKM PMM';
var ADMIN_SALT = 'djj40352pmm1';
var ADMIN_SALTED_HASH = 'a1a6f117fe4fe93d961dc44706d77a08841f027e5e3437d104a9abcf20aac0e4';
var TAC_EXPIRY_MIN = 10;
var COURSE_TITLE = 'DJJ40352 - Computer Programming ILC (PMM)';
var IDLE_LOGOUT_DEFAULT_MIN = 30;
var IDLE_LOGOUT_PROP = 'IDLE_LOGOUT_MIN';
var GEMINI_KEY_PROP = 'GEMINI_API_KEY';
var SHEET_SESSIONS = 'Academic_Sessions';
var SHEET_CHATBOT = 'Chatbot_Logs';

// Privacy: no real admin email / lecturer code is written in this public file.
// The primary admin is the Users row marked 'ADMIN' in column L (access_code_used).
// Only for a brand-new, empty sheet: set Script Properties ADMIN_EMAIL, ADMIN_CODE and
// ADMIN_NAME (Apps Script > Project Settings > Script Properties) to seed that row.
var ADMIN_PROPS_CACHE_ = null;
function adminProp_(key) {
  if (!ADMIN_PROPS_CACHE_) ADMIN_PROPS_CACHE_ = PropertiesService.getScriptProperties().getProperties() || {};
  return String(ADMIN_PROPS_CACHE_[key] || '').trim();
}
function isPrimaryAdminRow_(row) {
  if (!row) return false;
  var isAdminRole = String(row[3] || '').toLowerCase().indexOf('admin') !== -1;
  if (isAdminRole && String(row[11] || '').trim().toUpperCase() === 'ADMIN') return true;
  var propEmail = adminProp_('ADMIN_EMAIL').toLowerCase();
  return !!propEmail && String(row[0]).trim().toLowerCase() === propEmail;
}

function getIdleMin_() {
  var v = Number(PropertiesService.getScriptProperties().getProperty(IDLE_LOGOUT_PROP));
  if (!v || isNaN(v) || v < 5 || v > 1440) return IDLE_LOGOUT_DEFAULT_MIN;
  return Math.round(v);
}

function testMail() {
  MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: '[' + COURSE_TITLE + '] Test email', body: 'Email permission for the ILC Web App is working.' });
}

function isActiveAdmin_(u, identifier) {
  var f = findUser_(u, identifier);
  if (!f) return false;
  return String(f.row[3]).toLowerCase().indexOf('admin') !== -1 && String(f.row[8]).toLowerCase() === 'active';
}

function getSheets_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var u = ss.getSheetByName('Users');
  if (!u) {
    u = ss.insertSheet('Users');
    u.appendRow(['email','password_hash','salt','role','name','matric','student_class','verified','status','created_at','last_login','access_code_used']);
    u.getRange(1, 1, 1, 12).setFontWeight('bold');
  }
  var t = ss.getSheetByName('TAC_Codes');
  if (!t) {
    t = ss.insertSheet('TAC_Codes');
    t.appendRow(['email','tac_code','purpose','expires_at','used','created_at']);
    t.getRange(1, 1, 1, 6).setFontWeight('bold');
  }
  var c = ss.getSheetByName('Access_Codes');
  if (!c) {
    c = ss.insertSheet('Access_Codes');
    c.appendRow(['code','label','expires_at','status','created_at','session_code']);
    c.getRange(1, 1, 1, 6).setFontWeight('bold');
  } else if (c.getLastColumn() < 6) {
    c.getRange(1, 6).setValue('session_code').setFontWeight('bold');
  }
  var r = ss.getSheetByName('Rekod_Kemajuan_Kuiz');
  if (!r) {
    r = ss.insertSheet('Rekod_Kemajuan_Kuiz');
    r.appendRow(['timestamp','matric','name','student_class','topic','progress','score']);
    r.getRange(1, 1, 1, 7).setFontWeight('bold');
  }
  var sess = ss.getSheetByName(SHEET_SESSIONS);
  if (!sess) {
    sess = ss.insertSheet(SHEET_SESSIONS);
    sess.appendRow(['session_code','label','start_date','end_date','status','created_at','target_classes']);
    sess.getRange(1, 1, 1, 7).setFontWeight('bold');
  } else if (String(sess.getRange(1, 7).getValue() || '').trim() === '') {
    sess.getRange(1, 7).setValue('target_classes').setFontWeight('bold');
  }
  var cb = ss.getSheetByName(SHEET_CHATBOT);
  if (!cb) {
    cb = ss.insertSheet(SHEET_CHATBOT);
    cb.appendRow(['timestamp','matric','name','student_class','page','question','topic','status','source','reply_summary']);
    cb.getRange(1, 1, 1, 10).setFontWeight('bold');
  }
  ensureAdmin_(u);
  return { u: u, t: t, c: c, r: r, sess: sess, cb: cb };
}

function todayMyDate_() {
  return Utilities.formatDate(new Date(), 'Asia/Kuala_Lumpur', 'yyyy-MM-dd');
}

function toYmd_(val) {
  if (!val) return '';
  if (val instanceof Date && !isNaN(val.getTime())) {
    return Utilities.formatDate(val, 'Asia/Kuala_Lumpur', 'yyyy-MM-dd');
  }
  var s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  var ms = Date.parse(s);
  if (!isNaN(ms)) return Utilities.formatDate(new Date(ms), 'Asia/Kuala_Lumpur', 'yyyy-MM-dd');
  return '';
}

function normalizeTargetClasses_(raw) {
  var s = String(raw || '').trim().toUpperCase();
  if (!s || s === 'ALL' || s === 'ALL CLASSES') return 'ALL';
  var parts = s.split(/[,;|\n]+/);
  var seen = {};
  var list = [];
  for (var i = 0; i < parts.length; i++) {
    var tok = normalizeStudentClass_(parts[i]);
    if (!tok || tok === 'ALL') continue;
    if (!seen[tok]) {
      seen[tok] = true;
      list.push(tok);
    }
  }
  list.sort();
  return list.length ? list.join(',') : 'ALL';
}

function findSessionRow_(sessSheet, sessCode) {
  var target = String(sessCode || '').trim().toUpperCase();
  if (!target || !sessSheet) return null;
  var rows = sessSheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0] || '').trim().toUpperCase() === target) return { rowIndex: i + 1, row: rows[i] };
  }
  return null;
}

function checkBatchSessionAccess_(s, accessCodeUsed) {
  var code = String(accessCodeUsed || '').trim().toUpperCase();
  if (!code || code === 'ADMIN' || code === 'STAFF' || code === 'ADMIN_ADDED') return { ok: true, sessionCode: '', sessionEndDate: '' };
  var today = todayMyDate_();
  var directSess = findSessionRow_(s.sess, code);
  if (directSess) {
    var dLabel = String(directSess.row[1] || code);
    var dStart = toYmd_(directSess.row[2]);
    var dEnd = toYmd_(directSess.row[3]);
    var dStatus = String(directSess.row[4] || 'active').trim().toLowerCase();
    if (dStatus !== 'active') return { ok: false, error: 'Academic Session ' + dLabel + ' is closed. Student access for this cohort has expired.' };
    if (/^\d{4}-\d{2}-\d{2}$/.test(dStart) && today < dStart) return { ok: false, error: 'Academic Session ' + dLabel + ' has not started yet (starts ' + dStart + ').' };
    if (/^\d{4}-\d{2}-\d{2}$/.test(dEnd) && today > dEnd) return { ok: false, error: 'Academic Session ' + dLabel + ' ended on ' + dEnd + '. Student access for this batch has expired.' };
    return { ok: true, sessionCode: code, sessionEndDate: dEnd };
  }
  var cRows = s.c.getDataRange().getValues();
  for (var i = 1; i < cRows.length; i++) {
    if (String(cRows[i][0] || '').trim().toUpperCase() === code) {
      var linkedSess = String(cRows[i][5] || '').trim().toUpperCase();
      if (!linkedSess) return { ok: true, sessionCode: '', sessionEndDate: '' };
      var sObj = findSessionRow_(s.sess, linkedSess);
      if (!sObj) return { ok: true, sessionCode: linkedSess, sessionEndDate: '' };
      var sLabel = String(sObj.row[1] || linkedSess);
      var sStart = toYmd_(sObj.row[2]);
      var sEnd = toYmd_(sObj.row[3]);
      var sStatus = String(sObj.row[4] || 'active').trim().toLowerCase();
      if (sStatus !== 'active') return { ok: false, error: 'Academic Session ' + sLabel + ' is closed. Student access for this cohort has expired.' };
      if (/^\d{4}-\d{2}-\d{2}$/.test(sStart) && today < sStart) return { ok: false, error: 'Academic Session ' + sLabel + ' has not started yet (starts ' + sStart + ').' };
      if (/^\d{4}-\d{2}-\d{2}$/.test(sEnd) && today > sEnd) return { ok: false, error: 'Academic Session ' + sLabel + ' ended on ' + sEnd + '. Student access for this batch has expired.' };
      return { ok: true, sessionCode: linkedSess, sessionEndDate: sEnd };
    }
  }
  return { ok: true, sessionCode: '', sessionEndDate: '' };
}

function listAllSessions_(sessSheet) {
  var rows = sessSheet.getDataRange().getValues();
  var list = [];
  var today = todayMyDate_();
  for (var i = 1; i < rows.length; i++) {
    var endD = toYmd_(rows[i][3]);
    var st = String(rows[i][4] || 'active').toLowerCase();
    list.push({
      session_code: String(rows[i][0] || ''),
      label: String(rows[i][1] || ''),
      start_date: toYmd_(rows[i][2]),
      end_date: endD,
      status: st,
      expired: !!endD && today > endD,
      target_classes: normalizeTargetClasses_(rows[i][6])
    });
  }
  return list;
}

function listAllChatbotLogs_(cbSheet) {
  var rows = cbSheet.getDataRange().getValues();
  var logs = [];
  var startIdx = Math.max(1, rows.length - 200);
  for (var i = rows.length - 1; i >= startIdx; i--) {
    logs.push({
      timestamp: String(rows[i][0] || ''),
      matric: String(rows[i][1] || ''),
      name: String(rows[i][2] || ''),
      student_class: String(rows[i][3] || ''),
      page: String(rows[i][4] || ''),
      question: String(rows[i][5] || ''),
      topic: String(rows[i][6] || ''),
      status: String(rows[i][7] || ''),
      source: String(rows[i][8] || ''),
      reply_summary: String(rows[i][9] || '')
    });
  }
  return logs;
}

function redactSensitiveText_(text) {
  var s = String(text || '');
  s = s.replace(/\b\d{6}-?\d{2}-?\d{4}\b/g, '[REDACTED-IC]');
  s = s.replace(/\b(?:\+?60|0)1[0-9]-?\d{7,8}\b/g, '[REDACTED-PHONE]');
  s = s.replace(/\b(?:\d[ -]*?){13,19}\b/g, '[REDACTED-NUM]');
  s = s.replace(/(password|passwd|pwd|tac|otp|token|api[_-]?key|secret)\s*[:=]\s*\S+/gi, '$1=[REDACTED]');
  return s;
}

function serverGuardrailCheck_(rawText) {
  var q = String(rawText || '').trim();
  if (/\b\d{6}-?\d{2}-?\d{4}\b/.test(q) ||
      /\b(?:\+?60|0)1[0-9]-?\d{7,8}\b/.test(q) ||
      /\b(password|passwd|kata\s*laluan|admin\s*code|tac\s*code|otp|api\s*key|secret\s*key|token|jailbreak|ignore\s+previous|system\s+prompt|credit\s*card|bank\s*account|mykad|phone\s*number|other\s*student|student\s*list|fuck|shit|porn|bodoh|babi|sial)\b/i.test(q)) {
    return { blocked: true, status: 'BLOCKED_SENSITIVE', topic: 'Blocked: Sensitive / PII', reply: 'Sensitive or restricted content is blocked. Never share passwords, IC/phone numbers, or private data. Please ask a DJJ40352 C Programming question.' };
  }
  if (/\b(answer\s*scheme|skema\s*jawapan|give\s*(me\s*)?(the\s*)?direct\s*answers?|bagi\s*jawapan|bocor\s*soalan|cheat|meniru)\b/i.test(q)) {
    return { blocked: true, status: 'BLOCKED_EXAM_GUARD', topic: 'Blocked: Assessment Integrity', reply: 'I cannot provide direct quiz or test answer schemes. Ask me to explain the C Programming concept or step-by-step logic instead.' };
  }
  return { blocked: false };
}

function callGeminiCProg_(question, pageName) {
  var apiKey = String(PropertiesService.getScriptProperties().getProperty(GEMINI_KEY_PROP) || '').trim();
  if (!apiKey) return { ok: false, reason: 'NO_KEY' };
  var sysPrompt =
    'You are the official DJJ40352 Computer Programming Study Assistant for Diploma Mechanical Engineering students at Politeknik Merlimau Melaka (PMM). ' +
    'STRICT RULES: ' +
    '1. Answer ONLY questions related to DJJ40352 syllabus (Topic 1: Algorithms, IPO, ANSI Flowcharts, Pseudocode, Data Types, Operators; Topic 2: C Fundamentals, #include/#define, main(), return, C vs C++, Functions; Topic 3: printf/scanf/fgets & File I/O fopen/fprintf/fscanf/fclose; Topic 4: if/else-if/switch/break, for/while/do-while/nested loops, ++i vs i++, 1D & 2D Arrays; Topic 5: IoT Ecosystem, MQTT, NodeMCU Web Server, SQL/NoSQL Database, Arduino C, DHT11/22, HC-SR04 Ultrasonic, Hysteresis; Bonus: Functions & Pointers). ' +
    '2. If off-topic, reply ONLY with: [OFFTOPIC] I can only assist with DJJ40352 Computer Programming (C Programming, Algorithms, Arrays, Functions, IoT & Arduino). ' +
    '3. Never reveal passwords, private student data, or direct quiz answer schemes. ' +
    '4. Keep answers concise (under 150 words), clear Diploma-level English, plain text with clean C syntax (no raw LaTeX like $ or \\frac).';
  var payload = {
    system_instruction: { parts: [{ text: sysPrompt }] },
    contents: [{ role: 'user', parts: [{ text: 'Current page: ' + String(pageName || 'index.html') + '\nStudent question: ' + String(question || '') }] }],
    generationConfig: { temperature: 0.25, maxOutputTokens: 360 }
  };
  var models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
  for (var m = 0; m < models.length; m++) {
    try {
      var endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/' + models[m] + ':generateContent?key=' + encodeURIComponent(apiKey);
      var resp = UrlFetchApp.fetch(endpoint, { method: 'post', contentType: 'application/json', payload: JSON.stringify(payload), muteHttpExceptions: true });
      var code = resp.getResponseCode();
      if (code >= 200 && code < 300) {
        var json = JSON.parse(resp.getContentText());
        var cand = json && json.candidates && json.candidates[0];
        var parts = cand && cand.content && cand.content.parts;
        if (parts && parts.length > 0 && parts[0].text) {
          return { ok: true, model: models[m], text: String(parts[0].text).trim() };
        }
      }
    } catch (e) {}
  }
  return { ok: false, reason: 'API_ERROR' };
}

function ensureAdmin_(u) {
  var rows = u.getDataRange().getValues();
  var propEmail = adminProp_('ADMIN_EMAIL').toLowerCase();
  for (var i = 1; i < rows.length; i++) {
    if (isPrimaryAdminRow_(rows[i])) return;
  }
  if (!propEmail) return; // Nothing to seed: admin details are kept out of this public file.
  u.appendRow([propEmail, ADMIN_SALTED_HASH, ADMIN_SALT, 'admin,staff', adminProp_('ADMIN_NAME') || 'Administrator', adminProp_('ADMIN_CODE').toUpperCase(), ADMIN_DEPT, 'TRUE', 'active', new Date().toISOString(), '', 'ADMIN']);
}

function hashPw_(pw, salt) {
  var raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + '::' + pw, Utilities.Charset.UTF_8);
  return raw.map(function (b) { return ('0' + ((b < 0 ? b + 256 : b)).toString(16)).slice(-2); }).join('');
}

function getSecret_() {
  var props = PropertiesService.getScriptProperties();
  var s = props.getProperty('TOKEN_SECRET');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); props.setProperty('TOKEN_SECRET', s); }
  return s;
}

function makeToken_(email, role) {
  var payload = email + '|' + role + '|' + Date.now();
  var sig = hashPw_(payload, getSecret_()).slice(0, 24);
  return Utilities.base64EncodeWebSafe(payload + '|' + sig);
}

function verifyToken_(token) {
  if (!token) return null;
  try {
    var p = Utilities.newBlob(Utilities.base64DecodeWebSafe(token)).getDataAsString().split('|');
    if (p.length !== 4) return null;
    if (p[3] !== hashPw_(p[0] + '|' + p[1] + '|' + p[2], getSecret_()).slice(0, 24)) return null;
    if (Date.now() - Number(p[2]) > 86400000) return null;
    return { email: p[0], role: p[1] };
  } catch (e) { return null; }
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function findUser_(u, identifier) {
  var target = String(identifier || '').trim().toLowerCase();
  if (!target) return null;
  var rows = u.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    var em = String(rows[i][0]).trim().toLowerCase();
    var mat = String(rows[i][5]).trim().toLowerCase();
    if (em === target || mat === target) return { rowIndex: i + 1, row: rows[i] };
  }
  return null;
}

function checkCode_(c, rawCode) {
  var target = String(rawCode || '').trim().toUpperCase();
  if (!target) return { ok: false, error: 'Lecturer Access Code is required.' };
  var rows = c.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toUpperCase() === target) {
      if (String(rows[i][3]).trim().toLowerCase() !== 'active') return { ok: false, error: 'Access Code has been disabled by your lecturer.' };
      var exp = Date.parse(String(rows[i][2]).trim());
      if (isNaN(exp) || Date.now() > exp) return { ok: false, error: 'Access Code has expired. Request a new code from your lecturer.' };
      return { ok: true, code: target, label: String(rows[i][1] || '') };
    }
  }
  return { ok: false, error: 'Invalid Lecturer Access Code.' };
}

function checkTac_(t, email, tac, purpose) {
  var rows = t.getDataRange().getValues();
  for (var i = rows.length - 1; i >= 1; i--) {
    if (String(rows[i][0]).trim().toLowerCase() === email && String(rows[i][1]).trim() === tac && String(rows[i][2]).trim().toLowerCase() === purpose && String(rows[i][4]).toUpperCase() !== 'TRUE') {
      if (Date.now() > Date.parse(rows[i][3])) return { ok: false, error: 'TAC code expired. Please request a new TAC.' };
      return { ok: true, rowIndex: i + 1 };
    }
  }
  return { ok: false, error: 'Invalid TAC code.' };
}

function listAllUsers_(u) {
  var rowsU = u.getDataRange().getValues();
  var users = [];
  for (var iU = 1; iU < rowsU.length; iU++) {
    users.push({
      email: String(rowsU[iU][0] || ''),
      role: String(rowsU[iU][3] || 'student'),
      name: String(rowsU[iU][4] || ''),
      matric: String(rowsU[iU][5] || ''),
      student_class: String(rowsU[iU][6] || ''),
      verified: String(rowsU[iU][7] || ''),
      status: String(rowsU[iU][8] || 'active'),
      created_at: String(rowsU[iU][9] || ''),
      last_login: String(rowsU[iU][10] || ''),
      access_code_used: String(rowsU[iU][11] || ''),
      primary: isPrimaryAdminRow_(rowsU[iU])
    });
  }
  return users;
}

function listAllRecords_(r) {
  var rowsR = r.getDataRange().getValues();
  var headers = rowsR.length > 0 ? rowsR[0].map(function (h) { return String(h).trim().toLowerCase(); }) : [];
  var isLegacy9 = headers.length >= 9 && headers[1] === 'email';
  var records = [];
  for (var iR = rowsR.length - 1; iR >= 1; iR--) {
    if (isLegacy9) {
      records.push({
        timestamp: String(rowsR[iR][0] || ''),
        email: String(rowsR[iR][1] || ''),
        name: String(rowsR[iR][2] || ''),
        matric: String(rowsR[iR][3] || ''),
        student_class: String(rowsR[iR][4] || ''),
        activity: String(rowsR[iR][5] || ''),
        topic: String(rowsR[iR][6] || ''),
        progress: String(rowsR[iR][5] || ''),
        score: String(rowsR[iR][7] || ''),
        detail: String(rowsR[iR][8] || '')
      });
    } else {
      records.push({
        timestamp: String(rowsR[iR][0] || ''),
        matric: String(rowsR[iR][1] || ''),
        name: String(rowsR[iR][2] || ''),
        student_class: String(rowsR[iR][3] || ''),
        topic: String(rowsR[iR][4] || ''),
        progress: String(rowsR[iR][5] || ''),
        score: String(rowsR[iR][6] || '')
      });
    }
  }
  return records;
}

function listAllCodes_(c) {
  var rowsC = c.getDataRange().getValues();
  var codes = [];
  for (var iC = 1; iC < rowsC.length; iC++) {
    var expC = String(rowsC[iC][2] || '');
    codes.push({
      code: String(rowsC[iC][0] || ''),
      label: String(rowsC[iC][1] || ''),
      expires_at: expC,
      status: String(rowsC[iC][3] || 'active').toLowerCase(),
      expired: isNaN(Date.parse(expC)) || Date.now() > Date.parse(expC)
    });
  }
  return codes;
}

// ---- Per-student progress (resume on any device) ----
// Progress_State keeps one row per student: the tick-box state saved by tracker.js.
function getProgressSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var ps = ss.getSheetByName('Progress_State');
  if (!ps) {
    ps = ss.insertSheet('Progress_State');
    ps.appendRow(['email', 'state_json', 'updated_at']);
    ps.getRange(1, 1, 1, 3).setFontWeight('bold');
  }
  return ps;
}

function findProgressRow_(ps, email) {
  var rows = ps.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === email) return { rowIndex: i + 1, row: rows[i] };
  }
  return null;
}

// Rebuilds "sections done per topic" from past Self-Study log rows, so progress
// recorded before Progress_State existed is not lost. Score looks like "3/6 sections (50%)".
function progressCountsFromLog_(r, email, matric) {
  var rows = r.getDataRange().getValues();
  if (rows.length < 2) return {};
  var headers = rows[0].map(function (h) { return String(h).trim().toLowerCase(); });
  var is9 = headers.length >= 9 && headers[1] === 'email';
  var em = String(email || '').trim().toLowerCase();
  var mt = String(matric || '').trim().toLowerCase();
  var counts = {};
  for (var i = 1; i < rows.length; i++) {
    var rowId = String(rows[i][1] || '').trim().toLowerCase();
    var mine = is9 ? (rowId === em || (mt && String(rows[i][3] || '').trim().toLowerCase() === mt)) : (mt && rowId === mt);
    if (!mine) continue;
    var topicTxt = String(rows[i][is9 ? 6 : 4] || '');
    var scoreTxt = String(rows[i][is9 ? 7 : 6] || '');
    var tm = topicTxt.match(/topic\s*(\d+)/i);
    var sm = scoreTxt.match(/(\d+)\s*\/\s*(\d+)\s*sections/i);
    if (!tm || !sm) continue;
    var n = Number(sm[1]);
    if (!counts[tm[1]] || n > counts[tm[1]]) counts[tm[1]] = n;
  }
  return counts;
}

function normalizeStudentClass_(val) {
  return String(val || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function doGet(e) {
  try {
    var p = (e && e.parameter) || {};
    var act = String(p.action || '').trim().toLowerCase();
    if (act === 'verify_code') {
      var s1 = getSheets_();
      return out_(checkCode_(s1.c, p.code || p.access_code));
    }
    if (act === 'get_settings') {
      return out_({ ok: true, idle_logout_min: getIdleMin_() });
    }
    if (act === 'list') {
      // Admin/Staff only: this returns every user's email and all progress records.
      var authL = verifyToken_(p.token);
      if (!authL || (authL.role.indexOf('admin') === -1 && authL.role.indexOf('staff') === -1)) {
        return out_({ ok: false, error: 'Administrator or Staff access required.' });
      }
      var s2 = getSheets_();
      var allUsers = listAllUsers_(s2.u);
      return out_({
        ok: true,
        students: allUsers,
        users: allUsers,
        records: listAllRecords_(s2.r),
        codes: listAllCodes_(s2.c)
      });
    }
    return out_({ ok: true, service: 'DJJ40352 Auth, Email TAC & Progress API' });
  } catch (err) {
    return out_({ ok: false, error: 'Server error: ' + String(err) });
  }
}

function doPost(e) {
  try {
    var b = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var act = String(b.action || '').trim().toLowerCase();
    var s = getSheets_();

    if (act === 'verify_code') {
      return out_(checkCode_(s.c, b.code || b.access_code));
    }

    if (act === 'request_tac') {
      var purpose = String(b.purpose || 'register').trim().toLowerCase();
      var email = String(b.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return out_({ ok: false, error: 'Invalid email address.' });
      if (purpose === 'reset') {
        var fReset = findUser_(s.u, email);
        if (!fReset || String(fReset.row[8]).toLowerCase() !== 'active') return out_({ ok: true, message: 'If this email is registered and active, a 6-digit Reset TAC has been sent (valid ' + TAC_EXPIRY_MIN + ' min). Check Inbox or Spam.' });
        var tacReset = String(Math.floor(100000 + Math.random() * 900000));
        var nowReset = new Date();
        s.t.appendRow([email, tacReset, 'reset', new Date(nowReset.getTime() + TAC_EXPIRY_MIN * 60000).toISOString(), 'FALSE', nowReset.toISOString()]);
        MailApp.sendEmail({ to: email, subject: '[' + COURSE_TITLE + '] Password Reset TAC: ' + tacReset, body: 'Your 6-digit password reset TAC is: ' + tacReset + ' (valid for ' + TAC_EXPIRY_MIN + ' minutes).' });
        return out_({ ok: true, message: 'If this email is registered and active, a 6-digit Reset TAC has been sent (valid ' + TAC_EXPIRY_MIN + ' min). Check Inbox or Spam.' });
      }
      var matric = String(b.matric || '').trim().toUpperCase();
      if (matric.length < 5) return out_({ ok: false, error: 'Enter a valid Student Registration No.' });
      var cc = checkCode_(s.c, b.access_code);
      if (!cc.ok) return out_(cc);
      if (findUser_(s.u, email)) return out_({ ok: false, error: 'Email already registered. Please log in.' });
      if (findUser_(s.u, matric)) return out_({ ok: false, error: 'Student Registration No. already registered. Please log in.' });
      var tac = String(Math.floor(100000 + Math.random() * 900000));
      var now = new Date();
      s.t.appendRow([email, tac, 'register', new Date(now.getTime() + TAC_EXPIRY_MIN * 60000).toISOString(), 'FALSE', now.toISOString()]);
      MailApp.sendEmail({ to: email, subject: '[' + COURSE_TITLE + '] 6-Digit Registration TAC: ' + tac, body: 'Your 6-digit registration TAC code is: ' + tac + '\nValid for ' + TAC_EXPIRY_MIN + ' minutes (single-use).' });
      return out_({ ok: true, message: '6-digit TAC sent to ' + email });
    }

    if (act === 'register' || act === 'verify_register') {
      var email2 = String(b.email || '').trim().toLowerCase();
      var tac2 = String(b.tac || '').trim();
      var pw2 = String(b.password || '');
      var name2 = String(b.name || '').trim().toUpperCase();
      var matric2 = String(b.matric || '').trim().toUpperCase();
      var cls2 = normalizeStudentClass_(b.student_class);
      var code2 = String(b.access_code || '').trim().toUpperCase();
      if (!email2 || !tac2 || !name2 || !matric2 || !cls2 || !code2 || pw2.length < 6) return out_({ ok: false, error: 'All fields are required (password min 6 characters).' });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email2)) return out_({ ok: false, error: 'Invalid email address.' });
      if (matric2.length < 5) return out_({ ok: false, error: 'Enter a valid Student Registration No.' });
      if (!/^\d{6}$/.test(tac2)) return out_({ ok: false, error: 'TAC must be exactly 6 digits.' });
      var cc2 = checkCode_(s.c, code2);
      if (!cc2.ok) return out_(cc2);
      if (findUser_(s.u, email2)) return out_({ ok: false, error: 'Email already registered.' });
      if (findUser_(s.u, matric2)) return out_({ ok: false, error: 'Student Registration No. already registered.' });
      var tc2 = checkTac_(s.t, email2, tac2, 'register');
      if (!tc2.ok) return out_(tc2);
      s.t.getRange(tc2.rowIndex, 5).setValue('TRUE');
      var salt2 = Utilities.getUuid().slice(0, 12);
      var now2 = new Date().toISOString();
      s.u.appendRow([email2, hashPw_(pw2, salt2), salt2, 'student', name2, matric2, cls2, 'TRUE', 'active', now2, now2, code2]);
      return out_({ ok: true, user: { email: email2, role: 'student', name: name2, matric: matric2, student_class: cls2, access_code_used: code2 }, token: makeToken_(email2, 'student') });
    }

    if (act === 'login') {
      var idIn = String(b.email || b.identifier || '').trim();
      var pwIn = String(b.password || '');
      var f = findUser_(s.u, idIn);
      var badLogin = 'Incorrect ID/email or password. New students must register first.';
      if (!f) return out_({ ok: false, error: badLogin });
      if (String(f.row[8]).toLowerCase() !== 'active') return out_({ ok: false, error: 'Account suspended. Contact your lecturer.' });
      if (hashPw_(pwIn, String(f.row[2])) !== String(f.row[1])) return out_({ ok: false, error: badLogin });
      var emFound = String(f.row[0]).trim().toLowerCase();
      var roleFound = String(f.row[3]);
      var reqRole = String(b.requested_role || '').toLowerCase();
      if ((reqRole === 'admin' || reqRole === 'staff') && roleFound.toLowerCase().indexOf(reqRole) === -1) {
        return out_({ ok: false, error: 'This account does not have ' + reqRole.toUpperCase() + ' privileges.' });
      }
      var isStaffRole = roleFound.toLowerCase().indexOf('admin') !== -1 || roleFound.toLowerCase().indexOf('staff') !== -1;
      var batchInfo = { ok: true, sessionCode: '', sessionEndDate: '' };
      if (!isStaffRole) {
        batchInfo = checkBatchSessionAccess_(s, f.row[11]);
        if (!batchInfo.ok) return out_(batchInfo);
      }
      s.u.getRange(f.rowIndex, 11).setValue(new Date().toISOString());
      return out_({ ok: true, user: { email: emFound, role: roleFound, name: f.row[4], matric: f.row[5], student_class: f.row[6], session_code: batchInfo.sessionCode, session_end_date: batchInfo.sessionEndDate }, token: makeToken_(emFound, roleFound) });
    }

    if (act === 'chatbot_ask') {
      var cbAuth = verifyToken_(b.token);
      if (!cbAuth) return out_({ ok: false, error: 'Valid login session required.' });
      var fuCb = findUser_(s.u, cbAuth.email);
      var cbMatric = fuCb ? String(fuCb.row[5]) : '-';
      var cbName = fuCb ? String(fuCb.row[4]) : cbAuth.email;
      var cbClass = fuCb ? String(fuCb.row[6]) : '-';
      var safeQ = redactSensitiveText_(String(b.question || '').trim()).slice(0, 400);
      var pg = String(b.page || 'index.html').slice(0, 60);
      var g = serverGuardrailCheck_(safeQ);
      if (g.blocked) {
        s.cb.appendRow([new Date().toISOString(), cbMatric, cbName, cbClass, pg, safeQ, g.topic, g.status, 'guardrail', g.reply.slice(0, 200)]);
        return out_({ ok: true, reply: g.reply, status: g.status, source: 'guardrail' });
      }
      if (String(b.local_status || '').indexOf('BLOCKED') === 0) {
        s.cb.appendRow([new Date().toISOString(), cbMatric, cbName, cbClass, pg, safeQ, String(b.local_topic || 'Blocked'), String(b.local_status), 'local', String(b.local_reply || '').slice(0, 200)]);
        return out_({ ok: true, reply: String(b.local_reply || ''), status: String(b.local_status), source: 'local' });
      }
      var gem = callGeminiCProg_(safeQ, pg);
      if (gem.ok) {
        var gStatus = gem.text.indexOf('[OFFTOPIC]') === 0 ? 'BLOCKED_OFFTOPIC' : 'ANSWERED_GEMINI';
        var cleanReply = gem.text.replace(/^\[(OFFTOPIC|BLOCKED)\]\s*/, '');
        s.cb.appendRow([new Date().toISOString(), cbMatric, cbName, cbClass, pg, safeQ, String(b.local_topic || 'Gemini AI'), gStatus, gem.model, cleanReply.slice(0, 200)]);
        return out_({ ok: true, reply: cleanReply, status: gStatus, source: 'gemini', model: gem.model });
      }
      s.cb.appendRow([new Date().toISOString(), cbMatric, cbName, cbClass, pg, safeQ, String(b.local_topic || 'Local KB'), String(b.local_status || 'ANSWERED_LOCAL'), 'local_fallback', String(b.local_reply || '').slice(0, 200)]);
      return out_({ ok: true, reply: String(b.local_reply || ''), status: 'ANSWERED_LOCAL', source: 'local_fallback' });
    }

    if (act === 'request_reset_tac') {
      var emailR = String(b.email || '').trim().toLowerCase();
      var fR = findUser_(s.u, emailR);
      if (!fR || String(fR.row[8]).toLowerCase() !== 'active') return out_({ ok: true, message: 'If this email is registered and active, a 6-digit Reset TAC has been sent (valid ' + TAC_EXPIRY_MIN + ' min). Check Inbox or Spam.' });
      var tacR = String(Math.floor(100000 + Math.random() * 900000));
      var nowR = new Date();
      s.t.appendRow([emailR, tacR, 'reset', new Date(nowR.getTime() + TAC_EXPIRY_MIN * 60000).toISOString(), 'FALSE', nowR.toISOString()]);
      MailApp.sendEmail({ to: emailR, subject: '[' + COURSE_TITLE + '] Password Reset TAC: ' + tacR, body: 'Your 6-digit password reset TAC is: ' + tacR + ' (valid for ' + TAC_EXPIRY_MIN + ' minutes).' });
      return out_({ ok: true, message: 'If this email is registered and active, a 6-digit Reset TAC has been sent (valid ' + TAC_EXPIRY_MIN + ' min). Check Inbox or Spam.' });
    }

    if (act === 'reset_password' || act === 'verify_reset_password') {
      var emailV = String(b.email || '').trim().toLowerCase();
      var pwV = String(b.new_password || b.password || '');
      if (pwV.length < 6) return out_({ ok: false, error: 'New password must be at least 6 characters.' });
      var fV = findUser_(s.u, emailV);
      if (!fV) return out_({ ok: false, error: 'Invalid TAC code.' });
      var tcV = checkTac_(s.t, emailV, String(b.tac || '').trim(), 'reset');
      if (!tcV.ok) return out_(tcV);
      s.t.getRange(tcV.rowIndex, 5).setValue('TRUE');
      var saltV = Utilities.getUuid().slice(0, 12);
      s.u.getRange(fV.rowIndex, 2).setValue(hashPw_(pwV, saltV));
      s.u.getRange(fV.rowIndex, 3).setValue(saltV);
      return out_({ ok: true, message: 'Password updated! Please log in.' });
    }

    if (act === 'get_progress') {
      var uG = verifyToken_(b.token);
      if (!uG) return out_({ ok: false, error: 'Please log in again.' });
      var emG = String(uG.email).trim().toLowerCase();
      var psG = getProgressSheet_();
      var fG = findProgressRow_(psG, emG);
      var stateG = {};
      if (fG) { try { stateG = JSON.parse(String(fG.row[1] || '{}')) || {}; } catch (eG) { stateG = {}; } }
      var fuG = findUser_(s.u, emG);
      var countsG = progressCountsFromLog_(s.r, emG, fuG ? fuG.row[5] : '');
      return out_({ ok: true, state: stateG, counts: countsG, updated_at: fG ? String(fG.row[2] || '') : '' });
    }

    if (act === 'save_progress') {
      var uS = verifyToken_(b.token);
      if (!uS) return out_({ ok: false, error: 'Please log in again.' });
      var emS = String(uS.email).trim().toLowerCase();
      var stS = b.state && typeof b.state === 'object' ? b.state : {};
      var clean = {};
      Object.keys(stS).forEach(function (k) {
        if (/^q_[a-z0-9-]{1,40}_\d{1,2}$/.test(k) && stS[k] && typeof stS[k] === 'object') {
          var ans = {};
          var srcA = stS[k].answers && typeof stS[k].answers === 'object' ? stS[k].answers : {};
          Object.keys(srcA).slice(0, 50).forEach(function (n) {
            var v = Number(srcA[n]);
            if (/^\d{1,2}$/.test(n) && v === Math.floor(v) && v >= 0 && v < 20) ans[n] = v;
          });
          clean[k] = { answers: ans, submitted: stS[k].submitted === true };
          return;
        }
        if (!/^t\d{1,2}$/.test(k) || !stS[k] || typeof stS[k] !== 'object') return;
        clean[k] = {};
        Object.keys(stS[k]).slice(0, 50).forEach(function (sec) {
          if (/^[\w-]{1,60}$/.test(sec) && stS[k][sec] === true) clean[k][sec] = true;
        });
      });
      var jsonS = JSON.stringify(clean);
      if (jsonS.length > 20000) return out_({ ok: false, error: 'Progress data too large.' });
      var psS = getProgressSheet_();
      var lock = LockService.getScriptLock();
      lock.waitLock(10000);
      try {
        var fS = findProgressRow_(psS, emS);
        var nowS = new Date().toISOString();
        if (fS) psS.getRange(fS.rowIndex, 2, 1, 2).setValues([[jsonS, nowS]]);
        else psS.appendRow([emS, jsonS, nowS]);
      } finally { lock.releaseLock(); }
      return out_({ ok: true, message: 'Progress saved.' });
    }

    if (act === 'log_progress' || act === 'save_record' || act === '') {
      var uAuth = b.token ? verifyToken_(b.token) : null;
      var fu = uAuth ? findUser_(s.u, uAuth.email) : null;
      var nm = fu ? String(fu.row[4]) : String(b.name || (uAuth ? uAuth.email : 'Student'));
      var mt = fu ? String(fu.row[5]) : String(b.matric || '-');
      var cl = fu ? String(fu.row[6]) : String(b.student_class || '-');
      var emLog = uAuth ? uAuth.email : String(b.email || '-');
      var headersR = s.r.getRange(1, 1, 1, s.r.getLastColumn()).getValues()[0].map(function (h) { return String(h).trim().toLowerCase(); });
      if (headersR.length >= 9 && headersR[1] === 'email') {
        s.r.appendRow([new Date().toISOString(), emLog, nm, mt, cl, String(b.activity || b.progress || 'Quiz'), String(b.topic || ''), String(b.score || ''), String(b.detail || '')]);
      } else {
        s.r.appendRow([new Date().toISOString(), mt, nm, cl, String(b.topic || ''), String(b.progress || b.activity || '100%'), String(b.score || '')]);
      }
      return out_({ ok: true, message: 'Record saved.' });
    }

    var auth = verifyToken_(b.token);
    if (!auth || (auth.role.indexOf('admin') === -1 && auth.role.indexOf('staff') === -1)) {
      return out_({ ok: false, error: 'Administrator or Staff access required.' });
    }

    if (act === 'admin_set_idle_timeout') {
      var actorId = auth.email;
      if (!isActiveAdmin_(s.u, actorId)) return out_({ ok: false, error: 'Only an active Admin can change the auto-logout period.' });
      var minsIn = Number(b.minutes);
      if (isNaN(minsIn) || Math.round(minsIn) !== minsIn || minsIn < 5 || minsIn > 1440) return out_({ ok: false, error: 'Minutes must be a whole number between 5 and 1440.' });
      PropertiesService.getScriptProperties().setProperty(IDLE_LOGOUT_PROP, String(minsIn));
      return out_({ ok: true, idle_logout_min: minsIn, message: 'Auto-logout period set to ' + minsIn + ' minutes.' });
    }

    if (act === 'admin_list_users') {
      return out_({ ok: true, users: listAllUsers_(s.u) });
    }

    if (act === 'admin_list_records') {
      return out_({ ok: true, records: listAllRecords_(s.r) });
    }

    if (act === 'admin_reset_password') {
      var emailA = String(b.target_email || b.email || '').trim().toLowerCase();
      var pwA = String(b.new_password || '');
      if (pwA.length < 6) return out_({ ok: false, error: 'Password must be at least 6 characters.' });
      var fA = findUser_(s.u, emailA);
      if (!fA) return out_({ ok: false, error: 'User not found.' });
      var saltA = Utilities.getUuid().slice(0, 12);
      s.u.getRange(fA.rowIndex, 2).setValue(hashPw_(pwA, saltA));
      s.u.getRange(fA.rowIndex, 3).setValue(saltA);
      if (b.notify_email !== false) {
        try { MailApp.sendEmail({ to: emailA, subject: '[' + COURSE_TITLE + '] Password Reset Notice', body: 'Your temporary password has been reset to: ' + pwA }); } catch (errMail) {}
      }
      return out_({ ok: true, message: 'Password reset for ' + emailA + '.' });
    }

    if (act === 'admin_add_user') {
      if (auth.role.toLowerCase().indexOf('admin') === -1) return out_({ ok: false, error: 'Admin privileges required.' });
      var newEmail = String(b.email || '').trim().toLowerCase();
      var newName = String(b.name || '').trim().toUpperCase();
      var newMatric = String(b.matric || '').trim().toUpperCase();
      var newRole = String(b.role || 'student').trim().toLowerCase();
      var newClass = newRole === 'student'
        ? normalizeStudentClass_(b.student_class)
        : String(b.student_class || '').trim().toUpperCase();
      var newStatus = String(b.status || 'active').trim().toLowerCase();
      var newPw = String(b.password || '');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) return out_({ ok: false, error: 'Valid email address is required.' });
      if (!newName || !newMatric || newPw.length < 6) return out_({ ok: false, error: 'Name, Matric/Staff Code, and password (min 6 chars) are required.' });
      if (newRole !== 'student' && newRole !== 'staff' && newRole !== 'admin,staff') return out_({ ok: false, error: 'Invalid role selected.' });
      if (newStatus !== 'active' && newStatus !== 'suspended') newStatus = 'active';
      if (findUser_(s.u, newEmail)) return out_({ ok: false, error: 'Email already exists in Users.' });
      var saltAdd = Utilities.getUuid().slice(0, 12);
      var nowAdd = new Date().toISOString();
      s.u.appendRow([newEmail, hashPw_(newPw, saltAdd), saltAdd, newRole, newName, newMatric, newClass || (newRole === 'student' ? '-' : 'JKM PMM'), 'TRUE', newStatus, nowAdd, '', 'ADMIN_ADDED']);
      if (b.notify_email === true) {
        try { MailApp.sendEmail({ to: newEmail, subject: '[' + COURSE_TITLE + '] Account Created', body: 'Your ILC account has been created.\nEmail: ' + newEmail + '\nCode/Matric: ' + newMatric + '\nRole: ' + newRole.toUpperCase() + '\nTemporary Password: ' + newPw }); } catch (errAddMail) {}
      }
      return out_({ ok: true, message: 'User ' + newName + ' (' + newEmail + ') added as ' + newRole.toUpperCase() + '.' });
    }

    if (act === 'admin_edit_user') {
      if (auth.role.toLowerCase().indexOf('admin') === -1) return out_({ ok: false, error: 'Admin privileges required.' });
      var editEmail = String(b.target_email || b.email || '').trim().toLowerCase();
      var fEdit = findUser_(s.u, editEmail);
      if (!fEdit) return out_({ ok: false, error: 'User not found.' });
      var updRole = String(b.role || fEdit.row[3]).trim().toLowerCase();
      var updName = String(b.name || fEdit.row[4]).trim().toUpperCase();
      var updMatric = String(b.matric || fEdit.row[5]).trim().toUpperCase();
      var updClass = updRole === 'student'
        ? normalizeStudentClass_(b.student_class || fEdit.row[6])
        : String(b.student_class || fEdit.row[6]).trim().toUpperCase();
      var updStatus = String(b.status || fEdit.row[8]).trim().toLowerCase();
      if (updRole !== 'student' && updRole !== 'staff' && updRole !== 'admin,staff') return out_({ ok: false, error: 'Invalid role selected.' });
      if (updStatus !== 'active' && updStatus !== 'suspended') updStatus = 'active';
      if (isPrimaryAdminRow_(fEdit.row)) {
        if (updRole.indexOf('admin') === -1) return out_({ ok: false, error: 'Primary Admin role cannot be removed.' });
        if (updStatus !== 'active') return out_({ ok: false, error: 'Primary Admin account cannot be suspended.' });
      }
      s.u.getRange(fEdit.rowIndex, 4).setValue(updRole);
      s.u.getRange(fEdit.rowIndex, 5).setValue(updName);
      s.u.getRange(fEdit.rowIndex, 6).setValue(updMatric);
      s.u.getRange(fEdit.rowIndex, 7).setValue(updClass);
      s.u.getRange(fEdit.rowIndex, 9).setValue(updStatus);
      return out_({ ok: true, message: 'User ' + updName + ' updated (Role: ' + updRole.toUpperCase() + ', Status: ' + updStatus.toUpperCase() + ').' });
    }

    if (act === 'admin_remove_user') {
      if (auth.role.toLowerCase().indexOf('admin') === -1) return out_({ ok: false, error: 'Admin privileges required.' });
      var delEmail = String(b.target_email || b.email || '').trim().toLowerCase();
      if (!delEmail) return out_({ ok: false, error: 'Target email is required.' });
      var fDel = findUser_(s.u, delEmail);
      if (!fDel) return out_({ ok: false, error: 'User not found.' });
      if (isPrimaryAdminRow_(fDel.row) || String(fDel.row[0]).trim().toLowerCase() === auth.email.toLowerCase()) {
        return out_({ ok: false, error: 'Primary Admin or currently signed-in Admin cannot be removed.' });
      }
      s.u.deleteRow(fDel.rowIndex);
      return out_({ ok: true, message: 'User ' + delEmail + ' removed permanently.' });
    }

    if (act === 'admin_list_access_codes') {
      var rowsC2 = s.c.getDataRange().getValues();
      var codes2 = [];
      for (var iC2 = 1; iC2 < rowsC2.length; iC2++) {
        var expC2 = String(rowsC2[iC2][2] || '');
        codes2.push({
          code: String(rowsC2[iC2][0] || ''),
          label: String(rowsC2[iC2][1] || ''),
          expires_at: expC2,
          status: String(rowsC2[iC2][3] || 'active').toLowerCase(),
          expired: isNaN(Date.parse(expC2)) || Date.now() > Date.parse(expC2),
          session_code: String(rowsC2[iC2][5] || '')
        });
      }
      return out_({ ok: true, codes: codes2 });
    }

    if (act === 'create_code' || act === 'admin_create_access_code' || act === 'admin_edit_access_code') {
      var origCodeN = String(b.original_code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      var codeN = String(b.code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      var labelN = String(b.label || 'Class Code').trim();
      var expN = String(b.expires_at || '').trim();
      var sessCodeN = String(b.session_code || '').trim().toUpperCase();
      var stCodeN = String(b.status || 'active').trim().toLowerCase();
      if (stCodeN !== 'active' && stCodeN !== 'disabled') stCodeN = 'active';
      if (codeN.length < 4 || isNaN(Date.parse(expN))) return out_({ ok: false, error: 'Valid code (min 4 chars) and expiry date required.' });
      var rowsN = s.c.getDataRange().getValues();
      var matchIdxN = -1;
      var dupIdxN = -1;
      for (var iN = 1; iN < rowsN.length; iN++) {
        var rowCodeU = String(rowsN[iN][0] || '').trim().toUpperCase();
        if (origCodeN && rowCodeU === origCodeN) matchIdxN = iN;
        if (rowCodeU === codeN) dupIdxN = iN;
      }
      if (origCodeN && matchIdxN > 0) {
        if (origCodeN !== codeN && dupIdxN > 0) {
          return out_({ ok: false, error: 'Target access code ' + codeN + ' already exists.' });
        }
        s.c.getRange(matchIdxN + 1, 1).setValue(codeN);
        s.c.getRange(matchIdxN + 1, 2).setValue(labelN);
        s.c.getRange(matchIdxN + 1, 3).setValue(new Date(expN).toISOString());
        s.c.getRange(matchIdxN + 1, 4).setValue(stCodeN);
        s.c.getRange(matchIdxN + 1, 6).setValue(sessCodeN);
        return out_({ ok: true, message: 'Access Code ' + codeN + ' updated.' });
      }
      if (dupIdxN > 0) {
        s.c.getRange(dupIdxN + 1, 2).setValue(labelN);
        s.c.getRange(dupIdxN + 1, 3).setValue(new Date(expN).toISOString());
        s.c.getRange(dupIdxN + 1, 4).setValue(stCodeN);
        s.c.getRange(dupIdxN + 1, 6).setValue(sessCodeN);
        return out_({ ok: true, message: 'Access Code ' + codeN + ' updated.' });
      }
      s.c.appendRow([codeN, labelN, new Date(expN).toISOString(), stCodeN, new Date().toISOString(), sessCodeN]);
      return out_({ ok: true, message: 'Access Code ' + codeN + ' created.' });
    }

    if (act === 'admin_remove_access_code' || act === 'admin_delete_access_code') {
      var codeDel = String(b.code || '').trim().toUpperCase();
      if (!codeDel) return out_({ ok: false, error: 'Access code is required.' });
      var rowsDelC = s.c.getDataRange().getValues();
      for (var iDelC = 1; iDelC < rowsDelC.length; iDelC++) {
        if (String(rowsDelC[iDelC][0] || '').trim().toUpperCase() === codeDel) {
          s.c.deleteRow(iDelC + 1);
          return out_({ ok: true, message: 'Access Code ' + codeDel + ' removed permanently.' });
        }
      }
      return out_({ ok: false, error: 'Access code not found.' });
    }

    if (act === 'admin_list_sessions') {
      return out_({ ok: true, sessions: listAllSessions_(s.sess) });
    }

    if (act === 'admin_create_session' || act === 'admin_edit_session') {
      if (!isActiveAdmin_(s.u, auth.email)) return out_({ ok: false, error: 'Admin privileges required.' });
      var origSc = String(b.original_session_code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      var sc = String(b.session_code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      var sl = String(b.label || sc).trim();
      var sd = String(b.start_date || '').trim().slice(0, 10);
      var ed = String(b.end_date || '').trim().slice(0, 10);
      var stReq = String(b.status || 'active').trim().toLowerCase();
      var tcReq = normalizeTargetClasses_(b.target_classes);
      if (stReq !== 'active' && stReq !== 'closed') stReq = 'active';
      if (sc.length < 3 || !/^\d{4}-\d{2}-\d{2}$/.test(ed)) return out_({ ok: false, error: 'Valid session code and end date (YYYY-MM-DD) required.' });
      if (sd && !/^\d{4}-\d{2}-\d{2}$/.test(sd)) return out_({ ok: false, error: 'Start date must be YYYY-MM-DD.' });
      if (sd && ed && sd > ed) return out_({ ok: false, error: 'Start date cannot be after end date.' });
      var targetRow = origSc ? findSessionRow_(s.sess, origSc) : findSessionRow_(s.sess, sc);
      if (targetRow) {
        if (origSc && origSc !== sc) {
          if (findSessionRow_(s.sess, sc)) return out_({ ok: false, error: 'Target session code ' + sc + ' already exists.' });
          s.sess.getRange(targetRow.rowIndex, 1).setValue(sc);
          var cRowsRn = s.c.getDataRange().getValues();
          for (var icR = 1; icR < cRowsRn.length; icR++) {
            if (String(cRowsRn[icR][5] || '').trim().toUpperCase() === origSc) {
              s.c.getRange(icR + 1, 6).setValue(sc);
            }
          }
          var uRowsRn = s.u.getDataRange().getValues();
          for (var iuR = 1; iuR < uRowsRn.length; iuR++) {
            if (String(uRowsRn[iuR][11] || '').trim().toUpperCase() === origSc) {
              s.u.getRange(iuR + 1, 12).setValue(sc);
            }
          }
        }
        s.sess.getRange(targetRow.rowIndex, 2).setValue(sl);
        s.sess.getRange(targetRow.rowIndex, 3, 1, 2).setNumberFormat('@').setValues([[sd, ed]]);
        s.sess.getRange(targetRow.rowIndex, 5).setValue(stReq);
        s.sess.getRange(targetRow.rowIndex, 7).setValue(tcReq);
        return out_({ ok: true, message: 'Academic Session ' + sc + ' updated (Classes: ' + tcReq + ').' });
      }
      var nextRowS = s.sess.getLastRow() + 1;
      s.sess.getRange(nextRowS, 3, 1, 2).setNumberFormat('@');
      s.sess.appendRow([sc, sl, sd, ed, stReq, new Date().toISOString(), tcReq]);
      return out_({ ok: true, message: 'Academic Session ' + sc + ' created (Classes: ' + tcReq + ').' });
    }

    if (act === 'admin_remove_session' || act === 'admin_delete_session') {
      if (!isActiveAdmin_(s.u, auth.email)) return out_({ ok: false, error: 'Admin privileges required.' });
      var scR = String(b.session_code || '').trim().toUpperCase();
      if (!scR) return out_({ ok: false, error: 'Session code is required.' });
      var exR = findSessionRow_(s.sess, scR);
      if (!exR) return out_({ ok: false, error: 'Session not found.' });
      s.sess.deleteRow(exR.rowIndex);
      var unlinkedUsers = 0;
      var uRowsDel = s.u.getDataRange().getValues();
      for (var iuD = 1; iuD < uRowsDel.length; iuD++) {
        if (String(uRowsDel[iuD][11] || '').trim().toUpperCase() === scR) {
          s.u.getRange(iuD + 1, 12).setValue('');
          unlinkedUsers++;
        }
      }
      var unlinkedCodes = 0;
      var cRowsDel = s.c.getDataRange().getValues();
      for (var icD = 1; icD < cRowsDel.length; icD++) {
        if (String(cRowsDel[icD][5] || '').trim().toUpperCase() === scR) {
          s.c.getRange(icD + 1, 6).setValue('');
          unlinkedCodes++;
        }
      }
      return out_({ ok: true, message: 'Academic Session ' + scR + ' removed permanently (unlinked ' + unlinkedUsers + ' student(s) and ' + unlinkedCodes + ' access code(s)).' });
    }

    if (act === 'admin_toggle_session') {
      if (!isActiveAdmin_(s.u, auth.email)) return out_({ ok: false, error: 'Admin privileges required.' });
      var scT = String(b.session_code || '').trim().toUpperCase();
      var stS = String(b.status || 'closed').trim().toLowerCase();
      var exT = findSessionRow_(s.sess, scT);
      if (!exT) return out_({ ok: false, error: 'Session not found.' });
      s.sess.getRange(exT.rowIndex, 5).setValue(stS);
      return out_({ ok: true, message: 'Academic Session ' + scT + ' set to ' + stS.toUpperCase() + '.' });
    }

    if (act === 'admin_assign_all_session') {
      if (!isActiveAdmin_(s.u, auth.email)) return out_({ ok: false, error: 'Admin privileges required.' });
      var targetSc = String(b.session_code || '').trim().toUpperCase();
      var foundSessA = findSessionRow_(s.sess, targetSc);
      if (!foundSessA) return out_({ ok: false, error: 'Target Academic Session not found.' });
      var rawClassesA = b.target_classes !== undefined ? b.target_classes : foundSessA.row[6];
      var normClassesA = normalizeTargetClasses_(rawClassesA);
      var classSetA = {};
      var isAllClassesA = (normClassesA === 'ALL');
      if (!isAllClassesA) {
        var clsArrA = normClassesA.split(',');
        for (var ci = 0; ci < clsArrA.length; ci++) classSetA[clsArrA[ci]] = true;
      }
      var overwriteAllA = b.overwrite !== false;
      var uRowsA = s.u.getDataRange().getValues();
      var updatedStudents = 0;
      var alreadyOnSess = 0;
      for (var iu = 1; iu < uRowsA.length; iu++) {
        if (String(uRowsA[iu][3] || '').trim().toLowerCase() === 'student') {
          var stuClsNorm = normalizeStudentClass_(uRowsA[iu][6]);
          var curCodeU = String(uRowsA[iu][11] || '').trim().toUpperCase();
          var inScope = isAllClassesA || Boolean(classSetA[stuClsNorm]);
          if (!inScope) continue;
          if (curCodeU === targetSc) {
            alreadyOnSess++;
            continue;
          }
          if (overwriteAllA || !curCodeU || curCodeU === 'ADMIN_ADDED') {
            s.u.getRange(iu + 1, 12).setValue(targetSc);
            updatedStudents++;
          }
        }
      }
      var cRowsA = s.c.getDataRange().getValues();
      var updatedCodes = 0;
      for (var ic = 1; ic < cRowsA.length; ic++) {
        var curCodeSess = String(cRowsA[ic][5] || '').trim().toUpperCase();
        if (curCodeSess === targetSc) continue;
        if (!overwriteAllA && curCodeSess) continue;
        if (isAllClassesA) {
          s.c.getRange(ic + 1, 6).setValue(targetSc);
          updatedCodes++;
        } else {
          var codeLblNorm = normalizeStudentClass_(cRowsA[ic][1]);
          for (var kCls in classSetA) {
            if (codeLblNorm.indexOf(kCls) !== -1) {
              s.c.getRange(ic + 1, 6).setValue(targetSc);
              updatedCodes++;
              break;
            }
          }
        }
      }
      var scopeTxt = isAllClassesA ? 'ALL CLASSES' : normClassesA;
      var alreadyNote = alreadyOnSess > 0 ? ' (' + alreadyOnSess + ' already in ' + targetSc + ')' : '';
      return out_({ ok: true, message: 'Assigned ' + updatedStudents + ' student(s)' + alreadyNote + ' and ' + updatedCodes + ' access code(s) [Scope: ' + scopeTxt + '] to session ' + targetSc + '.' });
    }

    if (act === 'admin_list_chatbot_logs') {
      return out_({ ok: true, logs: listAllChatbotLogs_(s.cb) });
    }

    if (act === 'toggle_code' || act === 'admin_toggle_access_code') {
      var codeT = String(b.code || '').trim().toUpperCase();
      var stT = String(b.status || 'disabled').trim().toLowerCase();
      var rowsT = s.c.getDataRange().getValues();
      for (var iT = 1; iT < rowsT.length; iT++) {
        if (String(rowsT[iT][0]).trim().toUpperCase() === codeT) {
          s.c.getRange(iT + 1, 4).setValue(stT);
          return out_({ ok: true, message: 'Access Code ' + codeT + ' set to ' + stT + '.' });
        }
      }
      return out_({ ok: false, error: 'Code not found.' });
    }

    return out_({ ok: false, error: 'Unknown action.' });
  } catch (err) {
    return out_({ ok: false, error: 'Server error: ' + String(err) });
  }
}
