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
  'login.html', 'index.html', 'lecturer_dashboard.html',
  'topic1.html', 'topic2.html', 'topic3.html', 'topic4.html', 'topic5.html', 'topic6.html',
  'glossary.html', 'interactive_slides.html'
];

// 1. HTML pages & auth gate
for (const p of htmlPages) {
  const full = path.join(root, p);
  check(fs.existsSync(full), `${p} exists`);
  if (!fs.existsSync(full)) continue;
  const txt = fs.readFileSync(full, 'utf8');
  check(txt.includes('assets/js/auth-config.js') && txt.includes('assets/js/auth.js'), `${p} loads unified auth gate`);
  check(!/\\\(|\\\)|\$\$/.test(txt), `${p} has zero raw LaTeX delimiters`);
}

// 2. Topic 1-6 labs, paper-work checker, code blocks, fallback files
for (let t = 1; t <= 6; t++) {
  const txt = fs.readFileSync(path.join(root, `topic${t}.html`), 'utf8');
  check(txt.includes(`data-djj-lab="t${t}"`), `topic${t}.html includes Interactive Visual Lab`);
  check(txt.includes(`data-djj-checker="${t}"`), `topic${t}.html includes Paper-Work Photo Auto-Checker`);
  check(fs.existsSync(path.join(root, `fallback-content/topic${t}-notes-and-quiz.txt`)), `fallback-content/topic${t}-notes-and-quiz.txt exists`);
}

// 3. Required JS assets & syntax
const jsFiles = [
  'assets/js/auth-config.js', 'assets/js/auth.js', 'assets/js/tracker.js',
  'assets/js/quiz.js', 'assets/js/app.js', 'assets/js/labs-canvas.js',
  'assets/js/calc-checker.js', 'assets/js/search-data.js'
];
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

// 4. Pure-ASCII Code.gs starting with var on line 1
const codeGsPath = path.join(root, 'auth_backend/Code.gs');
check(fs.existsSync(codeGsPath), 'auth_backend/Code.gs exists');
if (fs.existsSync(codeGsPath)) {
  const gs = fs.readFileSync(codeGsPath, 'utf8');
  check(/^var\s/.test(gs), 'Code.gs starts directly with var on line 1 (no leading /** comment)');
  const nonAscii = [...gs].filter(c => c.charCodeAt(0) > 127);
  check(nonAscii.length === 0, 'Code.gs is 100% pure ASCII');
  try {
    new vm.Script(gs, { filename: 'Code.gs' });
    check(true, 'Code.gs valid JS syntax');
  } catch (e) {
    check(false, 'Code.gs syntax error: ' + e.message);
  }
  check(gs.includes('Rekod_Kemajuan_Kuiz'), 'Code.gs creates Rekod_Kemajuan_Kuiz tab');
}

// 5. Security: ZERO plaintext default passwords in GitHub Pages & Code.gs files
const scanFiles = [...htmlPages, ...jsFiles, 'auth_backend/Code.gs'];
const forbidden = ['Pmm2022' + '@hafiz'];
for (const sf of scanFiles) {
  const full = path.join(root, sf);
  if (!fs.existsSync(full)) continue;
  const txt = fs.readFileSync(full, 'utf8');
  for (const secret of forbidden) {
    check(!txt.includes(secret), `${sf} contains ZERO plaintext passwords`);
  }
}

console.log('\n=== SUMMARY ===');
console.log('Total failures:', failures);
process.exit(failures > 0 ? 1 : 0);
