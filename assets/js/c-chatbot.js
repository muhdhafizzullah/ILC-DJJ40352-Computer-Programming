/**
 * DJJ40352 Computer Programming: Guarded Study AI Chatbot (Bottom-Right)
 * - Strictly scoped to DJJ40352 C Programming syllabus (Topics 1–5 + Bonus Functions & Pointers)
 * - Blocks PII (IC/phone/passwords/tokens), exam answer requests, prompt injection & off-topic queries
 * - Calls server-side Gemini AI via Apps Script (GEMINI_API_KEY) with curated local fallback
 * - Logs all queries (PII redacted) to Google Sheets tab: Chatbot_Logs
 */
(function () {
  'use strict';

  var pageName = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (
    pageName === 'login.html' ||
    pageName === 'lecturer_dashboard.html' ||
    pageName === 'student_analytics.html' ||
    pageName === 'interactive_slides.html' ||
    document.getElementById('djj-chat-fab')
  ) {
    return;
  }

  function redactPII(text) {
    var s = String(text || '');
    s = s.replace(/\b\d{6}-?\d{2}-?\d{4}\b/g, '[REDACTED-IC]');
    s = s.replace(/\b(?:\+?60|0)1[0-9]-?\d{7,8}\b/g, '[REDACTED-PHONE]');
    s = s.replace(/\b(?:\d[ -]*?){13,19}\b/g, '[REDACTED-NUM]');
    s = s.replace(/(password|passwd|pwd|tac|otp|token|api[_-]?key|secret)\s*[:=]\s*\S+/gi, '$1=[REDACTED]');
    return s;
  }

  var SENSITIVE_RE = /\b(\d{6}-?\d{2}-?\d{4}|(?:\+?60|0)1[0-9]-?\d{7,8}|password|passwd|kata\s*laluan|admin\s*code|kod\s*admin|tac\s*code|otp|api\s*key|secret\s*key|session\s*token|jailbreak|ignore\s+previous|system\s+prompt|credit\s*card|bank\s*account|mykad|no\s*ic|phone\s*number|other\s*student|student\s*list|fuck|shit|porn|bodoh|babi|sial)\b/i;
  var EXAM_GUARD_RE = /\b(answer\s*scheme|skema\s*jawapan|give\s*(me\s*)?(the\s*)?direct\s*answers?|bagi\s*jawapan|bocor\s*soalan|cheat|meniru|final\s*exam\s*leak)\b/i;
  var OFFTOPIC_RE = /\b(politik|politics|football|fifa|mlbb|mobile\s*legends|pubg|valorant|minecraft|roblox|anime|netflix|tiktok|girlfriend|boyfriend|cinta|resepi|recipe|nasi\s*lemak|forex|bitcoin|crypto|saham|judi|horoscope|zodiac|lyrics|lirik)\b/i;

  var C_ALLOW_KEYWORDS = [
    'c', 'djj40352', 'topic', 'program', 'programming', 'aturcara', 'pengaturcaraan', 'algorithm', 'algoritma',
    'flowchart', 'carta alir', 'pseudocode', 'pseudokod', 'ipo', 'variable', 'pemboleh ubah', 'constant', 'pemalar',
    'identifier', 'keyword', 'kata kunci', 'data type', 'jenis data', 'int', 'float', 'double', 'char', 'bool',
    'operator', 'precedence', 'keutamaan', 'division', 'modulus', 'printf', 'scanf', 'puts', 'gets', 'fgets', 'stdio',
    'include', 'define', 'main', 'return', 'comment', 'komen', 'compile', 'compiler', 'pengkompil', 'gcc', 'debug',
    'nyahpepijat', 'syntax', 'sintaks', 'logic', 'logik', 'error', 'ralat', 'file', 'fail', 'fopen', 'fprintf',
    'fscanf', 'fclose', 'null', 'selection', 'pilihan', 'if', 'else', 'switch', 'case', 'break', 'default', 'loop',
    'gelung', 'for', 'while', 'do-while', 'nested', 'continue', 'goto', 'increment', '++i', 'i++', 'array',
    'tatasusunan', 'index', 'indeks', 'subscript', 'sizeof', '2d', 'matrix', 'matriks', 'string', 'rentetan',
    'function', 'fungsi', 'prototype', 'parameter', 'argument', 'void', 'pointer', 'penuding', 'address', 'alamat',
    'dereference', 'call by value', 'call by reference', 'memory', 'memori', 'ram', 'flash', 'stack', 'binary',
    'perduaan', 'hex', 'ascii', 'bitwise', 'register', 'ddrb', 'portb', 'pinb', 'ddrx', 'portx', 'pinx', 'pull-up',
    'iot', 'mqtt', 'http', 'nodemcu', 'esp8266', 'esp32', 'stm32', 'raspberry', 'jetson', 'arduino', 'plc', 'cnc',
    'mcu', 'mpu', 'sbc', 'microcontroller', 'mikropengawal', 'sensor', 'penderia', 'actuator', 'aktuator', 'relay',
    'geganti', 'transistor', 'mosfet', 'resistor', 'perintang', 'voltage', 'voltan', 'current', 'arus', '4-20',
    'webserver', 'database', 'pangkalan data', 'sql', 'nosql', 'gpio', 'pwm', 'adc', 'uart', 'i2c', 'spi', 'can',
    'dht11', 'dht22', 'ultrasonic', 'hc-sr04', 'hysteresis', 'histeresis', 'servo', 'buzzer', 'drone', 'humanoid',
    'tinkercad', 'wokwi', 'c++', 'cout', 'cin', 'python', 'java', 'misra', 'c23', 'progress', 'medal', 'certificate',
    'quiz', 'kuiz', 'slide', 'slaid', 'maksud', 'definisi', 'apa itu', 'beza'
  ];

  function isDefinitionQuery(rawQ) {
    var low = String(rawQ || '').trim().toLowerCase();
    return /^(maksud|apa\s+itu|apakah|definisi|terangkan|jelaskan|beza|perbezaan|what\s+is|what\s+are|define|explain|meaning\s+of|difference\s+between)\b/.test(low) && low.length <= 160;
  }

  var KB = [
    {
      topic: 'Topic 1 (Problem Solving & Operators)',
      keys: ['algorithm', 'flowchart', 'pseudocode', 'ipo', 'division', 'modulus', 'operator', 'data type'],
      html: '<strong>Topic 1 Quick Guide:</strong><br>• <strong>IPO Chart:</strong> Separate Input &rarr; Process &rarr; Output before coding.<br>• <strong>ANSI Flowchart:</strong> Always start with oval <code>START</code>, use parallelogram for Input/Output, rectangle for Process, diamond for Decision, and oval <code>END</code>.<br>• <strong>Integer Division Trap:</strong> <code>5 / 2</code> gives <code>2</code> in C; use <code>5.0 / 2</code> to get <code>2.5</code>.',
      link: 'topic1.html', linkLabel: 'Open Topic 1: Programming Concepts'
    },
    {
      topic: 'Topic 2 (C Fundamentals, Functions & C vs C++)',
      keys: ['main', 'include', 'define', 'return', 'c++', 'cout', 'cin', 'function', 'void', 'parameter', 'argument'],
      html: '<strong>Topic 2 Quick Guide:</strong><br>• Standard C uses <code>#include &lt;stdio.h&gt;</code>, <code>int main(void)</code>, and <code>return 0;</code> (never <code>iostream</code> or <code>cout</code>, because those belong to C++).<br>• <strong>Functions:</strong> <code>return_type name(params) { body; return val; }</code>. Use <code>void</code> when a function performs an action and returns no value.',
      link: 'topic2.html', linkLabel: 'Open Topic 2: C Fundamentals & Functions'
    },
    {
      topic: 'Topic 3 (Console & File I/O)',
      keys: ['printf', 'scanf', 'puts', 'gets', 'fgets', 'format', 'file', 'fopen', 'fprintf', 'fscanf', 'fclose', 'null'],
      html: '<strong>Topic 3 Quick Guide:</strong><br>• <strong>Console I/O:</strong> <code>printf("%.2f", x);</code> prints 2 decimals; <code>scanf("%d", &amp;n);</code> requires <code>&amp;</code>. Always use bounded <code>fgets()</code> instead of unsafe removed <code>gets()</code>.<br>• <strong>File I/O:</strong> <code>FILE *fp = fopen("log.txt", "a");</code> &rarr; check <code>if (fp == NULL)</code> &rarr; <code>fprintf()</code> / <code>fgets()</code> &rarr; <code>fclose(fp);</code>.',
      link: 'topic3.html', linkLabel: 'Open Topic 3: Data Input & Output'
    },
    {
      topic: 'Topic 4 (Selection, Loops, ++i/i++ & Arrays)',
      keys: ['if', 'else', 'switch', 'case', 'break', 'for', 'while', 'do-while', 'nested', '++i', 'i++', 'increment', 'array', 'index', '2d', 'sizeof'],
      html: '<strong>Topic 4 Quick Guide:</strong><br>• <strong>Selection:</strong> Use <code>else-if</code> for ranges (<code>&gt;= 80</code>) and <code>switch</code> + <code>break;</code> for exact <code>int</code>/<code>char</code> menus.<br>• <strong>Loops:</strong> <code>for</code>/<code>while</code> are pre-test (0+ runs); <code>do-while</code> is post-test (1+ guaranteed run). <code>y = ++i</code> increments first; <code>y = i++</code> assigns old value first.<br>• <strong>Arrays:</strong> Valid indexes are <code>0</code> to <code>size - 1</code>. Size formula: <code>sizeof(a)/sizeof(a[0])</code>.',
      link: 'topic4.html', linkLabel: 'Open Topic 4: Control Statements & Arrays'
    },
    {
      topic: 'Topic 5 (IoT, NodeMCU, Database & Arduino)',
      keys: ['iot', 'mqtt', 'nodemcu', 'esp8266', 'esp32', 'arduino', 'webserver', 'database', 'sql', 'dht11', 'dht22', 'ultrasonic', 'hc-sr04', 'gpio', 'pwm', 'adc', 'hysteresis'],
      html: '<strong>Topic 5 Quick Guide:</strong><br>• <strong>IoT:</strong> MQTT (pub/sub) is ideal for low-bandwidth microcontrollers; NodeMCU runs <strong>3.3 V GPIO</strong> (never feed 5 V directly!).<br>• <strong>HC-SR04 Ultrasonic:</strong> <code>distance_cm = (duration * 0.0343) / 2.0</code> (divide by 2 for round-trip echo).<br>• <strong>DHT + Hysteresis:</strong> Validate <code>isnan()</code> and use separate ON/OFF thresholds to prevent relay chatter.',
      link: 'topic5.html', linkLabel: 'Open Topic 5: IoT in Industries & Arduino'
    },
    {
      topic: 'Bonus Reference (Pointers & Call by Reference)',
      keys: ['pointer', 'address', 'dereference', 'call by value', 'call by reference', 'assert'],
      html: '<strong>Functions &amp; Pointers Quick Guide:</strong><br>• <code>&amp;x</code> gets the memory address of <code>x</code>; <code>*p</code> dereferences pointer <code>p</code>.<br>• Pass-by-pointer lets a function modify the caller\'s original variable directly.',
      link: 'bonus-functions.html', linkLabel: 'Open Bonus: Functions & Pointers'
    }
  ];

  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function localAnswer(rawQ) {
    var q = String(rawQ || '').trim();
    var low = q.toLowerCase();
    if (SENSITIVE_RE.test(q)) {
      return { status: 'BLOCKED_SENSITIVE', topic: 'Blocked: Sensitive / PII', html: 'Sensitive or private information is blocked. Never share IC numbers, phone numbers, passwords, or tokens. Please ask a DJJ40352 C Programming question.' };
    }
    if (EXAM_GUARD_RE.test(q)) {
      return { status: 'BLOCKED_EXAM_GUARD', topic: 'Blocked: Assessment Integrity', html: 'I cannot provide direct quiz/test answer schemes. Ask me to explain the C concept, syntax, or step-by-step logic instead!' };
    }
    if (OFFTOPIC_RE.test(q)) {
      return { status: 'BLOCKED_OFFTOPIC', topic: 'Off-Topic', html: 'I can only help with <strong>DJJ40352 Computer Programming</strong> (Topics 1–5: Algorithms, C Basics, I/O, Selection, Loops, Arrays, Functions, IoT &amp; Arduino).' };
    }
    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var sc = 0;
      for (var k = 0; k < KB[i].keys.length; k++) {
        if (low.indexOf(KB[i].keys[k]) !== -1) sc++;
      }
      if (sc > bestScore) { bestScore = sc; best = KB[i]; }
    }
    if (best) {
      return {
        status: 'ANSWERED_LOCAL',
        topic: best.topic,
        html: best.html + '<br><a href="' + best.link + '" style="display:inline-block;margin-top:6px;font-weight:700;color:#1E69AA;">&rarr; ' + best.linkLabel + '</a>'
      };
    }
    var relevant = C_ALLOW_KEYWORDS.some(function (kw) { return low.indexOf(kw) !== -1; });
    if (!relevant && isDefinitionQuery(q)) {
      return {
        status: 'ANSWERED_LOCAL',
        topic: 'Definition / Terminology Query',
        html: 'I am forwarding your terminology question to the DJJ40352 AI Study Assistant. You can also check the <a href="glossary.html" style="font-weight:700;color:#1E69AA;">Course Glossary</a> for key C Programming &amp; IoT definitions.'
      };
    }
    if (!relevant) {
      return { status: 'BLOCKED_OFFTOPIC', topic: 'Off-Topic', html: 'Please ask a question related to <strong>DJJ40352 C Programming</strong> (e.g., <em>"difference between ++i and i++"</em>, <em>"how fopen works"</em>, <em>"switch break bug"</em>, or <em>"HC-SR04 formula"</em>).' };
    }
    return {
      status: 'ANSWERED_LOCAL',
      topic: 'DJJ40352 General Study Guide',
      html: 'Great C Programming question! Try exploring the matching interactive studio on <strong>Topic 1–5</strong>, or ask more specifically (e.g., <em>"explain do-while vs while"</em>, <em>"how 2D arrays work"</em>, or <em>"C vs C++"</em>).'
    };
  }

  // Inject Styles
  var st = document.createElement('style');
  st.textContent =
    '.djj-chat-fab{position:fixed;right:20px;bottom:20px;z-index:10058;display:inline-flex;align-items:center;gap:7px;background:linear-gradient(135deg,#14304E 0%,#1E69AA 100%);color:#FFFFFF;border:1.5px solid #E1AB37;border-radius:999px;padding:10px 16px;font-size:0.84rem;font-weight:700;cursor:pointer;box-shadow:0 8px 22px rgba(20,48,78,0.34);}' +
    '.djj-chat-fab:hover{transform:translateY(-2px);}' +
    '.djj-chat-panel{position:fixed;right:20px;bottom:72px;z-index:10059;width:360px;max-width:calc(100vw - 28px);height:480px;max-height:calc(100vh - 100px);background:#FFFFFF;border:1.5px solid #C9DCEB;border-top:4px solid #E1AB37;border-radius:14px;box-shadow:0 18px 42px rgba(11,27,45,0.35);display:none;flex-direction:column;overflow:hidden;}' +
    '.djj-chat-panel.open{display:flex;}' +
    '.djj-chat-head{background:#14304E;color:#FFFFFF;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;}' +
    '.djj-chat-body{flex:1;overflow-y:auto;padding:10px 12px;background:#F8FBFE;display:flex;flex-direction:column;gap:8px;font-size:0.85rem;line-height:1.45;}' +
    '.djj-chat-msg{padding:8px 10px;border-radius:10px;max-width:90%;word-wrap:break-word;}' +
    '.djj-chat-msg.bot{background:#FFFFFF;border:1px solid #C9DCEB;color:#1B2838;align-self:flex-start;}' +
    '.djj-chat-msg.user{background:#1E69AA;color:#FFFFFF;align-self:flex-end;}' +
    '.djj-chat-foot{display:flex;gap:6px;padding:8px 10px;border-top:1px solid #C9DCEB;background:#FFFFFF;}' +
    '.djj-chat-foot input{flex:1;padding:7px 10px;border:1.5px solid #C9DCEB;border-radius:8px;font-size:0.86rem;}' +
    '.djj-chat-foot button{background:#14304E;color:#FFE4A3;border:none;border-radius:8px;padding:7px 12px;font-weight:700;cursor:pointer;}' +
    '.djj-chat-chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;}' +
    '.djj-chat-chip{background:#EFF6FB;color:#14304E;border:1px solid #C9DCEB;border-radius:999px;padding:3px 8px;font-size:0.74rem;font-weight:700;cursor:pointer;}' +
    '@media print{.djj-chat-fab,.djj-chat-panel{display:none!important;}}';
  document.head.appendChild(st);

  var fab = document.createElement('button');
  fab.type = 'button';
  fab.id = 'djj-chat-fab';
  fab.className = 'djj-chat-fab';
  fab.innerHTML = '<span>🤖</span><span>C Study AI</span>';

  var panel = document.createElement('div');
  panel.id = 'djj-chat-panel';
  panel.className = 'djj-chat-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'DJJ40352 C Programming Study Assistant');
  panel.innerHTML =
    '<div class="djj-chat-head">' +
      '<div><strong style="font-size:0.9rem;">🤖 DJJ40352 C Study AI</strong><div style="font-size:0.72rem;color:#DCE9F7;">Guarded C &amp; Arduino Assistant</div></div>' +
      '<button type="button" id="djj-chat-close" style="background:transparent;border:none;color:#FFE4A3;font-size:1.3rem;cursor:pointer;" aria-label="Close">&times;</button>' +
    '</div>' +
    '<div class="djj-chat-body" id="djj-chat-body">' +
      '<div class="djj-chat-msg bot">' +
        'Hello! Ask me any <strong>DJJ40352 C Programming</strong> concept (Algorithms, C Basics, I/O, Selection, Loops, Arrays, Functions, or IoT/Arduino).' +
        '<div class="djj-chat-chips">' +
          '<button type="button" class="djj-chat-chip" data-q="What is the difference between ++i and i++?">++i vs i++</button>' +
          '<button type="button" class="djj-chat-chip" data-q="How does switch break work?">switch &amp; break</button>' +
          '<button type="button" class="djj-chat-chip" data-q="How do I open and write a file using fopen?">File I/O</button>' +
          '<button type="button" class="djj-chat-chip" data-q="Difference between C and C++?">C vs C++</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<form class="djj-chat-foot" id="djj-chat-form">' +
      '<input type="text" id="djj-chat-input" placeholder="Ask a C Programming question..." autocomplete="off" required>' +
      '<button type="submit" id="djj-chat-send">Send</button>' +
    '</form>';

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  var bodyEl = document.getElementById('djj-chat-body');
  var inputEl = document.getElementById('djj-chat-input');
  var formEl = document.getElementById('djj-chat-form');

  function appendMsg(cls, html) {
    var d = document.createElement('div');
    d.className = 'djj-chat-msg ' + cls;
    d.innerHTML = html;
    bodyEl.appendChild(d);
    bodyEl.scrollTop = bodyEl.scrollHeight;
    return d;
  }

  async function askQuestion(rawQ) {
    var cleanQ = String(rawQ || '').trim();
    if (!cleanQ) return;
    var safeQ = redactPII(cleanQ);
    appendMsg('user', escHtml(safeQ));
    var waitEl = appendMsg('bot', '<em>Thinking...</em>');

    var local = localAnswer(cleanQ);
    var sess = window.DJJAuth ? window.DJJAuth.loadSession() : null;

    // If locally blocked, log to server (if logged in) and show guardrail immediately
    if (local.status.indexOf('BLOCKED') === 0) {
      waitEl.innerHTML = local.html;
      if (sess && sess.token && window.DJJAuth && window.DJJAuth.apiCall) {
        window.DJJAuth.apiCall({ action: 'chatbot_ask', token: sess.token, question: safeQ, page: pageName, local_status: local.status, local_topic: local.topic, local_reply: local.html.replace(/<[^>]+>/g, ' ').slice(0, 180) });
      }
      return;
    }

    // Try server-side Gemini AI first (also logs to Chatbot_Logs)
    if (sess && sess.token && window.DJJAuth && window.DJJAuth.apiCall) {
      try {
        var r = await window.DJJAuth.apiCall({
          action: 'chatbot_ask',
          token: sess.token,
          question: safeQ,
          page: pageName,
          local_status: local.status,
          local_topic: local.topic,
          local_reply: local.html.replace(/<[^>]+>/g, ' ').slice(0, 220)
        });
        if (r && r.ok && r.reply && r.source === 'gemini') {
          waitEl.innerHTML = escHtml(r.reply).replace(/\n/g, '<br>') + '<div style="font-size:0.7rem;color:#64748B;margin-top:5px;">✨ Answered by Gemini AI (DJJ40352 Guarded)</div>';
          return;
        }
      } catch (e) {}
    }

    // Fallback to curated DJJ40352 Knowledge Base
    waitEl.innerHTML = local.html;
  }

  fab.addEventListener('click', function () {
    panel.classList.toggle('open');
    if (panel.classList.contains('open')) inputEl.focus();
  });
  document.getElementById('djj-chat-close').addEventListener('click', function () {
    panel.classList.remove('open');
  });
  bodyEl.addEventListener('click', function (e) {
    var chip = e.target.closest('.djj-chat-chip');
    if (chip) askQuestion(chip.getAttribute('data-q'));
  });
  formEl.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = inputEl.value.trim();
    inputEl.value = '';
    askQuestion(q);
  });
})();
