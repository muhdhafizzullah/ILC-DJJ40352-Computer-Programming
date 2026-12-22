const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = __dirname;
let failures = 0;

function check(cond, msg) {
  if (cond) console.log('PASS:', msg);
  else { console.error('FAIL:', msg); failures++; }
}

console.log('=== DJJ40352 ILC AUTOMATED QUALITY CHECK ===');

const htmlPages = [
  'login.html', 'index.html', 'lecturer_dashboard.html', 'student_analytics.html', 'my_achievements.html',
  'topic1.html', 'topic2.html', 'topic3.html', 'topic4.html', 'topic5.html', 'bonus-functions.html',
  'glossary.html', 'interactive_slides.html'
];

// 1. HTML pages, auth gate, PMM branding & zero raw LaTeX
check(fs.existsSync(path.join(root, 'assets/img/pmm-logo.png')) || fs.existsSync(path.join(root, 'pmm-logo.png')), 'pmm-logo.png asset exists');

for (const p of htmlPages) {
  const full = path.join(root, p);
  check(fs.existsSync(full), `${p} exists`);
  if (!fs.existsSync(full)) continue;
  const txt = fs.readFileSync(full, 'utf8');
  check(txt.includes('assets/js/auth-config.js') && txt.includes('assets/js/auth.js'), `${p} loads unified auth gate`);
  check(!/\\\(|\\\)|\$\$/.test(txt), `${p} has zero raw LaTeX delimiters`);
  if (p !== 'interactive_slides.html') {
    check(txt.includes('pmm-logo.png'), `${p} includes PMM logo`);
  }
}

// 2. Official 5-Topic + Bonus Functions structure, labs, paper-work checker, source citations, fallback files
for (const citedPage of ['index.html', 'glossary.html', 'topic1.html', 'topic2.html', 'topic3.html', 'topic4.html', 'topic5.html', 'bonus-functions.html']) {
  const txt = fs.readFileSync(path.join(root, citedPage), 'utf8');
  check(txt.includes('card-sources'), `${citedPage} includes Sources & Citations card`);
}
const homeTxt = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
check(homeTxt.includes('Continuous Assessment (CA): 100%') && homeTxt.includes('80.0 Hours'), 'index.html includes official ETAC CA (100%) and SLT (80.0h) metadata');
check(fs.readFileSync(path.join(root, 'topic3.html'), 'utf8').includes('fopen('), 'topic3.html includes official Syllabus 3.2 File I/O');
check(fs.readFileSync(path.join(root, 'topic4.html'), 'utf8').includes('id="t4-4"'), 'topic4.html includes official Syllabus 4.4 Multi-Dimensional 2D Arrays');
const t5Txt = fs.readFileSync(path.join(root, 'topic5.html'), 'utf8');
check(t5Txt.includes('ESP8266WebServer') && t5Txt.includes('DHT11') && t5Txt.includes('HC-SR04'), 'topic5.html includes official Syllabus 5.1-5.5 IoT, NodeMCU, DHT & Ultrasonic');
check(t5Txt.includes('t5-edu-vs-ind') && t5Txt.includes('t5-plc-vs-mcu') && t5Txt.includes('t5-industrial-420ma'), 'topic5.html includes Lab vs. Industrial Controllers & Components comparator, video, and 4-20 mA task');
for (const page of ['topic1.html', 'topic2.html', 'topic3.html', 'topic4.html', 'topic5.html', 'bonus-functions.html']) {
  const txt = fs.readFileSync(path.join(root, page), 'utf8');
  check(txt.includes('data-djj-lab='), `${page} includes Interactive Visual Lab`);
  check(txt.includes('data-djj-checker='), `${page} includes Paper-Work Photo Auto-Checker`);
  check(txt.includes('learning-roadmap-bar') && txt.includes('data-djj-video=') && txt.includes('data-task-id='), `${page} includes 4-Stage Learning Progression, Guided Video, and Hands-On Task Workbench`);
}
for (const p of htmlPages) {
  const txt = fs.readFileSync(path.join(root, p), 'utf8');
  let inlineIdx = 0;
  for (const m of txt.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
    inlineIdx++;
    try {
      new vm.Script(m[1], { filename: `${p}#inline${inlineIdx}` });
      check(true, `${p} inline script #${inlineIdx} valid JS syntax`);
    } catch (e) {
      check(false, `${p} inline script #${inlineIdx} syntax error: ${e.message}`);
    }
  }
}
for (let t = 1; t <= 6; t++) {
  check(fs.existsSync(path.join(root, `fallback-content/topic${t}-notes-and-quiz.txt`)), `fallback-content/topic${t}-notes-and-quiz.txt exists`);
}

