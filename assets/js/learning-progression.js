/**
 * Developmental Learning Progression, Curated Video Guides & Concept Visual Studios
 * DJJ40352 – Computer Programming ILC (Politeknik Merlimau Melaka)
 * - 100% English student-facing content
 * - Privacy-enhanced click-to-load YouTube nocookie video cards with direct fallback links
 * - 5 interactive SVG & DOM concept visualizers across Topics 1, 2, 3, 5 & Bonus Reference
 */
(function () {
  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // 1. CURATED VIDEO LEARNING CARDS (oEmbed-verified YouTube IDs)
  // =========================================================================
  const VIDEO_CATALOG = {
    't1-intro': {
      kicker: '🎬 Guided Video Lesson • Topic 1.1',
      heading: 'Why C Programming Matters & Writing Your First C Program',
      videos: [
        {
          id: 'rLf3jnHxSmU',
          label: '1. Features & First C Program (Neso Academy)',
          channel: 'Neso Academy',
          focus: [
            'Observe why C is called a portable, structured middle-level systems language.',
            'Follow how human-readable C source code translates into machine instructions.',
            'Connect the video walkthrough to the Language Levels table above.'
          ]
        }
      ]
    },
    't1-flowchart': {
      kicker: '🎬 Guided Video Lesson • Topic 1.2',
      heading: 'Visualizing Algorithms with Flowcharts & Pseudocode Before Coding',
      videos: [
        {
          id: 'JRIWDq_Y5cM',
          label: 'Flowcharts & Pseudocode Step-by-Step',
          channel: 'Programming Foundations',
          focus: [
            'Notice how every flowchart starts and ends with an oval START / END terminator.',
            'Compare parallelogram Input/Output blocks, rectangle Process blocks, and diamond Decisions.',
            'After watching, test yourself immediately in the Topic 1.2 Interactive Studio below!'
          ]
        }
      ]
    },
    't1-variables': {
      kicker: '🎬 Guided Video Lesson • Topic 1.3 – 1.5',
      heading: 'Variables, Basic Data Types & Numeric Ranges in C',
      videos: [
        {
          id: 'zPObUTmiCzk',
          label: 'Variables & Data Types in C (Portfolio Courses)',
          channel: 'Portfolio Courses',
          focus: [
            'See how int, float, double, and char store values in memory.',
            'Pay attention to variable declaration, initialization, and choosing double vs int for division.',
            'Try changing data types in the Interactive RAM & Expression Visualizer right below.'
          ]
        }
      ]
    },
    't2-structure': {
      kicker: '🎬 Guided Video Lesson • Topic 2.1',
      heading: 'C Program Structure, GCC Compilation Pipeline & First Build',
      videos: [
        {
          id: 'dfJdP0qj6Jk',
          label: '1. Structure & 4-Stage Compilation Process',
          channel: 'C Systems Guide',
          focus: [
            'Trace how #include, main(), braces { }, and return 0; fit together.',
            'Watch how .c source passes through Preprocessing, Compilation, Assembly, and Linking.',
            'Identify which build stage catches syntax errors versus linker errors.'
          ]
        },
        {
          id: 'WXY-r9s0_Rg',
          label: '2. Compiling & Running with GCC (Portfolio Courses)',
          channel: 'Portfolio Courses',
          focus: [
            'Watch the exact terminal workflow: gcc demo.c -o demo followed by ./demo.',
            'Notice why forgetting to save before recompiling runs the old executable.'
          ]
        }
      ]
    },
    't3-console-io': {
      kicker: '🎬 Guided Video Lesson • Topic 3.1',
      heading: 'Mastering Console Output (printf) & Safe Formatted Input (scanf)',
      videos: [
        {
          id: 'ycKZKDCMMzM',
          label: '1. printf() Formatting & Precision',
          channel: 'Portfolio Courses',
          focus: [
            'See how width and precision modifiers like %.2f and %8.2f align engineering tables.',
            'Review common escape sequences such as \\n (newline) and \\t (tab).'
          ]
        },
        {
          id: 'jr0hX1iMxrE',
          label: '2. scanf() & Address Operator &',
          channel: 'Portfolio Courses',
          focus: [
            'Understand why scanf() needs the memory address (&variable) to store user input.',
            'Observe what happens in the input buffer when spaces or newlines remain.'
          ]
        },
        {
          id: 'aQ4d391d8Vk',
          label: '3. %f vs %lf in printf() and scanf()',
          channel: 'Portfolio Courses',
          focus: [
            'Crucial exam & lab rule: use %f for float and %lf for double inside scanf()!'
          ]
        }
      ]
    },
    't3-file-io': {
      kicker: '🎬 Guided Video Lesson • Topic 3.2',
      heading: 'Persistent Engineering Data Logging with C File I/O',
      videos: [
        {
          id: 'HQNsriyMhtY',
          label: 'File Access Basics: fopen, fprintf, fgets, fclose (Portfolio Courses)',
          channel: 'Portfolio Courses',
          focus: [
            'Follow the 4-step file lifecycle: FILE *fp = fopen(...) -> NULL check -> fprintf/fgets -> fclose(fp).',
            'Compare write mode ("w" overwrites) against append mode ("a" preserves history) and read mode ("r").'
          ]
        }
      ]
    },
    't4-selection': {
      kicker: '🎬 Guided Video Lesson • Topic 4.1',
      heading: 'Decision Making in C: if / else-if Ladders & switch Menus',
      videos: [
        {
          id: 'Qoq7-GKSEz0',
          label: '1. if / else-if Statements (Portfolio Courses)',
          channel: 'Portfolio Courses',
          focus: [
            'Watch how C evaluates conditions top-to-bottom and stops at the FIRST true branch.',
            'Avoid the classic bug of writing = (assignment) instead of == (equality check).'
          ]
        },
        {
          id: 'NtlSzRWhaOc',
          label: '2. switch Statements & break; (Bro Code)',
          channel: 'Bro Code',
          focus: [
            'See why discrete integer/character menus fit switch-case cleanly.',
            'Observe fall-through behaviour when break; is omitted, then test it in the Selection Studio above!'
          ]
        }
      ]
    },
    't4-loops': {
      kicker: '🎬 Guided Video Lesson • Topic 4.2',
      heading: 'Repetition & Loop Control: for, while, break & continue',
      videos: [
        {
          id: '7SAYJiACIvM',
          label: '1. for Loops, break & continue (Portfolio Courses)',
          channel: 'Portfolio Courses',
          focus: [
            'Trace the 4-part cycle: Initialization -> Condition Test -> Body -> Update.',
            'Notice how continue skips the rest of the current pass but STILL runs the update expression!'
          ]
        },
        {
          id: 'q7vdQJ3Y0CE',
          label: '2. Converting for Loops to while Loops',
          channel: 'Portfolio Courses',
          focus: [
            'See how every for loop maps directly to an entry-controlled while loop structure.'
          ]
        }
      ]
    },
    't4-arrays': {
      kicker: '🎬 Guided Video Lesson • Topic 4.3 & 4.4',
      heading: '1D Sensor Arrays & 2D Matrix Grids with Nested Loops',
      videos: [
        {
          id: 'SqOphaInWOs',
          label: '1. 1D Array Basics & Loop Averaging (Portfolio Courses)',
          channel: 'Portfolio Courses',
          focus: [
            'Verify zero-based indexing (0 to N - 1) and scalable sum/average calculation with a for loop.'
          ]
        },
        {
          id: 'Vh4krbTnTAA',
          label: '2. 2D Multi-Dimensional Arrays (Bro Code)',
          channel: 'Bro Code',
          focus: [
            'Visualize a 2D array as rows and columns traversed by an outer row loop and inner column loop.'
          ]
        }
      ]
    },
    't5-boards': {
      kicker: '🎬 Guided Video Lesson • Topic 5 Orientation',
      heading: 'Common On-Board Controllers: Arduino, ESP32 & Raspberry Pi Explained',
      videos: [
        {
          id: 'LAB8MQM03pI',
          label: '1. What Is Arduino? Beginner Guide (Robotics Back-End)',
          channel: 'Robotics Back-End',
          focus: [
            'Understand what a microcontroller board is and how it differs from a desktop computer.',
            'See how USB programming, GPIO pins, sensors, and actuators work together.'
          ]
        },
        {
          id: 'TyWxge5glDA',
          label: '2. Arduino vs. Raspberry Pi — What Is the Difference? (ZetBit)',
          channel: 'ZetBit',
          focus: [
            'Compare a bare-metal microcontroller (Arduino) against a Linux single-board computer (Raspberry Pi).',
            'Learn when to choose C/C++ real-time control vs. Python Linux computing.'
          ]
        },
        {
          id: 'rOOlDIFmqTg',
          label: '3. ESP32 Complete Beginner Guide 2026 (IoT Journal)',
          channel: 'IoT Journal',
          focus: [
            'Discover why ESP32 (built-in Wi-Fi + Bluetooth + dual-core) is the go-to Industry 4.0 IoT controller.',
            'Note the 3.3 V GPIO logic safety rule and Arduino IDE setup workflow.'
          ]
        }
      ]
    },
    't5-iot-web': {
      kicker: '🎬 Guided Video Lesson • Topic 5.1 & 5.2',
      heading: 'MQTT Publish/Subscribe Architecture & NodeMCU / ESP Web Server',
      videos: [
        {
          id: 'yngcKpzSt6Y',
          label: '1. MQTT Protocol & Broker Explained Simply',
          channel: 'IoT Architecture Guide',
          focus: [
            'Understand how Publishers (sensor nodes), the MQTT Broker, and Subscribers (dashboards) communicate via topics.'
          ]
        },
        {
          id: 'dWM4p_KaTHY',
          label: '2. Build an ESP8266 NodeMCU Web Server (Rui Santos)',
          channel: 'Rui Santos (Random Nerd Tutorials)',
          focus: [
            'Note: Board-specific Arduino C++ API, not ISO C.',
            'See how Wi-Fi connection, local IP address printing, and HTTP GPIO control work on hardware.'
          ]
        }
      ]
    },
    't5-sensors': {
      kicker: '🎬 Guided Video Lesson • Topic 5.4',
      heading: 'Hands-On Sensor Interfacing: DHT Temperature/Humidity & HC-SR04 Ultrasonic',
      videos: [
        {
          id: 'BlRpqBQ1T_k',
          label: '1. Simulate DHT Sensor in Free Wokwi Simulator',
          channel: 'Embedded Wokwi Guide',
          focus: [
            'See how you can wire and run Arduino/ESP32 DHT code online in Wokwi without needing physical hardware at home!',
            'Notice what happens if you forget dht.begin() inside setup().'
          ]
        },
        {
          id: 'Wqkq97HHT70',
          label: '2. HC-SR04 Ultrasonic Distance Sensor & Arduino',
          channel: 'Circuit Magic',
          focus: [
            'Watch the 10-microsecond TRIG pulse, ECHO pulseIn() timing, and the (duration * 0.0343) / 2 distance formula.'
          ]
        }
      ]
    },
    'bonus-pointers': {
      kicker: '🎬 Guided Video Lesson • Bonus Reference',
      heading: 'Pointers & Pass-by-Pointer (Modifying Caller Variables in C)',
      videos: [
        {
          id: 'RecxQUUEOn4',
          label: '1. Pass By Reference / Pointer in C (Portfolio Courses)',
          channel: 'Portfolio Courses',
          focus: [
            'See why swap(x, y) fails with copies, and how swap(&x, &y) succeeds using int *a, int *b.'
          ]
        },
        {
          id: '2GDiXG5RfNE',
          label: '2. Introduction to Pointers (& and *)',
          channel: 'Portfolio Courses',
          focus: [
            'Distinguish clearly between &x (address of x) and *p (value stored at the address inside p).'
          ]
        }
      ]
    }
  };

  function mountVideoCard(el) {
    const key = el.getAttribute('data-djj-video');
    const cfg = VIDEO_CATALOG[key];
    if (!cfg) return;
    let activeIdx = 0;

    function render(autoplay) {
      const v = cfg.videos[activeIdx];
      const ytWatch = `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`;
      const ytEmbed = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0`;
      const thumb = `https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg`;

      const tabsHtml = cfg.videos.length > 1
        ? `<div class="video-tabs" role="tablist" aria-label="Select video tutorial">
            ${cfg.videos.map((item, i) => `
              <button type="button" class="video-tab-btn ${i === activeIdx ? 'active' : ''}" data-vtab="${i}">
                ▶ ${esc(item.label)}
              </button>
            `).join('')}
          </div>`
        : '';

      const stageInner = autoplay
        ? `<iframe src="${ytEmbed}" title="${esc(v.label)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
        : `<button type="button" class="video-poster-btn" data-vplay="1" aria-label="Play video: ${esc(v.label)}">
            <img src="${thumb}" alt="Video thumbnail for ${esc(v.label)}" loading="lazy">
            <div class="video-play-badge">
              <div class="video-play-circle">&#9654;</div>
              <div class="video-play-caption">Click to Play Video Here • ${esc(v.channel)}</div>
            </div>
          </button>`;

      el.innerHTML = `
        <div class="video-learning-card">
          <div class="video-card-header">
            <div>
              <span class="video-card-kicker">${esc(cfg.kicker)}</span>
              <h4 class="video-card-title">${esc(cfg.heading)}</h4>
            </div>
            <a class="video-ext-link" href="${ytWatch}" target="_blank" rel="noopener noreferrer">Open on YouTube &#8599;</a>
          </div>
          ${tabsHtml}
          <div class="video-card-grid">
            <div class="video-stage">${stageInner}</div>
            <div class="video-guide-box">
              <h4>🎯 What to Focus On While Watching</h4>
              <ul>
                ${v.focus.map(pt => `<li>${esc(pt)}</li>`).join('')}
              </ul>
              <div style="font-size:0.79rem;color:#475569;border-top:1px dashed #CBD5E1;padding-top:0.45rem;">
                <strong>Source:</strong> ${esc(v.channel)} (External supplemental tutorial curated for DJJ40352 learning progression).
              </div>
            </div>
          </div>
        </div>
      `;

      el.querySelectorAll('[data-vtab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeIdx = Number(btn.getAttribute('data-vtab')) || 0;
          render(false);
        });
      });

      const playBtn = el.querySelector('[data-vplay]');
      if (playBtn) {
        playBtn.addEventListener('click', () => render(true));
      }
    }

    render(false);
  }

  // =========================================================================
  // 2. TOPIC 1 VISUALIZER: C Data Types RAM Boxes & Expression Evaluator
  // =========================================================================
  function mountT1TypesOps(el) {
    let mode = 'types';
    let dtype = 'int';
    let divMode = 'int';
    let numA = 7, numB = 2, numC = 4;

    const TYPE_INFO = {
      int: {
        bytes: 4, spec: '%d', sample: '25', decl: 'int count = 25;',
        cells: ['00000000', '00000000', '00000000', '00011001'],
        note: 'Stores exact whole numbers (no decimal fraction). Assigning 25.9 to an int truncates it to 25!'
      },
      float: {
        bytes: 4, spec: '%f', sample: '25.5f', decl: 'float temp = 25.5f;',
        cells: ['01000001', '11001100', '00000000', '00000000'],
        note: 'IEEE-754 single-precision (~6–7 significant digits). Good for compact sensor readings; use %f in scanf & printf.'
      },
      double: {
        bytes: 8, spec: '%lf (scanf) / %.2f (printf)', sample: '1250.75', decl: 'double energy = 1250.75;',
        cells: ['01000000', '10010011', '10001011', '00000000', '00000000', '00000000', '00000000', '00000000'],
        note: 'IEEE-754 double-precision (~15–17 digits). Preferred for engineering formulas! Remember: scanf requires %lf.'
      },
      char: {
        bytes: 1, spec: '%c', sample: "'A' (ASCII 65)", decl: "char grade = 'A';",
        cells: ['01000001'],
        note: "Occupies 1 byte storing an integer character code (ASCII 'A' = 65). Use single quotes 'A', never double quotes!"
      }
    };

    function render() {
      const info = TYPE_INFO[dtype];
      const intDiv = Math.trunc(numA / (numB || 1));
      const fltDiv = (numA / (numB || 1)).toFixed(2);
      const noParen = numA + numB * numC;
      const withParen = (numA + numB) * numC;

      el.innerHTML = `
        <div class="visual-studio-card">
          <div class="visual-studio-header">
            <div>
              <strong style="color:#14304E;font-size:1.02rem;">🧠 Interactive Concept Visualizer: RAM Data Types &amp; Expression Tree</strong>
            </div>
            <span class="visual-studio-badge">Topic 1.4 &amp; 1.5 Visual Aid</span>
          </div>
          <div style="background:#EFF6FC;border-left:4px solid #1E69AA;padding:0.55rem 0.75rem;border-radius:4px;font-size:0.84rem;margin-bottom:0.75rem;">
            <strong>🎯 Activity Instructions:</strong> Switch between <strong>1) Data Types in RAM</strong> and <strong>2) Division &amp; Precedence Tree</strong>. Click each data type or adjust <code>A</code>, <code>B</code>, <code>C</code> to see why integer division truncates decimals and how parentheses alter formula results.
          </div>
          <div class="vs-btn-row">
            <button type="button" class="vs-pill-btn ${mode === 'types' ? 'active' : ''}" data-m="types">1️⃣ Data Types in RAM (sizeof)</button>
            <button type="button" class="vs-pill-btn ${mode === 'ops' ? 'active' : ''}" data-m="ops">2️⃣ Integer vs Float Division &amp; Precedence</button>
          </div>
          ${mode === 'types' ? `
            <div class="vs-stage-panel">
              <div class="vs-btn-row">
                ${['int', 'float', 'double', 'char'].map(t => `
                  <button type="button" class="vs-pill-btn ${dtype === t ? 'active' : ''}" data-dt="${t}"><code>${t}</code> (${TYPE_INFO[t].bytes} B)</button>
                `).join('')}
              </div>
              <div style="font-family:Consolas,monospace;background:#18222E;color:#E2E8F0;padding:0.55rem 0.8rem;border-radius:6px;margin-bottom:0.7rem;font-size:0.9rem;">
                ${esc(info.decl)} &nbsp; <span style="color:#7FC49A;">// sizeof(${dtype}) == ${info.bytes} byte(s) | Format: ${esc(info.spec)}</span>
              </div>
              <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.65rem;">
                ${info.cells.map((bits, idx) => `
                  <div style="background:#FFFFFF;border:2px solid #1E69AA;border-radius:6px;padding:0.45rem 0.55rem;min-width:86px;text-align:center;">
                    <div style="font-size:0.72rem;color:#64748B;font-family:Consolas,monospace;">0x100${idx}</div>
                    <div style="font-size:0.8rem;font-weight:700;color:#14304E;font-family:Consolas,monospace;">${bits}</div>
                    <div style="font-size:0.7rem;color:#1E69AA;">Byte ${idx + 1}</div>
                  </div>
                `).join('')}
              </div>
              <p style="margin:0;font-size:0.88rem;color:#1E293B;"><strong>Engineering Takeaway:</strong> ${esc(info.note)}</p>
            </div>
          ` : `
            <div class="vs-stage-panel">
              <div style="display:flex;gap:0.8rem;flex-wrap:wrap;align-items:center;margin-bottom:0.75rem;">
                <label style="font-size:0.85rem;font-weight:700;">A = <input type="number" data-in="a" value="${numA}" min="1" max="99" style="width:60px;padding:3px 6px;"></label>
                <label style="font-size:0.85rem;font-weight:700;">B = <input type="number" data-in="b" value="${numB}" min="1" max="20" style="width:60px;padding:3px 6px;"></label>
                <label style="font-size:0.85rem;font-weight:700;">C = <input type="number" data-in="c" value="${numC}" min="1" max="20" style="width:60px;padding:3px 6px;"></label>
                <button type="button" class="vs-pill-btn ${divMode === 'int' ? 'active' : ''}" data-dm="int">Compare Division</button>
                <button type="button" class="vs-pill-btn ${divMode === 'prec' ? 'active' : ''}" data-dm="prec">Compare Precedence</button>
              </div>
              ${divMode === 'int' ? `
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:0.75rem;">
                  <div style="background:#FEF2F2;border:1.5px solid #FCA5A5;border-radius:7px;padding:0.75rem;">
                    <div style="font-weight:800;color:#991B1B;margin-bottom:0.3rem;">⚠️ Integer Division (int / int)</div>
                    <code style="display:block;margin-bottom:0.35rem;">${numA} / ${numB}  &rarr;  ${intDiv}</code>
                    <div style="font-size:0.83rem;color:#7F1D1D;">Both operands are integers, so C <strong>discards</strong> the decimal remainder! (Classic bug in <code>C * (9 / 5)</code> where <code>9 / 5</code> becomes <code>1</code>!).</div>
                  </div>
                  <div style="background:#F0FDF4;border:1.5px solid #86EFAC;border-radius:7px;padding:0.75rem;">
                    <div style="font-weight:800;color:#14532D;margin-bottom:0.3rem;">✅ Floating-Point Division (double / int)</div>
                    <code style="display:block;margin-bottom:0.35rem;">${numA}.0 / ${numB}  &rarr;  ${fltDiv}</code>
                    <div style="font-size:0.83rem;color:#14532D;">Making at least one operand floating-point (<code>${numA}.0</code> or <code>(double)${numA}</code>) preserves fractional precision!</div>
                  </div>
                </div>
              ` : `
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:0.75rem;">
                  <div style="background:#FFFFFF;border:1.5px solid #93C5FD;border-radius:7px;padding:0.75rem;">
                    <div style="font-weight:800;color:#1E3A8A;margin-bottom:0.3rem;">Without Parentheses (* runs first)</div>
                    <code style="display:block;margin-bottom:0.35rem;">${numA} + ${numB} * ${numC} = ${numA} + ${numB * numC} = ${noParen}</code>
                    <div style="font-size:0.83rem;color:#334155;"><code>*</code> has higher precedence than <code>+</code>, so <code>${numB} * ${numC}</code> is evaluated first.</div>
                  </div>
                  <div style="background:#FFFBEB;border:1.5px solid #FCD34D;border-radius:7px;padding:0.75rem;">
                    <div style="font-weight:800;color:#92400E;margin-bottom:0.3rem;">With Parentheses ( ( ) runs first )</div>
                    <code style="display:block;margin-bottom:0.35rem;">(${numA} + ${numB}) * ${numC} = ${numA + numB} * ${numC} = ${withParen}</code>
                    <div style="font-size:0.83rem;color:#78350F;">Parentheses force addition first — essential when translating formulas like <code>(V2 - V1) / t</code>!</div>
                  </div>
                </div>
              `}
            </div>
          `}
        </div>
      `;

      el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { mode = b.getAttribute('data-m'); render(); }));
      el.querySelectorAll('[data-dt]').forEach(b => b.addEventListener('click', () => { dtype = b.getAttribute('data-dt'); render(); }));
      el.querySelectorAll('[data-dm]').forEach(b => b.addEventListener('click', () => { divMode = b.getAttribute('data-dm'); render(); }));
      el.querySelectorAll('[data-in]').forEach(inp => inp.addEventListener('change', () => {
        const k = inp.getAttribute('data-in');
        const v = Math.max(1, Math.min(99, Number(inp.value) || 1));
        if (k === 'a') numA = v;
        if (k === 'b') numB = v;
        if (k === 'c') numC = v;
        render();
      }));
    }
    render();
  }

  // =========================================================================
  // 3. TOPIC 2 VISUALIZER: 4-Stage GCC Build Pipeline & Error Decoder
  // =========================================================================
  function mountT2Pipeline(el) {
    let tab = 'pipeline';
    let stage = 0;
    let bugIdx = 0;

    const STAGES = [
      {
        name: '0. Source File (main.c)',
        tool: 'Programmer Editor',
        artifact: 'main.c (Human-readable C text)',
        code: '#include <stdio.h>\n#define LIMIT 90\n// Check temperature\nint main(void) {\n    int t = 95;\n    printf("High: %d\\n", t > LIMIT);\n    return 0;\n}',
        explain: 'You write C source code with preprocessor directives (#include, #define), comments, and main(). The CPU cannot execute this text directly yet.'
      },
      {
        name: '1. Preprocessing',
        tool: 'cpp (gcc -E main.c -o main.i)',
        artifact: 'main.i (Expanded C source)',
        code: '/* 800+ lines pasted from <stdio.h> */\nextern int printf(const char *fmt, ...);\n\nint main(void) {\n    int t = 95;\n    printf("High: %d\\n", t > 90);\n    return 0;\n}',
        explain: 'Strips all comments, pastes declarations from <stdio.h>, and replaces every LIMIT macro with 90.'
      },
      {
        name: '2. Compilation',
        tool: 'cc1 (gcc -S main.i -o main.s)',
        artifact: 'main.s (CPU Assembly code)',
        code: 'main:\n    pushq   %rbp\n    movl    $95, -4(%rbp)     # t = 95\n    cmpl    $90, -4(%rbp)     # compare t > 90\n    setg    %al\n    call    printf\n    movl    $0, %eax          # return 0\n    ret',
        explain: 'Checks C syntax & data types! If you missed a semicolon or misspelled a variable, compilation stops right here with line-number diagnostics.'
      },
      {
        name: '3. Assembly',
        tool: 'as (gcc -c main.s -o main.o)',
        artifact: 'main.o (Relocatable machine object)',
        code: '7F 45 4C 46  55 48 89 E5  C7 45 FC 5F 00 00 00\n83 7D FC 5A  0F 9F C0 0F  B6 C0 E8 00 00 00 00 <-- [printf address TBD]\nB8 00 00 00  00 5D C3',
        explain: 'Translates assembly mnemonics into binary machine opcodes, leaving external library calls like printf() marked for the linker.'
      },
      {
        name: '4. Linking & Execution',
        tool: 'ld -> ./main (Runnable Binary)',
        artifact: 'main / main.exe -> Console Output',
        code: '$ gcc -Wall -Wextra main.c -o main\n$ ./main\nHigh: 1\n(Process exited with status code 0)',
        explain: 'Connects main.o with the C standard library (libc) implementation of printf() to produce a runnable executable, then the OS loads it into RAM!'
      }
    ];

    const BUGS = [
      {
        label: 'Missing Semicolon (;)',
        stage: 'Stage 2: Compiler (Syntax Error)',
        msg: "main.c:6:5: error: expected ';' before 'return'",
        fix: 'Look at the line ABOVE line 6 (line 5) and add the missing semicolon at the end of the statement.'
      },
      {
        label: 'Misspelled Variable (totl)',
        stage: 'Stage 2: Compiler (Semantic Error)',
        msg: "main.c:5:20: error: 'totl' undeclared (first use in this function); did you mean 'total'?",
        fix: 'Match exact spelling and uppercase/lowercase letters — C identifiers are strictly case-sensitive.'
      },
      {
        label: 'Type Mismatch in printf (%d vs double)',
        stage: 'Stage 2: Compiler Warning (-Wall)',
        msg: "main.c:5:14: warning: format '%d' expects argument of type 'int', but argument 2 has type 'double'",
        fix: 'Use %.2f (in printf) and %lf (in scanf) for double variables instead of %d.'
      },
      {
        label: 'Undefined Reference to sqrt / Main',
        stage: 'Stage 4: Linker (ld)',
        msg: "/usr/bin/ld: main.o: undefined reference to `sqrt'  (or `WinMain' / `main')",
        fix: 'Your syntax compiled fine, but the Linker could not find the function body! Link the math library with -lm or verify int main(void) spelling.'
      }
    ];

    function render() {
      const st = STAGES[stage];
      const bg = BUGS[bugIdx];
      el.innerHTML = `
        <div class="visual-studio-card">
          <div class="visual-studio-header">
            <strong style="color:#14304E;font-size:1.02rem;">⚙️ Interactive Build Pipeline &amp; GCC Error Decoder</strong>
            <span class="visual-studio-badge">Topic 2.1 &amp; 2.2 Visual Studio</span>
          </div>
          <div style="background:#EFF6FC;border-left:4px solid #1E69AA;padding:0.55rem 0.75rem;border-radius:4px;font-size:0.84rem;margin-bottom:0.75rem;">
            <strong>🎯 Activity Instructions:</strong> Step through each stage from <code>main.c</code> to execution to see what happens inside GCC, then switch to <strong>GCC Error Decoder</strong> to practice reading real compiler diagnostics.
          </div>
          <div class="vs-btn-row">
            <button type="button" class="vs-pill-btn ${tab === 'pipeline' ? 'active' : ''}" data-t2tab="pipeline">🔬 4-Stage GCC Build Pipeline</button>
            <button type="button" class="vs-pill-btn ${tab === 'bugs' ? 'active' : ''}" data-t2tab="bugs">🐞 GCC Compiler Error Decoder</button>
          </div>
          ${tab === 'pipeline' ? `
            <div class="vs-stage-panel">
              <div class="vs-btn-row">
                ${STAGES.map((s, i) => `
                  <button type="button" class="vs-pill-btn ${stage === i ? 'active' : ''}" data-st="${i}">${esc(s.name)}</button>
                `).join('')}
              </div>
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.4rem;font-size:0.83rem;margin-bottom:0.45rem;color:#1E3A8A;">
                <span><strong>Tool:</strong> <code>${esc(st.tool)}</code></span>
                <span><strong>Output Artifact:</strong> <code>${esc(st.artifact)}</code></span>
              </div>
              <pre style="background:#18222E;color:#E2E8F0;padding:0.7rem 0.85rem;border-radius:6px;font-family:Consolas,monospace;font-size:0.84rem;overflow-x:auto;margin:0 0 0.6rem;">${esc(st.code)}</pre>
              <div style="font-size:0.88rem;color:#1E293B;background:#FFFFFF;border:1px solid #CBD5E1;padding:0.55rem 0.75rem;border-radius:6px;">
                <strong>What happens at this step:</strong> ${esc(st.explain)}
              </div>
            </div>
          ` : `
            <div class="vs-stage-panel">
              <div class="vs-btn-row">
                ${BUGS.map((b, i) => `
                  <button type="button" class="vs-pill-btn ${bugIdx === i ? 'active' : ''}" data-bug="${i}">${esc(b.label)}</button>
                `).join('')}
              </div>
              <div style="font-size:0.83rem;font-weight:700;color:#991B1B;margin-bottom:0.35rem;">Caught by: ${esc(bg.stage)}</div>
              <pre style="background:#18222E;color:#FCA5A5;padding:0.65rem 0.8rem;border-radius:6px;font-family:Consolas,monospace;font-size:0.84rem;overflow-x:auto;margin:0 0 0.6rem;">${esc(bg.msg)}</pre>
              <div style="background:#F0FDF4;border:1px solid #86EFAC;color:#14532D;padding:0.6rem 0.75rem;border-radius:6px;font-size:0.87rem;">
                <strong>✅ How to Fix It Systematically:</strong> ${esc(bg.fix)}
              </div>
            </div>
          `}
        </div>
      `;

      el.querySelectorAll('[data-t2tab]').forEach(b => b.addEventListener('click', () => { tab = b.getAttribute('data-t2tab'); render(); }));
      el.querySelectorAll('[data-st]').forEach(b => b.addEventListener('click', () => { stage = Number(b.getAttribute('data-st')); render(); }));
      el.querySelectorAll('[data-bug]').forEach(b => b.addEventListener('click', () => { bugIdx = Number(b.getAttribute('data-bug')); render(); }));
    }
    render();
  }

  // =========================================================================
  // 4. TOPIC 3 VISUALIZER: stdin Buffer & FILE * Disk Stream Simulator
  // =========================================================================
  function mountT3Streams(el) {
    let tab = 'buffer';
    let bufCase = 'bug';
    let diskLines = ['Temp: 31.2 C | Shift 1'];
    let lastFileMsg = 'Disk ready: sensor_log.txt currently holds 1 line.';
    let sampleTemp = 34.8;

    function render() {
      const cells = ['2', '5', '\\n', 'Y', '\\n'];
      el.innerHTML = `
        <div class="visual-studio-card">
          <div class="visual-studio-header">
            <strong style="color:#14304E;font-size:1.02rem;">📥 Interactive Console Buffer &amp; Disk File Stream Visualizer</strong>
            <span class="visual-studio-badge">Topic 3.1 &amp; 3.2 Visual Studio</span>
          </div>
          <div style="background:#EFF6FC;border-left:4px solid #1E69AA;padding:0.55rem 0.75rem;border-radius:4px;font-size:0.84rem;margin-bottom:0.75rem;">
            <strong>🎯 Activity Instructions:</strong> Explore Tab 1 to see why a leftover <code>\\n</code> breaks <code>scanf("%c")</code> and how <code>scanf(" %c")</code> fixes it. Switch to Tab 2 to test <code>fopen()</code> modes <code>"w"</code>, <code>"a"</code>, and <code>"r"</code> on a virtual disk file!
          </div>
          <div class="vs-btn-row">
            <button type="button" class="vs-pill-btn ${tab === 'buffer' ? 'active' : ''}" data-t3t="buffer">⌨️ Tab 1: Keyboard stdin Buffer</button>
            <button type="button" class="vs-pill-btn ${tab === 'file' ? 'active' : ''}" data-t3t="file">💾 Tab 2: FILE * Disk Stream ("w" vs "a" vs "r")</button>
          </div>
          ${tab === 'buffer' ? `
            <div class="vs-stage-panel">
              <p style="font-size:0.85rem;margin-bottom:0.5rem;">Suppose the operator types <code>25</code> + <kbd>Enter</kbd>, then <code>Y</code> + <kbd>Enter</kbd>. Here is what sits in the <code>stdin</code> RAM buffer:</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
                ${cells.map((c, idx) => {
                  let bg = '#FFFFFF', border = '#94A3B8', tag = '';
                  if (idx <= 1) { bg = '#DBEAFE'; border = '#2563EB'; tag = 'scanf("%d")'; }
                  else if (idx === 2) {
                    bg = bufCase === 'bug' ? '#FEE2E2' : '#FEF3C7';
                    border = bufCase === 'bug' ? '#DC2626' : '#D97706';
                    tag = bufCase === 'bug' ? 'BUG: ch=\\n!' : 'Skipped!';
                  } else if (idx === 3 && bufCase === 'fix') {
                    bg = '#DCFCE7'; border = '#16A34A'; tag = "ch='Y' OK!";
                  }
                  return `<div style="background:${bg};border:2px solid ${border};border-radius:6px;padding:0.4rem 0.65rem;text-align:center;min-width:68px;">
                    <div style="font-family:Consolas,monospace;font-weight:800;font-size:0.95rem;color:#0F172A;">'${c}'</div>
                    <div style="font-size:0.7rem;font-weight:700;color:#334155;">${tag || 'waiting'}</div>
                  </div>`;
                }).join('')}
              </div>
              <div class="vs-btn-row">
                <button type="button" class="vs-pill-btn ${bufCase === 'bug' ? 'active' : ''}" data-bc="bug">❌ Buggy: scanf("%c", &amp;ch);</button>
                <button type="button" class="vs-pill-btn ${bufCase === 'fix' ? 'active' : ''}" data-bc="fix">✅ Fixed: scanf(" %c", &amp;ch); (Leading Space)</button>
              </div>
              <div style="font-size:0.86rem;background:#FFFFFF;border:1px solid #CBD5E1;padding:0.6rem 0.75rem;border-radius:6px;">
                ${bufCase === 'bug'
                  ? '<strong>Why it fails:</strong> <code>scanf("%d", &amp;age)</code> reads <code>25</code> and stops right before <code>\'\\n\'</code>. Next, <code>scanf("%c", &amp;ch)</code> immediately consumes that leftover <code>\'\\n\'</code> instead of waiting for <code>\'Y\'</code>!'
                  : '<strong>Why it works:</strong> Adding a single leading space in <code>scanf(" %c", &amp;ch)</code> tells C to skip any leftover whitespace/newlines (<code>\'\\n\'</code>) and read <code>\'Y\'</code> cleanly!'}
              </div>
            </div>
          ` : `
            <div class="vs-stage-panel">
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;margin-bottom:0.7rem;">
                <button type="button" class="vs-pill-btn" data-fop="w">📝 fopen("sensor_log.txt", "w")</button>
                <button type="button" class="vs-pill-btn" data-fop="a">➕ fopen("sensor_log.txt", "a")</button>
                <button type="button" class="vs-pill-btn" data-fop="r">📖 fopen("sensor_log.txt", "r")</button>
                <button type="button" class="vs-pill-btn" data-fop="missing">🚨 fopen("missing.txt", "r")</button>
              </div>
              <div style="background:#0F172A;color:#E2E8F0;border-radius:6px;padding:0.7rem 0.85rem;font-family:Consolas,monospace;font-size:0.84rem;margin-bottom:0.55rem;">
                <div style="color:#93C5FD;font-weight:700;margin-bottom:0.35rem;">🖴 Virtual Disk File: sensor_log.txt (${diskLines.length} line${diskLines.length === 1 ? '' : 's'})</div>
                ${diskLines.length ? diskLines.map((l, i) => `<div>${i + 1}: ${esc(l)}</div>`).join('') : '<div style="color:#94A3B8;">(empty file)</div>'}
              </div>
              <div style="font-size:0.86rem;background:#FFFFFF;border:1px solid #CBD5E1;padding:0.55rem 0.75rem;border-radius:6px;color:#14304E;">
                <strong>Stream Trace:</strong> ${esc(lastFileMsg)}
              </div>
            </div>
          `}
        </div>
      `;

      el.querySelectorAll('[data-t3t]').forEach(b => b.addEventListener('click', () => { tab = b.getAttribute('data-t3t'); render(); }));
      el.querySelectorAll('[data-bc]').forEach(b => b.addEventListener('click', () => { bufCase = b.getAttribute('data-bc'); render(); }));
      el.querySelectorAll('[data-fop]').forEach(b => b.addEventListener('click', () => {
        const op = b.getAttribute('data-fop');
        sampleTemp = Number((sampleTemp + 0.7).toFixed(1));
        if (op === 'w') {
          diskLines = [`Temp: ${sampleTemp.toFixed(1)} C | Overwritten via "w"`];
          lastFileMsg = 'Mode "w" erased all old records in sensor_log.txt, wrote 1 new line, and flushed on fclose(fp).';
        } else if (op === 'a') {
          diskLines.push(`Temp: ${sampleTemp.toFixed(1)} C | Appended via "a"`);
          lastFileMsg = `Mode "a" preserved previous data and appended line #${diskLines.length} safely at the end of sensor_log.txt!`;
        } else if (op === 'r') {
          lastFileMsg = `Mode "r" read line 1 -> "${diskLines[0] || '(EOF)'}" without modifying the file.`;
        } else {
          lastFileMsg = 'Mode "r" on non-existent missing.txt returned fp == NULL! Your if (fp == NULL) guard prevented a crash.';
        }
        render();
      }));
    }
    render();
  }

  // =========================================================================
  // 5. TOPIC 5 VISUALIZER: NodeMCU + DHT11 + HC-SR04 + Web/MQTT/SQL Simulator
  // =========================================================================
  function mountT5IotSim(el) {
    let tempC = 33.5;
    let hum = 68;
    let distCm = 18;
    let fanOn = true;

    function updateHysteresis() {
      if (!fanOn && tempC >= 30.0) fanOn = true;
      else if (fanOn && tempC <= 27.0) fanOn = false;
    }

    function render() {
      updateHysteresis();
      const durationUs = Math.round((distCm * 2.0) / 0.0343);
      const proximityAlert = distCm < 15.0;

      el.innerHTML = `
        <div class="visual-studio-card">
          <div class="visual-studio-header">
            <div>
              <strong style="color:#14304E;font-size:1.02rem;">🔌 Interactive IoT Smart Node Simulator (NodeMCU + DHT11 + HC-SR04 + Web/SQL)</strong>
              <span class="badge-board" style="margin-left:0.4rem;">Board-specific, not ISO C</span>
            </div>
            <a href="https://wokwi.com/projects/new/esp32" target="_blank" rel="noopener noreferrer" class="video-ext-link">Launch Free Wokwi ESP32 Lab &#8599;</a>
          </div>
          <div style="background:#EFF6FC;border-left:4px solid #1E69AA;padding:0.55rem 0.75rem;border-radius:4px;font-size:0.84rem;margin-bottom:0.75rem;">
            <strong>🎯 Activity Instructions:</strong> Drag the <strong>Temperature</strong>, <strong>Humidity</strong>, and <strong>Ultrasonic Obstacle Distance</strong> sliders below. Observe how the C firmware computes echo pulse width (<code>&mu;s</code>), switches the hysteresis cooling relay (ON &ge; 30 &deg;C, OFF &le; 27 &deg;C), serves live HTTP HTML, and logs to SQL!
          </div>

          <div class="vs-stage-panel">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0.75rem;margin-bottom:0.85rem;">
              <label style="background:#FFFFFF;padding:0.55rem 0.7rem;border:1px solid #CBD5E1;border-radius:6px;font-size:0.84rem;">
                <strong>🌡️ DHT11 Temp: ${tempC.toFixed(1)} &deg;C</strong>
                <input type="range" data-iot="t" min="22" max="42" step="0.5" value="${tempC}" style="width:100%;margin-top:0.3rem;">
              </label>
              <label style="background:#FFFFFF;padding:0.55rem 0.7rem;border:1px solid #CBD5E1;border-radius:6px;font-size:0.84rem;">
                <strong>💧 DHT11 Humidity: ${hum}% RH</strong>
                <input type="range" data-iot="h" min="30" max="95" step="1" value="${hum}" style="width:100%;margin-top:0.3rem;">
              </label>
              <label style="background:#FFFFFF;padding:0.55rem 0.7rem;border:1px solid #CBD5E1;border-radius:6px;font-size:0.84rem;">
                <strong>📏 HC-SR04 Distance: ${distCm} cm</strong>
                <input type="range" data-iot="d" min="5" max="200" step="1" value="${distCm}" style="width:100%;margin-top:0.3rem;">
              </label>
            </div>

            <svg viewBox="0 0 680 155" style="width:100%;height:auto;background:#0F172A;border-radius:8px;margin-bottom:0.8rem;" role="img" aria-label="NodeMCU Sensor and Relay Block Diagram">
              <!-- DHT11 -->
              <rect x="16" y="18" width="150" height="52" rx="7" fill="#1E3A8A" stroke="#60A5FA" stroke-width="2"/>
              <text x="91" y="39" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">DHT11 Sensor (3.3V)</text>
              <text x="91" y="57" fill="#BAE6FD" font-size="11" text-anchor="middle">${tempC.toFixed(1)} C | ${hum}% RH</text>
              <line x1="166" y1="44" x2="245" y2="44" stroke="#38BDF8" stroke-width="2.5"/>
              <text x="205" y="38" fill="#7DD3FC" font-size="10" text-anchor="middle">GPIO D4</text>

              <!-- HC-SR04 -->
              <rect x="16" y="86" width="150" height="54" rx="7" fill="#064E3B" stroke="#34D399" stroke-width="2"/>
              <text x="91" y="106" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">HC-SR04 Ultrasonic</text>
              <text x="91" y="124" fill="#A7F3D0" font-size="11" text-anchor="middle">Echo: ${durationUs} us (${distCm} cm)</text>
              <line x1="166" y1="112" x2="245" y2="112" stroke="#34D399" stroke-width="2.5"/>
              <text x="205" y="106" fill="#6EE7B7" font-size="10" text-anchor="middle">TRIG/ECHO</text>

              <!-- NodeMCU -->
              <rect x="245" y="22" width="190" height="114" rx="9" fill="#1E293B" stroke="#FBBF24" stroke-width="2.5"/>
              <text x="340" y="47" fill="#FDE68A" font-size="13" font-weight="bold" text-anchor="middle">NodeMCU / ESP32</text>
              <text x="340" y="67" fill="#E2E8F0" font-size="11" text-anchor="middle">3.3V Logic • Wi-Fi Connected</text>
              <text x="340" y="87" fill="#93C5FD" font-size="11" text-anchor="middle">HTTP Web Server :80</text>
              <text x="340" y="106" fill="#C4B5FD" font-size="10" text-anchor="middle">Hysteresis: 27..30 C</text>
              <text x="340" y="124" fill="${proximityAlert ? '#FCA5A5' : '#86EFAC'}" font-size="10" font-weight="bold" text-anchor="middle">${proximityAlert ? 'PROXIMITY < 15cm ALERT!' : 'Clearance Safe'}</text>

              <!-- Relay + Fan -->
              <line x1="435" y1="54" x2="510" y2="54" stroke="${fanOn ? '#22C55E' : '#64748B'}" stroke-width="3"/>
              <text x="472" y="46" fill="#CBD5E1" font-size="10" text-anchor="middle">D1 (${fanOn ? 'HIGH' : 'LOW'})</text>
              <rect x="510" y="20" width="154" height="56" rx="7" fill="${fanOn ? '#14532D' : '#334155'}" stroke="${fanOn ? '#4ADE80' : '#94A3B8'}" stroke-width="2"/>
              <text x="587" y="43" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">Opto-Relay + Fan</text>
              <text x="587" y="62" fill="${fanOn ? '#BBF7D0' : '#CBD5E1'}" font-size="11" font-weight="bold" text-anchor="middle">FAN: ${fanOn ? 'ON (COOLING)' : 'OFF (IDLE)'}</text>

              <!-- Cloud / DB -->
              <line x1="435" y1="110" x2="510" y2="110" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="5,3"/>
              <text x="472" y="103" fill="#FDE68A" font-size="10" text-anchor="middle">Wi-Fi</text>
              <rect x="510" y="86" width="154" height="54" rx="7" fill="#312E81" stroke="#A78BFA" stroke-width="2"/>
              <text x="587" y="107" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">MQTT &amp; SQL DB</text>
              <text x="587" y="125" fill="#DDD6FE" font-size="10" text-anchor="middle">192.168.1.45 / Port 80</text>
            </svg>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.75rem;">
              <div style="background:#FFFFFF;border:1.5px solid #93C5FD;border-radius:7px;padding:0.7rem;">
                <div style="font-size:0.78rem;font-weight:800;color:#1E40AF;margin-bottom:0.35rem;">🌐 Simulated Browser View: http://192.168.1.45/</div>
                <div style="font-size:0.86rem;color:#0F172A;">
                  <strong>DJJ40352 NodeMCU Monitor</strong><br>
                  Temp: <code>${tempC.toFixed(1)} &deg;C</code> | Humidity: <code>${hum}%</code><br>
                  Distance: <code>${distCm}.0 cm</code> (${proximityAlert ? '<span style="color:#DC2626;font-weight:700;">STOP GUARD!</span>' : '<span style="color:#16A34A;font-weight:700;">OK</span>'})<br>
                  Cooling Fan Relay: <strong>${fanOn ? '🟢 ON' : '⚪ OFF'}</strong>
                </div>
              </div>
              <div style="background:#18222E;color:#E2E8F0;border-radius:7px;padding:0.7rem;font-family:Consolas,monospace;font-size:0.79rem;">
                <div style="color:#FDE68A;font-weight:700;margin-bottom:0.25rem;">📡 Live MQTT &amp; SQL Telemetry</div>
                <div>MQTT pmm/lab/node1: {"t":${tempC.toFixed(1)},"h":${hum},"d":${distCm},"fan":${fanOn ? 1 : 0}}</div>
                <div style="color:#7FC49A;margin-top:0.3rem;">INSERT INTO sensor_readings (device_id, temp_c, humidity, distance_cm) VALUES ('NODE_01', ${tempC.toFixed(1)}, ${hum}.0, ${distCm}.0);</div>
              </div>
            </div>
          </div>
        </div>
      `;

      el.querySelectorAll('[data-iot]').forEach(inp => inp.addEventListener('input', () => {
        const k = inp.getAttribute('data-iot');
        if (k === 't') tempC = Number(inp.value);
        if (k === 'h') hum = Number(inp.value);
        if (k === 'd') distCm = Number(inp.value);
        render();
      }));
    }
    render();
  }

  // =========================================================================
  // 6. BONUS VISUALIZER: Stack Memory Call by Value vs Pass by Pointer
  // =========================================================================
  function mountBonusPointers(el) {
    let mode = 'value';
    let step = 0;

    function render() {
      const isPtr = mode === 'pointer';
      const mainX = (isPtr && step >= 2) ? 99 : 10;
      const paramLabel = isPtr ? 'int *p (0x7FFC00)' : 'int value (0x7FFC00)';
      const paramVal = step === 0
        ? '(not created yet)'
        : isPtr
          ? '0x7FFC10 (points to x)'
          : (step === 1 ? '10 (copied)' : '99 (local copy)');

      const captions = isPtr
        ? [
            'Step 1 (Before Call): main() owns int x = 10 at RAM address 0x7FFC10.',
            'Step 2 (Call setValue(&x)): &x passes address 0x7FFC10 into pointer parameter int *p.',
            'Step 3 (*p = 99 & Return): Dereferencing *p follows arrow to 0x7FFC10 and updates main() x to 99!'
          ]
        : [
            'Step 1 (Before Call): main() owns int x = 10 at RAM address 0x7FFC10.',
            'Step 2 (Call changeValue(x)): C copies value 10 into a separate local variable at 0x7FFC00.',
            'Step 3 (value = 99 & Return): Only local copy 0x7FFC00 became 99 and is destroyed on return — main() x stays 10!'
          ];

      el.innerHTML = `
        <div class="visual-studio-card">
          <div class="visual-studio-header">
            <strong style="color:#14304E;font-size:1.02rem;">🧭 Interactive Stack Memory Studio: Call by Value vs. Pass by Pointer</strong>
            <span class="visual-studio-badge">Bonus B.3 Visual Aid</span>
          </div>
          <div style="background:#EFF6FC;border-left:4px solid #1E69AA;padding:0.55rem 0.75rem;border-radius:4px;font-size:0.84rem;margin-bottom:0.75rem;">
            <strong>🎯 Activity Instructions:</strong> Compare <strong>Call by Value</strong> against <strong>Pass by Pointer (<code>&amp;x</code> &amp; <code>*p</code>)</strong> across Steps 1–3 to see what actually changes inside stack RAM addresses!
          </div>
          <div class="vs-btn-row">
            <button type="button" class="vs-pill-btn ${!isPtr ? 'active' : ''}" data-pm="value">📄 Call by Value: changeValue(x)</button>
            <button type="button" class="vs-pill-btn ${isPtr ? 'active' : ''}" data-pm="pointer">🎯 Pass by Pointer: setValue(&amp;x)</button>
          </div>
          <div class="vs-stage-panel">
            <div class="vs-btn-row">
              <button type="button" class="vs-pill-btn ${step === 0 ? 'active' : ''}" data-ps="0">Step 1: Before Call</button>
              <button type="button" class="vs-pill-btn ${step === 1 ? 'active' : ''}" data-ps="1">Step 2: Enter Function</button>
              <button type="button" class="vs-pill-btn ${step === 2 ? 'active' : ''}" data-ps="2">Step 3: Execute &amp; Return</button>
            </div>
            <svg viewBox="0 0 640 135" style="width:100%;height:auto;background:#0F172A;border-radius:8px;margin-bottom:0.65rem;" role="img" aria-label="Stack Frame RAM Comparison">
              <!-- main() frame -->
              <rect x="24" y="20" width="240" height="95" rx="8" fill="#1E3A8A" stroke="${mainX === 99 ? '#4ADE80' : '#60A5FA'}" stroke-width="2.5"/>
              <text x="144" y="43" fill="#BAE6FD" font-size="12" font-weight="bold" text-anchor="middle">main() Stack Frame</text>
              <text x="144" y="63" fill="#E2E8F0" font-size="11" font-family="Consolas,monospace" text-anchor="middle">int x @ 0x7FFC10</text>
              <text x="144" y="94" fill="${mainX === 99 ? '#4ADE80' : '#FFFFFF'}" font-size="22" font-weight="bold" font-family="Consolas,monospace" text-anchor="middle">x = ${mainX}</text>

              <!-- callee frame -->
              <rect x="370" y="20" width="246" height="95" rx="8" fill="${step === 0 ? '#1E293B' : '#312E81'}" stroke="${step === 0 ? '#475569' : '#A78BFA'}" stroke-width="2.5"/>
              <text x="493" y="43" fill="#DDD6FE" font-size="12" font-weight="bold" text-anchor="middle">${isPtr ? 'setValue(int *p)' : 'changeValue(int value)'}</text>
              <text x="493" y="63" fill="#CBD5E1" font-size="11" font-family="Consolas,monospace" text-anchor="middle">${paramLabel}</text>
              <text x="493" y="91" fill="#FDE68A" font-size="13" font-weight="bold" font-family="Consolas,monospace" text-anchor="middle">${paramVal}</text>

              ${step >= 1 ? (isPtr
                ? `<line x1="370" y1="68" x2="268" y2="68" stroke="#4ADE80" stroke-width="3"/>
                   <polygon points="268,68 278,62 278,74" fill="#4ADE80"/>
                   <text x="318" y="58" fill="#86EFAC" font-size="11" font-weight="bold" text-anchor="middle">*p dereferences</text>`
                : `<line x1="264" y1="68" x2="366" y2="68" stroke="#FBBF24" stroke-width="2.5" stroke-dasharray="5,4"/>
                   <text x="317" y="58" fill="#FDE68A" font-size="11" text-anchor="middle">copy only</text>`
              ) : ''}
            </svg>
            <div style="font-size:0.87rem;background:#FFFFFF;border:1px solid #CBD5E1;padding:0.55rem 0.75rem;border-radius:6px;color:#14304E;">
              <strong>Memory Trace:</strong> ${esc(captions[step])}
            </div>
          </div>
        </div>
      `;

      el.querySelectorAll('[data-pm]').forEach(b => b.addEventListener('click', () => { mode = b.getAttribute('data-pm'); render(); }));
      el.querySelectorAll('[data-ps]').forEach(b => b.addEventListener('click', () => { step = Number(b.getAttribute('data-ps')); render(); }));
    }
    render();
  }

  function initAll() {
    document.querySelectorAll('[data-djj-video]').forEach(mountVideoCard);
    document.querySelectorAll('[data-djj-visual]').forEach((el) => {
      const kind = el.getAttribute('data-djj-visual');
      if (kind === 't1-types-ops') mountT1TypesOps(el);
      else if (kind === 't2-pipeline') mountT2Pipeline(el);
      else if (kind === 't3-streams') mountT3Streams(el);
      else if (kind === 't5-iot-sim') mountT5IotSim(el);
      else if (kind === 'bonus-pointers') mountBonusPointers(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
