var ADMIN_EMAIL = 'muhdhafizzullah@pmm.edu.my';
var ADMIN_CODE = 'JMHZ';
var ADMIN_NAME = 'Muhammad Hafizzullah bin Zakaria (JMHZ)';
var ADMIN_SALT = 'djj40352pmm1';
var ADMIN_SALTED_HASH = 'a1a6f117fe4fe93d961dc44706d77a08841f027e5e3437d104a9abcf20aac0e4';
var TAC_EXPIRY_MIN = 10;
var COURSE_TITLE = 'DJJ40352 - C Programming ILC (PMM)';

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
    c.appendRow(['code','label','expires_at','status','created_at']);
    c.getRange(1, 1, 1, 5).setFontWeight('bold');
  }
  var r = ss.getSheetByName('Rekod_Kemajuan_Kuiz');
  if (!r) {
    r = ss.insertSheet('Rekod_Kemajuan_Kuiz');
    r.appendRow(['timestamp','email','name','matric','student_class','activity','topic','score','detail']);
    r.getRange(1, 1, 1, 9).setFontWeight('bold');
  }
  ensureAdmin_(u);
  return { u: u, t: t, c: c, r: r };
}

function ensureAdmin_(u) {
  var rows = u.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === ADMIN_EMAIL.toLowerCase()) return;
  }
  u.appendRow([ADMIN_EMAIL.toLowerCase(), ADMIN_SALTED_HASH, ADMIN_SALT, 'admin,staff', ADMIN_NAME, ADMIN_CODE, 'JKM', 'TRUE', 'active', new Date().toISOString(), '', 'ADMIN']);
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
  if (!target) return { ok: false, error: 'Lecturer Access Code (Kod Akses) is required.' };
  var rows = c.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toUpperCase() === target) {
      if (String(rows[i][3]).trim().toLowerCase() !== 'active') return { ok: false, error: 'Access Code disabled by lecturer.' };
      var exp = Date.parse(String(rows[i][2]).trim());
      if (isNaN(exp) || Date.now() > exp) return { ok: false, error: 'Access Code has expired. Request a new code from your lecturer.' };
      return { ok: true, code: target };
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

function doGet() {
  return out_({ ok: true, service: 'DJJ40352 Auth, Email TAC & Progress API' });
}

function doPost(e) {
  try {
    var b = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var act = String(b.action || '').trim();
    var s = getSheets_();

    if (act === 'request_tac') {
      var email = String(b.email || '').trim().toLowerCase();
      var matric = String(b.matric || '').trim().toUpperCase();
      if (matric.length < 5) return out_({ ok: false, error: 'Enter valid No. Pendaftaran Pelajar.' });
      var cc = checkCode_(s.c, b.access_code);
      if (!cc.ok) return out_(cc);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return out_({ ok: false, error: 'Invalid email address.' });
      if (findUser_(s.u, email)) return out_({ ok: false, error: 'Email already registered. Please login.' });
      var tac = String(Math.floor(100000 + Math.random() * 900000));
      var now = new Date();
      s.t.appendRow([email, tac, 'register', new Date(now.getTime() + TAC_EXPIRY_MIN * 60000).toISOString(), 'FALSE', now.toISOString()]);
      MailApp.sendEmail({ to: email, subject: '[' + COURSE_TITLE + '] Kod TAC Pendaftaran: ' + tac, body: 'Kod TAC 6-digit pendaftaran anda: ' + tac + ' (sah ' + TAC_EXPIRY_MIN + ' minit).' });
      return out_({ ok: true, message: '6-digit TAC sent to ' + email + ' (valid ' + TAC_EXPIRY_MIN + ' min).' });
    }

    if (act === 'verify_register') {
      var email2 = String(b.email || '').trim().toLowerCase();
      var tac2 = String(b.tac || '').trim();
      var pw2 = String(b.password || '');
      var name2 = String(b.name || '').trim();
      var matric2 = String(b.matric || '').trim().toUpperCase();
      var cls2 = String(b.student_class || '').trim().toUpperCase();
      var code2 = String(b.access_code || '').trim().toUpperCase();
      if (!email2 || !tac2 || !name2 || !matric2 || !cls2 || !code2 || pw2.length < 6) return out_({ ok: false, error: 'All fields required (password min 6 chars).' });
      var cc2 = checkCode_(s.c, code2);
      if (!cc2.ok) return out_(cc2);
      if (findUser_(s.u, email2)) return out_({ ok: false, error: 'Email already registered.' });
      var tc2 = checkTac_(s.t, email2, tac2, 'register');
      if (!tc2.ok) return out_(tc2);
      s.t.getRange(tc2.rowIndex, 5).setValue('TRUE');
      var salt2 = Utilities.getUuid().slice(0, 12);
      var now2 = new Date().toISOString();
      s.u.appendRow([email2, hashPw_(pw2, salt2), salt2, 'student', name2, matric2, cls2, 'TRUE', 'active', now2, now2, code2]);
      return out_({ ok: true, user: { email: email2, role: 'student', name: name2, matric: matric2, student_class: cls2 }, token: makeToken_(email2, 'student') });
    }

    if (act === 'login') {
      var idIn = String(b.email || b.identifier || '').trim();
      var pwIn = String(b.password || '');
      var f = findUser_(s.u, idIn);
      if (!f) return out_({ ok: false, error: 'Account not found. Please register first.' });
      if (String(f.row[8]).toLowerCase() !== 'active') return out_({ ok: false, error: 'Account suspended. Contact lecturer.' });
      if (hashPw_(pwIn, String(f.row[2])) !== String(f.row[1])) return out_({ ok: false, error: 'Incorrect password.' });
      var emFound = String(f.row[0]).trim().toLowerCase();
      var roleFound = String(f.row[3]);
      var reqRole = String(b.requested_role || '').toLowerCase();
      if ((reqRole === 'admin' || reqRole === 'staff') && roleFound.toLowerCase().indexOf(reqRole) === -1) {
        return out_({ ok: false, error: 'This account does not have ' + reqRole.toUpperCase() + ' privileges.' });
      }
      s.u.getRange(f.rowIndex, 11).setValue(new Date().toISOString());
      return out_({ ok: true, user: { email: emFound, role: roleFound, name: f.row[4], matric: f.row[5], student_class: f.row[6] }, token: makeToken_(emFound, roleFound) });
    }

    if (act === 'request_reset_tac') {
      var emailR = String(b.email || '').trim().toLowerCase();
      var fR = findUser_(s.u, emailR);
      if (!fR) return out_({ ok: false, error: 'Email not found.' });
      if (String(fR.row[8]).toLowerCase() !== 'active') return out_({ ok: false, error: 'Account suspended.' });
      var tacR = String(Math.floor(100000 + Math.random() * 900000));
      var nowR = new Date();
      s.t.appendRow([emailR, tacR, 'reset', new Date(nowR.getTime() + TAC_EXPIRY_MIN * 60000).toISOString(), 'FALSE', nowR.toISOString()]);
      MailApp.sendEmail({ to: emailR, subject: '[' + COURSE_TITLE + '] Kod TAC Reset Password: ' + tacR, body: 'Kod TAC 6-digit reset kata laluan anda: ' + tacR + ' (sah ' + TAC_EXPIRY_MIN + ' minit).' });
      return out_({ ok: true, message: 'Reset TAC sent to ' + emailR + '.' });
    }

    if (act === 'verify_reset_password') {
      var emailV = String(b.email || '').trim().toLowerCase();
      var pwV = String(b.new_password || '');
      if (pwV.length < 6) return out_({ ok: false, error: 'New password min 6 chars.' });
      var fV = findUser_(s.u, emailV);
      if (!fV) return out_({ ok: false, error: 'Account not found.' });
      var tcV = checkTac_(s.t, emailV, String(b.tac || '').trim(), 'reset');
      if (!tcV.ok) return out_(tcV);
      s.t.getRange(tcV.rowIndex, 5).setValue('TRUE');
      var saltV = Utilities.getUuid().slice(0, 12);
      s.u.getRange(fV.rowIndex, 2).setValue(hashPw_(pwV, saltV));
      s.u.getRange(fV.rowIndex, 3).setValue(saltV);
      return out_({ ok: true, message: 'Password updated! Please login.' });
    }

    if (act === 'log_progress') {
      var uAuth = verifyToken_(b.token);
      if (!uAuth) return out_({ ok: false, error: 'Valid login session required.' });
      var fu = findUser_(s.u, uAuth.email);
      var nm = fu ? String(fu.row[4]) : uAuth.email;
      var mt = fu ? String(fu.row[5]) : '-';
      var cl = fu ? String(fu.row[6]) : '-';
      s.r.appendRow([new Date().toISOString(), uAuth.email, nm, mt, cl, String(b.activity || 'Quiz'), String(b.topic || ''), String(b.score || ''), String(b.detail || '')]);
      return out_({ ok: true, message: 'Record saved.' });
    }

    var auth = verifyToken_(b.token);
    if (!auth || (auth.role.indexOf('admin') === -1 && auth.role.indexOf('staff') === -1)) {
      return out_({ ok: false, error: 'Administrator or Staff access required.' });
    }

    if (act === 'admin_list_users') {
      var rowsU = s.u.getDataRange().getValues();
      var users = [];
      for (var iU = 1; iU < rowsU.length; iU++) {
        users.push({ email: rowsU[iU][0], role: rowsU[iU][3], name: rowsU[iU][4], matric: rowsU[iU][5], student_class: rowsU[iU][6], verified: rowsU[iU][7], status: rowsU[iU][8], last_login: rowsU[iU][10] });
      }
      return out_({ ok: true, users: users });
    }

    if (act === 'admin_list_records') {
      var rowsR = s.r.getDataRange().getValues();
      var records = [];
      for (var iR = rowsR.length - 1; iR >= 1; iR--) {
        records.push({ timestamp: rowsR[iR][0], email: rowsR[iR][1], name: rowsR[iR][2], matric: rowsR[iR][3], student_class: rowsR[iR][4], activity: rowsR[iR][5], topic: rowsR[iR][6], score: rowsR[iR][7], detail: rowsR[iR][8] });
      }
      return out_({ ok: true, records: records });
    }

    if (act === 'admin_reset_password') {
      var emailA = String(b.target_email || '').trim().toLowerCase();
      var pwA = String(b.new_password || '');
      if (pwA.length < 6) return out_({ ok: false, error: 'Password min 6 chars.' });
      var fA = findUser_(s.u, emailA);
      if (!fA) return out_({ ok: false, error: 'User not found.' });
      var saltA = Utilities.getUuid().slice(0, 12);
      s.u.getRange(fA.rowIndex, 2).setValue(hashPw_(pwA, saltA));
      s.u.getRange(fA.rowIndex, 3).setValue(saltA);
      if (b.notify_email !== false) {
        try { MailApp.sendEmail({ to: emailA, subject: '[' + COURSE_TITLE + '] Kata Laluan Ditetapkan Semula', body: 'Kata laluan sementara baharu anda: ' + pwA }); } catch (errMail) {}
      }
      return out_({ ok: true, message: 'Password reset for ' + emailA + '.' });
    }

    if (act === 'admin_list_access_codes') {
      var rowsC = s.c.getDataRange().getValues();
      var codes = [];
      for (var iC = 1; iC < rowsC.length; iC++) {
        var expC = String(rowsC[iC][2]);
        codes.push({ code: String(rowsC[iC][0]), label: String(rowsC[iC][1]), expires_at: expC, status: String(rowsC[iC][3]).toLowerCase(), expired: isNaN(Date.parse(expC)) || Date.now() > Date.parse(expC) });
      }
      return out_({ ok: true, codes: codes });
    }

    if (act === 'admin_create_access_code') {
      var codeN = String(b.code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      var labelN = String(b.label || 'Class Code').trim();
      var expN = String(b.expires_at || '').trim();
      if (codeN.length < 4 || isNaN(Date.parse(expN))) return out_({ ok: false, error: 'Valid code (min 4 chars) & expiry date required.' });
      var rowsN = s.c.getDataRange().getValues();
      for (var iN = 1; iN < rowsN.length; iN++) {
        if (String(rowsN[iN][0]).trim().toUpperCase() === codeN) {
          s.c.getRange(iN + 1, 2).setValue(labelN);
          s.c.getRange(iN + 1, 3).setValue(new Date(expN).toISOString());
          s.c.getRange(iN + 1, 4).setValue('active');
          return out_({ ok: true, message: 'Access Code ' + codeN + ' updated.' });
        }
      }
      s.c.appendRow([codeN, labelN, new Date(expN).toISOString(), 'active', new Date().toISOString()]);
      return out_({ ok: true, message: 'Access Code ' + codeN + ' created.' });
    }

    if (act === 'admin_toggle_access_code') {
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
    return out_({ ok: false, error: 'Server error: ' + err.message });
  }
}