// 3. Required JS assets & syntax
const jsFiles = [
  'assets/js/auth-config.js', 'assets/js/auth.js', 'assets/js/tracker.js',
  'assets/js/quiz.js', 'assets/js/app.js', 'assets/js/labs-canvas.js', 'assets/js/boards-pinout.js', 'assets/js/c-chatbot.js',
  'assets/js/topic1-builders.js', 'assets/js/functions-lab.js', 'assets/js/selection-lab.js', 'assets/js/loops-lab.js', 'assets/js/arrays-lab.js', 'assets/js/learning-progression.js', 'assets/js/calc-checker.js', 'assets/js/search-data.js',
  'assets/js/task-telemetry.js'
];
check(fs.readFileSync(path.join(root, 'topic1.html'), 'utf8').includes('data-djj-t12-builders'), 'topic1.html includes Topic 1.2 Interactive Builders (IPO, Flowchart, Pseudocode)');
for (const jf of jsFiles) {
  const full = path.join(root, jf);
  check(fs.existsSync(full), `${jf} exists`);
  if (fs.existsSync(full)) {
    try {
      new vm.Script(fs.readFileSync(full, 'utf8'), { filename: jf });
      check(true, `${jf} valid JS syntax`);
    } catch (e) {
      check(false, `${jf} syntax error: ${e.message}`);
    }
  }
}

// 4. Pure-ASCII Code.gs (google-sheets/Code.gs)
for (const gsRel of ['google-sheets/Code.gs']) {
  const codeGsPath = path.join(root, gsRel);
  check(fs.existsSync(codeGsPath), `${gsRel} exists`);
  if (!fs.existsSync(codeGsPath)) continue;
  const gs = fs.readFileSync(codeGsPath, 'utf8');
  check(/^var\s/.test(gs), `${gsRel} starts directly with var on line 1 (no leading /** comment)`);
  const nonAscii = [...gs].filter(c => c.charCodeAt(0) > 127);
  check(nonAscii.length === 0, `${gsRel} is 100% pure ASCII`);
  try {
    new vm.Script(gs, { filename: gsRel });
    check(true, `${gsRel} valid JS syntax`);
  } catch (e) {
    check(false, `${gsRel} syntax error: ` + e.message);
  }
  for (const tab of ['Users', 'TAC_Codes', 'Access_Codes', 'Rekod_Kemajuan_Kuiz', 'Academic_Sessions', 'Chatbot_Logs']) {
    check(gs.includes(`'${tab}'`), `${gsRel} auto-creates ${tab} tab`);
  }
  check(gs.includes("act === 'verify_code'") && gs.includes("act === 'list'"), `${gsRel} supports GET verify_code and list`);
  check(gs.includes("act === 'get_settings'") && gs.includes("act === 'admin_set_idle_timeout'") && gs.includes('IDLE_LOGOUT_PROP'), `${gsRel} supports idle auto-logout settings (get_settings, admin_set_idle_timeout)`);
  check(gs.includes("act === 'request_tac'") && gs.includes("act === 'verify_register'") && gs.includes('checkTac_('), `${gsRel} supports 6-digit email TAC registration`);
  check(gs.includes("act === 'admin_add_user'") && gs.includes("act === 'admin_edit_user'") && gs.includes("act === 'admin_remove_user'"), `${gsRel} supports Admin user CRUD (add, edit/role, remove)`);
  check(gs.includes("act === 'admin_create_session'") && gs.includes("act === 'admin_edit_session'") && gs.includes("act === 'admin_remove_session'") && gs.includes('normalizeTargetClasses_'), `${gsRel} supports Admin session CRUD + target_classes`);
  check(gs.includes("act === 'admin_create_access_code'") && gs.includes("act === 'admin_edit_access_code'") && gs.includes("act === 'admin_remove_access_code'"), `${gsRel} supports Access Code CRUD (add, edit, remove)`);
}

// 4B. Idle auto-logout client gate, login notice & admin card
const authTxt = fs.readFileSync(path.join(root, 'assets/js/auth.js'), 'utf8');
check(authTxt.includes('djj40352_last_active') && authTxt.includes('djj40352_idle_logout_min') && authTxt.includes('timeout=1'), 'auth.js enforces idle auto-logout (last_active + idle period + timeout redirect)');
const loginTxt = fs.readFileSync(path.join(root, 'login.html'), 'utf8');
check(loginTxt.includes("params.get('timeout')") && loginTxt.includes('minutes of inactivity'), 'login.html shows idle auto-logout notice');
check(loginTxt.includes("action: 'request_tac'") && loginTxt.includes("action: 'verify_register'"), 'login.html registers students with 6-digit email TAC');

