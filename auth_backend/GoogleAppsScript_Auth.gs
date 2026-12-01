/**
 * ============================================================================
 * DJJ40352 – Computer Programming (Politeknik Merlimau Melaka)
 * Unified Authentication & Email TAC Backend (Google Apps Script + Google Sheet)
 * Shared by BOTH GitHub Pages and Streamlit Cloud.
 *
 * SETUP (3 Minutes):
 * 1. Create a new Google Sheet under muhdhafizzullah@pmm.edu.my (e.g. "DJJ40352_Auth_DB").
 * 2. Open Extensions > Apps Script, delete any default code, and paste this entire file.
 * 3. Click Deploy > New deployment > Web app:
 *    - Execute as: Me (muhdhafizzullah@pmm.edu.my)
 *    - Who has access: Anyone
 * 4. Copy the Web App URL (ends with /exec) and paste it into:
 *    - assets/js/auth-config.js  (for GitHub Pages)
 *    - auth_client.py or Streamlit Secrets AUTH_API_URL (for Streamlit)
 * ============================================================================
 */

const ADMIN_EMAIL = 'muhdhafizzullah@pmm.edu.my';
const ADMIN_DEFAULT_PASS = 'Pmm2022@hafiz';
const ADMIN_NAME = 'En. Muhammad Hafizzullah (Admin & Staf)';
const TAC_EXPIRY_MINUTES = 10;
const COURSE_TITLE = 'DJJ40352 – Computer Programming (PMM)';

function getSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let usersSheet = ss.getSheetByName('Users');
  if (!usersSheet) {
    usersSheet = ss.insertSheet('Users');
    usersSheet.appendRow([
      'email', 'password_hash', 'salt', 'role', 'name',
      'matric', 'student_class', 'verified', 'status', 'created_at', 'last_login', 'access_code_used'
    ]);
    usersSheet.getRange(1, 1, 1, 12).setFontWeight('bold');
  }

  let tacSheet = ss.getSheetByName('TAC_Codes');
  if (!tacSheet) {
    tacSheet = ss.insertSheet('TAC_Codes');
    tacSheet.appendRow(['email', 'tac_code', 'purpose', 'expires_at', 'used', 'created_at']);
    tacSheet.getRange(1, 1, 1, 6).setFontWeight('bold');
  }

  let codeSheet = ss.getSheetByName('Access_Codes');
  if (!codeSheet) {
    codeSheet = ss.insertSheet('Access_Codes');
    codeSheet.appendRow(['code', 'label', 'expires_at', 'status', 'created_at']);
    codeSheet.getRange(1, 1, 1, 5).setFontWeight('bold');
  }

  // Ensure Administrator + Staff account exists
  ensureAdminAccount_(usersSheet);
  return { usersSheet, tacSheet, codeSheet };
}

function validateAccessCode_(codeSheet, rawCode) {
  const target = String(rawCode || '').trim().toUpperCase();
  if (!target) {
    return { ok: false, error: 'Lecturer Access Code (Kod Akses) is required.' };
  }
  const data = codeSheet.getDataRange().getValues();
  const nowMs = Date.now();
  for (let i = 1; i < data.length; i++) {
    const c = String(data[i][0]).trim().toUpperCase();
    const expStr = String(data[i][2]).trim();
    const status = String(data[i][3]).trim().toLowerCase();
    if (c === target) {
      if (status !== 'active') {
        return { ok: false, error: 'This Access Code has been disabled by your lecturer.' };
      }
      const expMs = Date.parse(expStr);
      if (isNaN(expMs) || nowMs > expMs) {
        return { ok: false, error: 'This Access Code has expired. Please request a new Access Code from your lecturer.' };
      }
      return { ok: true, code: c, expires_at: expStr };
    }
  }
  return { ok: false, error: 'Invalid Lecturer Access Code. Please check with your lecturer.' };
}

function ensureAdminAccount_(usersSheet) {
  const data = usersSheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).trim().toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
      return;
    }
  }
  const salt = Utilities.getUuid().slice(0, 12);
  const hash = hashPassword_(ADMIN_DEFAULT_PASS, salt);
  const now = new Date().toISOString();
  usersSheet.appendRow([
    ADMIN_EMAIL.toLowerCase(), hash, salt, 'admin,staff', ADMIN_NAME,
    'STAFF-PMM', 'JKM', 'TRUE', 'active', now, ''
  ]);
}

function hashPassword_(password, salt) {
  const raw = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    salt + '::' + password,
    Utilities.Charset.UTF_8
  );
  return raw.map(b => ('0' + ((b < 0 ? b + 256 : b)).toString(16)).slice(-2)).join('');
}

function makeToken_(email, role) {
  const secret = PropertiesService.getScriptProperties().getProperty('TOKEN_SECRET') || initSecret_();
  const payload = email + '|' + role + '|' + Date.now();
  const sig = hashPassword_(payload, secret).slice(0, 24);
  return Utilities.base64EncodeWebSafe(payload + '|' + sig);
}

function verifyToken_(token) {
  if (!token) return null;
  try {
    const secret = PropertiesService.getScriptProperties().getProperty('TOKEN_SECRET') || initSecret_();
    const decoded = Utilities.newBlob(Utilities.base64DecodeWebSafe(token)).getDataAsString();
    const parts = decoded.split('|');
    if (parts.length !== 4) return null;
    const [email, role, ts, sig] = parts;
    const expected = hashPassword_(email + '|' + role + '|' + ts, secret).slice(0, 24);
    if (sig !== expected) return null;
    // Token valid for 24 hours
    if (Date.now() - Number(ts) > 24 * 60 * 60 * 1000) return null;
    return { email, role };
  } catch (e) {
    return null;
  }
}

function initSecret_() {
  const s = Utilities.getUuid() + Utilities.getUuid();
  PropertiesService.getScriptProperties().setProperty('TOKEN_SECRET', s);
  return s;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function findUserRow_(usersSheet, email) {
  const target = String(email || '').trim().toLowerCase();
  const data = usersSheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).trim().toLowerCase() === target) {
      return { rowIndex: i + 1, row: data[i] };
    }
  }
  return null;
}