// 5. Lecturer Dashboard strict separation: Students table vs Admin/Staff table + 4 KPI cards
const dashTxt = fs.readFileSync(path.join(root, 'lecturer_dashboard.html'), 'utf8');
check(dashTxt.includes('id="studentsTbody"') && dashTxt.includes('id="staffTbody"'), 'lecturer_dashboard.html separates Student table and Admin/Staff table');
check(dashTxt.includes('isStudentRole') && dashTxt.includes('isStaffOrAdminRole'), 'lecturer_dashboard.html strictly filters student vs admin/staff roles');
check(dashTxt.includes('id="kpiStudents"') && dashTxt.includes('id="kpiRecords"') && dashTxt.includes('id="kpiClasses"') && dashTxt.includes('id="kpiCodes"'), 'lecturer_dashboard.html includes all 4 KPI cards');
check(dashTxt.includes('btnCopyInvite') && dashTxt.includes('codeGsPre'), 'lecturer_dashboard.html includes Invite Link and Code.gs copy panel');
check(dashTxt.includes('id="sec-idle-logout"') && dashTxt.includes('admin_set_idle_timeout'), 'lecturer_dashboard.html includes admin-only Auto-Logout After Inactivity card');
check(dashTxt.includes('id="userModal"') && dashTxt.includes('admin_add_user') && dashTxt.includes('admin_edit_user') && dashTxt.includes('admin_remove_user'), 'lecturer_dashboard.html includes Admin User CRUD modal');
check(dashTxt.includes('id="sec-sessions"') && dashTxt.includes('admin_create_session') && dashTxt.includes('admin_edit_session') && dashTxt.includes('admin_remove_session') && dashTxt.includes('data-sess-edit') && dashTxt.includes('data-sess-remove') && dashTxt.includes('sessClassCheckboxes') && dashTxt.includes('btnQuickAssignClass'), 'lecturer_dashboard.html includes Academic Session Add/Edit/Remove + Class Selector');
check(dashTxt.includes('id="sec-codes"') && dashTxt.includes('admin_edit_access_code') && dashTxt.includes('admin_remove_access_code') && dashTxt.includes('data-code-edit') && dashTxt.includes('data-code-remove'), 'lecturer_dashboard.html includes Access Code Add/Edit/Remove Manager');
check(dashTxt.includes('id="sec-chatbot-logs"') && dashTxt.includes('admin_list_chatbot_logs'), 'lecturer_dashboard.html includes AI Chatbot Logs table');

// 6. Live Slides MQTT course isolation, zero-blur at 100%, PDF paths & .gitignore protection
const slidesTxt = fs.readFileSync(path.join(root, 'interactive_slides.html'), 'utf8');
check(slidesTxt.includes('pmm/djj40352/'), 'interactive_slides.html uses isolated pmm/djj40352/ MQTT topic');
check(slidesTxt.includes("transform = 'none'"), 'interactive_slides.html enforces zero-blur transform: none at 100%');
const slidePdfs = [1, 2, 3, 4, 5].map(t => `Materials/01-slide/DJJ40352_Topic${t}_UPDATED_V2027-E2.pdf`)
  .concat(['Materials/01-slide/DJJ40352_Bonus_Functions_V2027-E2.pdf', 'Materials/01-slide/DJJ40352_Topic6_UPDATED_V2027-E1.pdf']);
for (const pdfRel of slidePdfs) {
  check(slidesTxt.includes(pdfRel) && fs.existsSync(path.join(root, pdfRel)), `Live Slides PDF exists & linked: ${pdfRel}`);
}
const giPath = path.join(root, '.gitignore');
check(fs.existsSync(giPath) && fs.readFileSync(giPath, 'utf8').includes('Materials/02-ebook/'), '.gitignore excludes Materials/02-ebook/ from GitHub');

// 7. Security: ZERO plaintext default passwords & ZERO dummy data
const scanFiles = [...htmlPages, ...jsFiles, 'google-sheets/Code.gs'];
const forbidden = ['Pmm2022' + '@hafiz', 'dummy@student', 'test_student@',
  // Privacy: never expose real user IDs/emails in public pages, scripts or Code.gs
  'muhdhafizzullah' + '@pmm', 'Code (' + 'JMHZ)', 'Staff (' + 'JMHZ)', 'Console • ' + 'JMHZ', '14DKM24' + 'F1001'];
for (const sf of scanFiles) {
  const full = path.join(root, sf);
  if (!fs.existsSync(full)) continue;
  const txt = fs.readFileSync(full, 'utf8');
  for (const secret of forbidden) {
    check(!txt.includes(secret), `${sf} clean of forbidden secret/dummy token`);
  }
}

// 8. Zero em-dash guardrail across all ILC HTML, JS & fallback notes
const emDashFiles = [...htmlPages, ...jsFiles, ...[1, 2, 3, 4, 5, 6].map(t => `fallback-content/topic${t}-notes-and-quiz.txt`)];
for (const ef of emDashFiles) {
  const full = path.join(root, ef);
  if (!fs.existsSync(full)) continue;
  const txt = fs.readFileSync(full, 'utf8');
  check(!/\u2014|&mdash;/i.test(txt), `${ef} has zero em-dash characters`);
}

console.log('\n=== SUMMARY ===');
console.log('Total failures:', failures);
process.exit(failures > 0 ? 1 : 0);