function doGet() {
  return jsonOut_({ ok: true, service: 'DJJ40352 Auth & Email TAC API' });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const action = String(body.action || '').trim();
    const { usersSheet, tacSheet, codeSheet } = getSheets_();

    // 1. REQUEST 6-DIGIT EMAIL TAC (requires valid Matric + active non-expired Access Code)
    if (action === 'request_tac') {
      const email = String(body.email || '').trim().toLowerCase();
      const matric = String(body.matric || '').trim().toUpperCase();
      const accessCode = String(body.access_code || '').trim().toUpperCase();

      if (!matric || matric.length < 5) {
        return jsonOut_({ ok: false, error: 'Please enter a valid Student Registration No. (No. Pendaftaran).' });
      }
      const codeCheck = validateAccessCode_(codeSheet, accessCode);
      if (!codeCheck.ok) {
        return jsonOut_(codeCheck);
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return jsonOut_({ ok: false, error: 'Please enter a valid email address.' });
      }
      if (findUserRow_(usersSheet, email)) {
        return jsonOut_({ ok: false, error: 'This email is already registered. Please log in instead.' });
      }

      const tac = String(Math.floor(100000 + Math.random() * 900000));
      const now = new Date();
      const expires = new Date(now.getTime() + TAC_EXPIRY_MINUTES * 60 * 1000);
      tacSheet.appendRow([email, tac, 'register', expires.toISOString(), 'FALSE', now.toISOString()]);

      const subject = `[${COURSE_TITLE}] Kod Pengesahan TAC Pendaftaran: ${tac}`;
      const plainBody =
        `Assalamualaikum / Salam Sejahtera,\n\n` +
        `Kod TAC 6-digit untuk pendaftaran akaun ${COURSE_TITLE} anda ialah:\n\n` +
        `    ${tac}\n\n` +
        `Kod ini sah selama ${TAC_EXPIRY_MINUTES} minit.\n` +
        `Jika anda tidak membuat permintaan ini, sila abaikan emel ini.\n\n` +
        `Politeknik Merlimau Melaka • Jabatan Kejuruteraan Mekanikal`;

      MailApp.sendEmail({
        to: email,
        subject: subject,
        body: plainBody
      });

      return jsonOut_({
        ok: true,
        message: `A 6-digit TAC has been sent to ${email}. Please check your Inbox or Spam folder (valid ${TAC_EXPIRY_MINUTES} minutes).`
      });
    }

    // 2. VERIFY TAC & COMPLETE REGISTRATION
    if (action === 'verify_register') {
      const email = String(body.email || '').trim().toLowerCase();
      const tac = String(body.tac || '').trim();
      const password = String(body.password || '');
      const name = String(body.name || '').trim();
      const matric = String(body.matric || '').trim().toUpperCase();
      const studentClass = String(body.student_class || '').trim().toUpperCase();
      const accessCode = String(body.access_code || '').trim().toUpperCase();

      if (!email || !tac || !password || !name || !matric || !studentClass || !accessCode) {
        return jsonOut_({ ok: false, error: 'All fields including Registration No., Lecturer Access Code, and 6-digit TAC are required.' });
      }
      const codeCheck = validateAccessCode_(codeSheet, accessCode);
      if (!codeCheck.ok) {
        return jsonOut_(codeCheck);
      }
      if (password.length < 6) {
        return jsonOut_({ ok: false, error: 'Password must be at least 6 characters.' });
      }
      if (findUserRow_(usersSheet, email)) {
        return jsonOut_({ ok: false, error: 'Email already registered. Please log in.' });
      }

      // Check latest matching TAC
      const tacData = tacSheet.getDataRange().getValues();
      let matchedRow = -1;
      const nowMs = Date.now();
      for (let i = tacData.length - 1; i >= 1; i--) {
        const rEmail = String(tacData[i][0]).trim().toLowerCase();
        const rTac = String(tacData[i][1]).trim();
        const rExp = Date.parse(tacData[i][3]);
        const rUsed = String(tacData[i][4]).toUpperCase() === 'TRUE';
        if (rEmail === email && rTac === tac && !rUsed) {
          if (nowMs <= rExp) {
            matchedRow = i + 1;
          } else {
            return jsonOut_({ ok: false, error: 'TAC code has expired. Please request a new TAC.' });
          }
          break;
        }
      }

      if (matchedRow === -1) {
        return jsonOut_({ ok: false, error: 'Invalid TAC code. Please check your email and try again.' });
      }

      // Mark TAC used
      tacSheet.getRange(matchedRow, 5).setValue('TRUE');

      // Create verified student account
      const salt = Utilities.getUuid().slice(0, 12);
      const hash = hashPassword_(password, salt);
      const nowIso = new Date().toISOString();
      const role = 'student';
      usersSheet.appendRow([
        email, hash, salt, role, name, matric, studentClass, 'TRUE', 'active', nowIso, nowIso, accessCode
      ]);

      const token = makeToken_(email, role);
      return jsonOut_({
        ok: true,
        user: { email, role, name, matric, student_class: studentClass },
        token: token
      });
    }

    // 3. LOGIN
    if (action === 'login') {
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      if (!email || !password) {
        return jsonOut_({ ok: false, error: 'Email and password are required.' });
      }

      const found = findUserRow_(usersSheet, email);
      if (!found) {
        return jsonOut_({ ok: false, error: 'Account not found. Please register first with Email TAC.' });
      }

      const r = found.row;
      const storedHash = String(r[1]);
      const salt = String(r[2]);
      const role = String(r[3]);
      const status = String(r[8]).toLowerCase();

      if (status !== 'active') {
        return jsonOut_({ ok: false, error: 'This account is suspended. Please contact your lecturer.' });
      }
      if (hashPassword_(password, salt) !== storedHash) {
        return jsonOut_({ ok: false, error: 'Incorrect password.' });
      }

      usersSheet.getRange(found.rowIndex, 11).setValue(new Date().toISOString());
      const token = makeToken_(email, role);
      return jsonOut_({
        ok: true,
        user: {
          email: r[0],
          role: role,
          name: r[4],
          matric: r[5],
          student_class: r[6]
        },
        token: token
      });
    }

    // 4. ADMIN: LIST USERS
    if (action === 'admin_list_users') {
      const auth = verifyToken_(body.token);
      if (!auth || !auth.role.includes('admin')) {
        return jsonOut_({ ok: false, error: 'Administrator access required.' });
      }
      const data = usersSheet.getDataRange().getValues();
      const users = [];
      for (let i = 1; i < data.length; i++) {
        users.push({
          email: data[i][0],
          role: data[i][3],
          name: data[i][4],
          matric: data[i][5],
          student_class: data[i][6],
          verified: data[i][7],
          status: data[i][8],
          created_at: data[i][9],
          last_login: data[i][10]
        });
      }
      return jsonOut_({ ok: true, users });
    }

    // 5. ADMIN: UPDATE USER ROLE OR STATUS
    if (action === 'admin_update_user') {
      const auth = verifyToken_(body.token);
      if (!auth || !auth.role.includes('admin')) {
        return jsonOut_({ ok: false, error: 'Administrator access required.' });
      }
      const targetEmail = String(body.target_email || '').trim().toLowerCase();
      const found = findUserRow_(usersSheet, targetEmail);
      if (!found) {
        return jsonOut_({ ok: false, error: 'Target user not found.' });
      }
      if (body.role) usersSheet.getRange(found.rowIndex, 4).setValue(String(body.role));
      if (body.status) usersSheet.getRange(found.rowIndex, 9).setValue(String(body.status));
      return jsonOut_({ ok: true, message: 'User updated.' });
    }

    // 6. ADMIN: LIST ACCESS CODES
    if (action === 'admin_list_access_codes') {
      const auth = verifyToken_(body.token);
      if (!auth || !auth.role.includes('admin')) {
        return jsonOut_({ ok: false, error: 'Administrator access required.' });
      }
      const data = codeSheet.getDataRange().getValues();
      const codes = [];
      const nowMs = Date.now();
      for (let i = 1; i < data.length; i++) {
        const expStr = String(data[i][2]);
        const status = String(data[i][3]).toLowerCase();
        const isExpired = isNaN(Date.parse(expStr)) || nowMs > Date.parse(expStr);
        codes.push({
          code: String(data[i][0]),
          label: String(data[i][1]),
          expires_at: expStr,
          status: status,
          expired: isExpired,
          created_at: String(data[i][4] || '')
        });
      }
      return jsonOut_({ ok: true, codes });
    }

    // 7. ADMIN: CREATE OR UPDATE ACCESS CODE WITH CUSTOM EXPIRY
    if (action === 'admin_create_access_code') {
      const auth = verifyToken_(body.token);
      if (!auth || !auth.role.includes('admin')) {
        return jsonOut_({ ok: false, error: 'Administrator access required.' });
      }
      const code = String(body.code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      const label = String(body.label || 'Class Access Code').trim();
      const expiresAt = String(body.expires_at || '').trim();
      if (!code || code.length < 4) {
        return jsonOut_({ ok: false, error: 'Access Code must be at least 4 characters (letters/numbers/-/_).' });
      }
      if (!expiresAt || isNaN(Date.parse(expiresAt))) {
        return jsonOut_({ ok: false, error: 'Please specify a valid expiry date and time.' });
      }
      // Update if code already exists, else append new row
      const data = codeSheet.getDataRange().getValues();
      for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]).trim().toUpperCase() === code) {
          codeSheet.getRange(i + 1, 2).setValue(label);
          codeSheet.getRange(i + 1, 3).setValue(new Date(expiresAt).toISOString());
          codeSheet.getRange(i + 1, 4).setValue('active');
          return jsonOut_({ ok: true, message: `Access Code ${code} updated (expires ${expiresAt}).` });
        }
      }
      codeSheet.appendRow([code, label, new Date(expiresAt).toISOString(), 'active', new Date().toISOString()]);
      return jsonOut_({ ok: true, message: `Access Code ${code} created (expires ${expiresAt}).` });
    }

    // 8. ADMIN: DISABLE / ENABLE ACCESS CODE
    if (action === 'admin_toggle_access_code') {
      const auth = verifyToken_(body.token);
      if (!auth || !auth.role.includes('admin')) {
        return jsonOut_({ ok: false, error: 'Administrator access required.' });
      }
      const targetCode = String(body.code || '').trim().toUpperCase();
      const newStatus = String(body.status || 'disabled').trim().toLowerCase();
      const data = codeSheet.getDataRange().getValues();
      for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]).trim().toUpperCase() === targetCode) {
          codeSheet.getRange(i + 1, 4).setValue(newStatus);
          return jsonOut_({ ok: true, message: `Access Code ${targetCode} set to ${newStatus}.` });
        }
      }
      return jsonOut_({ ok: false, error: 'Access Code not found.' });
    }

    // 9. SELF-SERVICE: REQUEST PASSWORD RESET TAC (EMAIL)
    if (action === 'request_reset_tac') {
      const email = String(body.email || '').trim().toLowerCase();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return jsonOut_({ ok: false, error: 'Please enter a valid registered email address.' });
      }
      const found = findUserRow_(usersSheet, email);
      if (!found) {
        return jsonOut_({ ok: false, error: 'Email not found. Please register first or contact your lecturer.' });
      }
      if (String(found.row[8]).toLowerCase() !== 'active') {
        return jsonOut_({ ok: false, error: 'This account is suspended. Please contact your lecturer.' });
      }

      const tac = String(Math.floor(100000 + Math.random() * 900000));
      const now = new Date();
      const expires = new Date(now.getTime() + TAC_EXPIRY_MINUTES * 60 * 1000);
      tacSheet.appendRow([email, tac, 'reset', expires.toISOString(), 'FALSE', now.toISOString()]);

      const subject = `[${COURSE_TITLE}] Kod TAC Reset Kata Laluan: ${tac}`;
      const plainBody =
        `Assalamualaikum / Salam Sejahtera,\n\n` +
        `Kod TAC 6-digit untuk menetapkan semula kata laluan akaun ${COURSE_TITLE} anda ialah:\n\n` +
        `    ${tac}\n\n` +
        `Kod ini sah selama ${TAC_EXPIRY_MINUTES} minit.\n` +
        `Jika anda tidak meminta reset kata laluan, sila abaikan emel ini.\n\n` +
        `Politeknik Merlimau Melaka • Jabatan Kejuruteraan Mekanikal`;

      MailApp.sendEmail({ to: email, subject: subject, body: plainBody });
      return jsonOut_({
        ok: true,
        message: `A 6-digit Reset TAC has been sent to ${email} (valid ${TAC_EXPIRY_MINUTES} minutes).`
      });
    }

    // 10. SELF-SERVICE: VERIFY RESET TAC & UPDATE PASSWORD
    if (action === 'verify_reset_password') {
      const email = String(body.email || '').trim().toLowerCase();
      const tac = String(body.tac || '').trim();
      const newPassword = String(body.new_password || '');
      if (!email || !tac || !newPassword) {
        return jsonOut_({ ok: false, error: 'Email, 6-digit Reset TAC, and new password are required.' });
      }
      if (newPassword.length < 6) {
        return jsonOut_({ ok: false, error: 'New password must be at least 6 characters.' });
      }
      const found = findUserRow_(usersSheet, email);
      if (!found) {
        return jsonOut_({ ok: false, error: 'Account not found.' });
      }

      const tacData = tacSheet.getDataRange().getValues();
      let matchedRow = -1;
      const nowMs = Date.now();
      for (let i = tacData.length - 1; i >= 1; i--) {
        const rEmail = String(tacData[i][0]).trim().toLowerCase();
        const rTac = String(tacData[i][1]).trim();
        const rPurpose = String(tacData[i][2]).trim().toLowerCase();
        const rExp = Date.parse(tacData[i][3]);
        const rUsed = String(tacData[i][4]).toUpperCase() === 'TRUE';
        if (rEmail === email && rTac === tac && rPurpose === 'reset' && !rUsed) {
          if (nowMs <= rExp) {
            matchedRow = i + 1;
          } else {
            return jsonOut_({ ok: false, error: 'Reset TAC has expired. Please request a new TAC.' });
          }
          break;
        }
      }

      if (matchedRow === -1) {
        return jsonOut_({ ok: false, error: 'Invalid Reset TAC code. Please check your email and try again.' });
      }

      tacSheet.getRange(matchedRow, 5).setValue('TRUE');
      const salt = Utilities.getUuid().slice(0, 12);
      const hash = hashPassword_(newPassword, salt);
      usersSheet.getRange(found.rowIndex, 2).setValue(hash);
      usersSheet.getRange(found.rowIndex, 3).setValue(salt);

      return jsonOut_({ ok: true, message: 'Password has been reset successfully. You may now log in.' });
    }

    // 11. ADMIN: DIRECTLY RESET ANY USER PASSWORD
    if (action === 'admin_reset_password') {
      const auth = verifyToken_(body.token);
      if (!auth || !auth.role.includes('admin')) {
        return jsonOut_({ ok: false, error: 'Administrator access required.' });
      }
      const targetEmail = String(body.target_email || '').trim().toLowerCase();
      const newPassword = String(body.new_password || '');
      const notifyEmail = body.notify_email !== false;

      if (!targetEmail || newPassword.length < 6) {
        return jsonOut_({ ok: false, error: 'Target email and new password (min 6 characters) are required.' });
      }
      const found = findUserRow_(usersSheet, targetEmail);
      if (!found) {
        return jsonOut_({ ok: false, error: 'Target user not found.' });
      }

      const salt = Utilities.getUuid().slice(0, 12);
      const hash = hashPassword_(newPassword, salt);
      usersSheet.getRange(found.rowIndex, 2).setValue(hash);
      usersSheet.getRange(found.rowIndex, 3).setValue(salt);

      if (notifyEmail) {
        try {
          MailApp.sendEmail({
            to: targetEmail,
            subject: `[${COURSE_TITLE}] Kata Laluan Anda Telah Ditetapkan Semula oleh Pentadbir`,
            body:
              `Assalamualaikum / Salam Sejahtera,\n\n` +
              `Kata laluan akaun ${COURSE_TITLE} anda (${targetEmail}) telah ditetapkan semula oleh Pentadbir/Pensyarah.\n\n` +
              `Kata laluan baharu sementara: ${newPassword}\n\n` +
              `Sila log masuk dan anda boleh menukarnya melalui fungsi Reset Password jika perlu.\n\n` +
              `Politeknik Merlimau Melaka • Jabatan Kejuruteraan Mekanikal`
          });
        } catch (mailErr) {}
      }

      return jsonOut_({ ok: true, message: `Password for ${targetEmail} has been reset.` });
    }

    return jsonOut_({ ok: false, error: 'Unknown action.' });
  } catch (err) {
    return jsonOut_({ ok: false, error: 'Server error: ' + err.message });
  }
}
