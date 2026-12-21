/**
 * Topic 1.2 Interactive Problem-Solving Builders for DJJ40352 - Computer Programming
 * 1) IPO Chart Builder (Drag-and-Drop + Tap-to-Assign)
 * 2) Flowchart Builder (ANSI Shapes + Flowline Arrows + Parameter Builder + Live SVG Diagram)
 * 3) Pseudocode Builder (Step Ordering + Parameter Completion + Auto-Indentation)
 *
 * 100% Static Vanilla JS, Mobile & Desktop Friendly, Random Engineering Problem Bank,
 * Instant Diagnostic Feedback, and DJMTracker Cloud Progress Logging.
 */
(function () {
  'use strict';

  /* =========================================================================
     ENGINEERING PROBLEM BANK (6 Authentic Mechanical & Electrical Scenarios)
     ========================================================================= */
  const PROBLEMS = [
    {
      id: 'temp_conv',
      title: 'Laboratory Temperature Sensor (Celsius to Fahrenheit)',
      category: 'Thermal Engineering (Slide 36)',
      type: 'sequence',
      scenario:
        'A laboratory temperature sensor reads room temperature in Celsius (C). Design a solution to convert Celsius to Fahrenheit using F = (C * 9 / 5) + 32 and display the result.',
      ipo: {
        items: [
          { id: 'c_in', text: 'Temperature in Celsius (C)', bucket: 'input' },
          { id: 'f_proc', text: 'Compute F = (C * 9 / 5) + 32', bucket: 'process' },
          { id: 'f_out', text: 'Temperature in Fahrenheit (F)', bucket: 'output' },
          { id: 'd_vol', text: 'Sensor battery weight (g)', bucket: 'distractor' }
        ]
      },
      flowchart: {
        params: [
          'START',
          'READ celsius',
          'SET fahrenheit = (celsius * 9 / 5) + 32',
          'DISPLAY fahrenheit',
          'END',
          'SET fahrenheit = celsius + 32'
        ],
        expected: [
          { shape: 'terminal', param: 'START', arrow: 'next' },
          { shape: 'io', param: 'READ celsius', arrow: 'next' },
          { shape: 'process', param: 'SET fahrenheit = (celsius * 9 / 5) + 32', arrow: 'next' },
          { shape: 'io', param: 'DISPLAY fahrenheit', arrow: 'next' },
          { shape: 'terminal', param: 'END', arrow: 'none' }
        ]
      },
      pseudocode: {
        steps: [
          { id: 's1', keyword: 'START', expr: '', indent: 0 },
          { id: 's2', keyword: 'INPUT', expr: 'celsius', indent: 0 },
          {
            id: 's3',
            keyword: 'SET',
            expr: 'fahrenheit = (celsius * 9 / 5) + 32',
            indent: 0,
            choices: [
              'fahrenheit = (celsius * 9 / 5) + 32',
              'fahrenheit = celsius + 32',
              'celsius = fahrenheit * 5 / 9'
            ]
          },
          { id: 's4', keyword: 'OUTPUT', expr: 'fahrenheit', indent: 0 },
          { id: 's5', keyword: 'END', expr: '', indent: 0 }
        ],
        distractor: { id: 'sd', keyword: 'SET', expr: 'celsius = 0', indent: 0 }
      }
    },
    {
      id: 'elec_energy',
      title: 'Electrical Energy Consumption Calculator',
      category: 'Electrical Systems (Slide 57)',
      type: 'sequence',
      scenario:
        'An industrial workshop monitors electrical load power in Watts (P) and operating duration in hours (t). Calculate total electrical energy in Watt-hours using E = P * t and output the energy.',
      ipo: {
        items: [
          { id: 'p_in', text: 'Electrical Power in Watts (P)', bucket: 'input' },
          { id: 't_in', text: 'Operating Time in hours (t)', bucket: 'input' },
          { id: 'e_proc', text: 'Calculate Energy: E = P * t', bucket: 'process' },
          { id: 'e_out', text: 'Total Electrical Energy in Wh (E)', bucket: 'output' },
          { id: 'd_wire', text: 'Cable insulation colour', bucket: 'distractor' }
        ]
      },
      flowchart: {
        params: [
          'START',
          'READ power, time',
          'SET energy = power * time',
          'DISPLAY energy',
          'END',
          'SET energy = power / time'
        ],
        expected: [
          { shape: 'terminal', param: 'START', arrow: 'next' },
          { shape: 'io', param: 'READ power, time', arrow: 'next' },
          { shape: 'process', param: 'SET energy = power * time', arrow: 'next' },
          { shape: 'io', param: 'DISPLAY energy', arrow: 'next' },
          { shape: 'terminal', param: 'END', arrow: 'none' }
        ]
      },
      pseudocode: {
        steps: [
          { id: 's1', keyword: 'START', expr: '', indent: 0 },
          { id: 's2', keyword: 'INPUT', expr: 'power, time', indent: 0 },
          {
            id: 's3',
            keyword: 'SET',
            expr: 'energy = power * time',
            indent: 0,
            choices: [
              'energy = power * time',
              'energy = power + time',
              'energy = power / time'
            ]
          },
          { id: 's4', keyword: 'OUTPUT', expr: 'energy', indent: 0 },
          { id: 's5', keyword: 'END', expr: '', indent: 0 }
        ],
        distractor: { id: 'sd', keyword: 'OUTPUT', expr: 'power + time', indent: 0 }
      }
    },
    {
      id: 'hydraulic_press',
      title: 'Hydraulic Piston Pressure Calculator',
      category: 'Fluid Mechanics',
      type: 'sequence',
      scenario:
        'A mechanical hydraulic press applies a force F (in Newtons) over a piston cross-sectional area A (in m^2). Compute the hydraulic pressure using P = F / A and display P.',
      ipo: {
        items: [
          { id: 'f_in', text: 'Applied Force in Newtons (F)', bucket: 'input' },
          { id: 'a_in', text: 'Piston Area in m^2 (A)', bucket: 'input' },
          { id: 'p_proc', text: 'Calculate Pressure: P = F / A', bucket: 'process' },
          { id: 'p_out', text: 'Hydraulic Pressure in Pascals (P)', bucket: 'output' },
          { id: 'd_oil', text: 'Hydraulic tank paint code', bucket: 'distractor' }
        ]
      },
      flowchart: {
        params: [
          'START',
          'READ force, area',
          'SET pressure = force / area',
          'DISPLAY pressure',
          'END',
          'SET pressure = force * area'
        ],
        expected: [
          { shape: 'terminal', param: 'START', arrow: 'next' },
          { shape: 'io', param: 'READ force, area', arrow: 'next' },
          { shape: 'process', param: 'SET pressure = force / area', arrow: 'next' },
          { shape: 'io', param: 'DISPLAY pressure', arrow: 'next' },
          { shape: 'terminal', param: 'END', arrow: 'none' }
        ]
      },
      pseudocode: {
        steps: [
          { id: 's1', keyword: 'START', expr: '', indent: 0 },
          { id: 's2', keyword: 'INPUT', expr: 'force, area', indent: 0 },
          {
            id: 's3',
            keyword: 'SET',
            expr: 'pressure = force / area',
            indent: 0,
            choices: [
              'pressure = force / area',
              'pressure = force * area',
              'pressure = area / force'
            ]
          },
          { id: 's4', keyword: 'OUTPUT', expr: 'pressure', indent: 0 },
          { id: 's5', keyword: 'END', expr: '', indent: 0 }
        ],
        distractor: { id: 'sd', keyword: 'SET', expr: 'area = 0', indent: 0 }
      }
    },
    {
      id: 'ohms_law',
      title: 'DC Heater Voltage Calculator (Ohm\'s Law)',
      category: 'Electrical Instrumentation',
      type: 'sequence',
      scenario:
        'An embedded controller measures current I (Amperes) flowing through a heating element of resistance R (Ohms). Calculate the required supply voltage using V = I * R and display V.',
      ipo: {
        items: [
          { id: 'i_in', text: 'Electric Current in Amperes (I)', bucket: 'input' },
          { id: 'r_in', text: 'Heater Resistance in Ohms (R)', bucket: 'input' },
          { id: 'v_proc', text: 'Compute Voltage: V = I * R', bucket: 'process' },
          { id: 'v_out', text: 'Supply Voltage in Volts (V)', bucket: 'output' },
          { id: 'd_mfg', text: 'Resistor manufacturing date', bucket: 'distractor' }
        ]
      },
      flowchart: {
        params: [
          'START',
          'READ current, resistance',
          'SET voltage = current * resistance',
          'DISPLAY voltage',
          'END',
          'SET voltage = current / resistance'
        ],
        expected: [
          { shape: 'terminal', param: 'START', arrow: 'next' },
          { shape: 'io', param: 'READ current, resistance', arrow: 'next' },
          { shape: 'process', param: 'SET voltage = current * resistance', arrow: 'next' },
          { shape: 'io', param: 'DISPLAY voltage', arrow: 'next' },
          { shape: 'terminal', param: 'END', arrow: 'none' }
        ]
      },
      pseudocode: {
        steps: [
          { id: 's1', keyword: 'START', expr: '', indent: 0 },
          { id: 's2', keyword: 'INPUT', expr: 'current, resistance', indent: 0 },
          {
            id: 's3',
            keyword: 'SET',
            expr: 'voltage = current * resistance',
            indent: 0,
            choices: [
              'voltage = current * resistance',
              'voltage = current + resistance',
              'voltage = resistance / current'
            ]
          },
          { id: 's4', keyword: 'OUTPUT', expr: 'voltage', indent: 0 },
          { id: 's5', keyword: 'END', expr: '', indent: 0 }
        ],
        distractor: { id: 'sd', keyword: 'INPUT', expr: 'voltage', indent: 0 }
      }
    },
    {
      id: 'motor_alarm',
      title: 'Over-Temperature Motor Cooling Decision',
      category: 'Embedded Control (Selection)',
      type: 'decision',
      scenario:
        'A CNC spindle motor sensor reads temperature (temp in C). If temp > 80, display "COOLING FAN ON"; otherwise display "STATUS NORMAL".',
      ipo: {
        items: [
          { id: 't_in', text: 'Motor Temperature reading (temp)', bucket: 'input' },
          { id: 'c_proc', text: 'Compare condition: Is temp > 80?', bucket: 'process' },
          { id: 'm_out', text: 'Display "COOLING FAN ON" or "STATUS NORMAL"', bucket: 'output' },
          { id: 'd_rpm', text: 'Workshop floor area (m^2)', bucket: 'distractor' }
        ]
      },
      flowchart: {
        params: [
          'START',
          'READ temp',
          'temp > 80 ?',
          'DISPLAY "COOLING FAN ON"',
          'DISPLAY "STATUS NORMAL"',
          'END'
        ],
        expected: [
          { shape: 'terminal', param: 'START', arrow: 'next' },
          { shape: 'io', param: 'READ temp', arrow: 'next' },
          { shape: 'decision', param: 'temp > 80 ?', arrow: 'branch' },
          { shape: 'io', param: 'DISPLAY "COOLING FAN ON"', arrow: 'yes' },
          { shape: 'io', param: 'DISPLAY "STATUS NORMAL"', arrow: 'no' },
          { shape: 'terminal', param: 'END', arrow: 'none' }
        ]
      },
      pseudocode: {
        steps: [
          { id: 's1', keyword: 'START', expr: '', indent: 0 },
          { id: 's2', keyword: 'INPUT', expr: 'temp', indent: 0 },
          {
            id: 's3',
            keyword: 'IF',
            expr: 'temp > 80 THEN',
            indent: 0,
            choices: ['temp > 80 THEN', 'temp < 80 THEN', 'temp == 0 THEN']
          },
          { id: 's4', keyword: 'OUTPUT', expr: '"COOLING FAN ON"', indent: 1 },
          { id: 's5', keyword: 'ELSE', expr: '', indent: 0 },
          { id: 's6', keyword: 'OUTPUT', expr: '"STATUS NORMAL"', indent: 1 },
          { id: 's7', keyword: 'ENDIF', expr: '', indent: 0 },
          { id: 's8', keyword: 'END', expr: '', indent: 0 }
        ],
        distractor: { id: 'sd', keyword: 'SET', expr: 'temp = 80', indent: 0 }
      }
    },
    {
      id: 'boiler_valve',
      title: 'Boiler Safety Pressure Relief Check',
      category: 'Process Safety (Selection)',
      type: 'decision',
      scenario:
        'A steam boiler pressure gauge reads pressure (kPa). If pressure >= 150, display "OPEN RELIEF VALVE"; otherwise display "PRESSURE SAFE".',
      ipo: {
        items: [
          { id: 'p_in', text: 'Boiler Pressure reading in kPa (pressure)', bucket: 'input' },
          { id: 'c_proc', text: 'Check safety limit: Is pressure >= 150?', bucket: 'process' },
          { id: 'm_out', text: 'Display "OPEN RELIEF VALVE" or "PRESSURE SAFE"', bucket: 'output' },
          { id: 'd_op', text: 'Operator uniform size', bucket: 'distractor' }
        ]
      },
      flowchart: {
        params: [
          'START',
          'READ pressure',
          'pressure >= 150 ?',
          'DISPLAY "OPEN RELIEF VALVE"',
          'DISPLAY "PRESSURE SAFE"',
          'END'
        ],
        expected: [
          { shape: 'terminal', param: 'START', arrow: 'next' },
          { shape: 'io', param: 'READ pressure', arrow: 'next' },
          { shape: 'decision', param: 'pressure >= 150 ?', arrow: 'branch' },
          { shape: 'io', param: 'DISPLAY "OPEN RELIEF VALVE"', arrow: 'yes' },
          { shape: 'io', param: 'DISPLAY "PRESSURE SAFE"', arrow: 'no' },
          { shape: 'terminal', param: 'END', arrow: 'none' }
        ]
      },
      pseudocode: {
        steps: [
          { id: 's1', keyword: 'START', expr: '', indent: 0 },
          { id: 's2', keyword: 'INPUT', expr: 'pressure', indent: 0 },
          {
            id: 's3',
            keyword: 'IF',
            expr: 'pressure >= 150 THEN',
            indent: 0,
            choices: ['pressure >= 150 THEN', 'pressure < 150 THEN', 'pressure = 150 THEN']
          },
          { id: 's4', keyword: 'OUTPUT', expr: '"OPEN RELIEF VALVE"', indent: 1 },
          { id: 's5', keyword: 'ELSE', expr: '', indent: 0 },
          { id: 's6', keyword: 'OUTPUT', expr: '"PRESSURE SAFE"', indent: 1 },
          { id: 's7', keyword: 'ENDIF', expr: '', indent: 0 },
          { id: 's8', keyword: 'END', expr: '', indent: 0 }
        ],
        distractor: { id: 'sd', keyword: 'SET', expr: 'pressure = 0', indent: 0 }
      }
    }
  ];

  const ANSI_SHAPES = [
    { key: 'terminal', label: 'Terminal (Start / End)', short: 'Terminal', desc: 'Oval / Stadium' },
    { key: 'io', label: 'Input / Output', short: 'Input/Output', desc: 'Parallelogram' },
    { key: 'process', label: 'Process / Calculation', short: 'Process', desc: 'Rectangle' },
    { key: 'decision', label: 'Decision (Yes / No)', short: 'Decision', desc: 'Diamond' }
  ];

  const ARROW_TYPES = [
    { key: 'next', label: '↓ Flow to Next' },
    { key: 'branch', label: '↙ Yes / No ↘ Split' },
    { key: 'yes', label: '✔ Yes Branch → End' },
    { key: 'no', label: '✘ No Branch → End' },
    { key: 'none', label: '■ Stop (No Arrow)' }
  ];

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pickRandomProblem(excludeId) {
    const pool = PROBLEMS.filter((p) => p.id !== excludeId);
    return pool[Math.floor(Math.random() * pool.length)] || PROBLEMS[0];
  }

  async function logActivityToTracker(activityName, scoreStr, detailStr, statusEl) {
    if (statusEl) {
      statusEl.textContent = '☁️ Recording activity result to DJMTracker...';
      statusEl.className = 't12-sync-pill syncing';
    }
    if (typeof DJMTracker !== 'undefined' && typeof DJMTracker.logRecord === 'function') {
      try {
        const res = await DJMTracker.logRecord(activityName, 1, scoreStr, detailStr);
        if (statusEl) {
          if (res && res.ok) {
            statusEl.textContent = '✅ Logged to DJMTracker & Google Sheet';
            statusEl.className = 't12-sync-pill ok';
          } else {
            statusEl.textContent = '💾 Checked locally (Sign in with student session to sync cloud)';
            statusEl.className = 't12-sync-pill local';
          }
        }
      } catch (e) {
        if (statusEl) {
          statusEl.textContent = '💾 Checked locally (Offline / network unavailable)';
          statusEl.className = 't12-sync-pill local';
        }
      }
    } else if (statusEl) {
      statusEl.textContent = '💾 Checked locally';
      statusEl.className = 't12-sync-pill local';
    }
  }

  function renderProblemSelectorHtml(prefix, currentId) {
    return `
      <div class="t12-problem-bar">
        <label class="t12-select-label">Engineering Problem:
          <select class="t12-problem-select" id="${prefix}-prob-select">
            ${PROBLEMS.map(
              (p, i) =>
                `<option value="${p.id}" ${p.id === currentId ? 'selected' : ''}>#${i + 1}: ${escHtml(p.title)}</option>`
            ).join('')}
          </select>
        </label>
        <button type="button" class="t12-btn t12-btn-random" id="${prefix}-random-btn">🎲 Random Problem</button>
      </div>`;
  }

  /* =========================================================================
     ACTIVITY 1.2A: IPO CHART BUILDER
     ========================================================================= */
  function initIpoBuilder(container) {
    let currentProblem = PROBLEMS[0];
    let placements = {}; // itemId -> 'bank' | 'input' | 'process' | 'output'
    let selectedItemId = null;
    const solvedIds = new Set();

    function loadProblem(prob) {
      currentProblem = prob;
      placements = {};
      selectedItemId = null;
      shuffle(prob.ipo.items).forEach((item) => {
        placements[item.id] = 'bank';
      });
      render();
    }

    function moveItem(itemId, targetBucket) {
      if (!itemId || !placements.hasOwnProperty(itemId)) return;
      placements[itemId] = targetBucket;
      selectedItemId = null;
      render();
    }

    function renderCardHtml(item, bucket) {
      const isSelected = selectedItemId === item.id;
      return `
        <div class="t12-ipo-card ${isSelected ? 'selected' : ''}" draggable="true" data-item-id="${item.id}" tabindex="0" role="button" aria-pressed="${isSelected}">
          <div class="t12-ipo-card-text">${escHtml(item.text)}</div>
          <div class="t12-ipo-quick-btns" aria-label="Quick assign bucket">
            <button type="button" class="t12-qbtn ${bucket === 'input' ? 'active' : ''}" data-move="${item.id}" data-to="input" title="Assign to Input">I</button>
            <button type="button" class="t12-qbtn ${bucket === 'process' ? 'active' : ''}" data-move="${item.id}" data-to="process" title="Assign to Process">P</button>
            <button type="button" class="t12-qbtn ${bucket === 'output' ? 'active' : ''}" data-move="${item.id}" data-to="output" title="Assign to Output">O</button>
            ${bucket !== 'bank' ? `<button type="button" class="t12-qbtn t12-qbtn-rm" data-move="${item.id}" data-to="bank" title="Return to Bank">✕</button>` : ''}
          </div>
        </div>`;
    }

    function render() {
      const items = currentProblem.ipo.items;
      const byBucket = { bank: [], input: [], process: [], output: [] };
      Object.keys(placements).forEach((id) => {
        const found = items.find((x) => x.id === id);
        if (found) byBucket[placements[id]].push(found);
      });

      container.innerHTML = `
        <div class="lab-card t12-card">
          <div class="lab-header t12-header-row">
            <div>
              <span class="lab-badge">🧩 Activity 1.2A • IPO Chart Builder</span>
              <h3>Interactive Input – Process – Output (IPO) Classifier</h3>
            </div>
            <span class="t12-solved-badge">Solved: ${solvedIds.size}/${PROBLEMS.length}</span>
          </div>

          <div class="lab-instructions">
            <div class="lab-instructions-title">🎯 Activity Instructions: How to Complete</div>
            <ol>
              <li>Read the <strong>Engineering Scenario</strong> below (or click <strong>🎲 Random Problem</strong> for a new challenge).</li>
              <li><strong>Desktop:</strong> Drag each statement card into the correct <strong>Input</strong>, <strong>Process</strong>, or <strong>Output</strong> column. <strong>Mobile / Touch:</strong> Tap a card and tap a column, or tap its quick <code>I</code> / <code>P</code> / <code>O</code> buttons.</li>
              <li>Watch out for <strong>1 irrelevant distractor card</strong>. Leave any irrelevant detail in the <em>Statement Bank</em>, then click <strong>Check IPO Chart</strong>.</li>
            </ol>
          </div>

          ${renderProblemSelectorHtml('ipo', currentProblem.id)}

          <div class="t12-scenario-box">
            <div class="t12-scenario-tag">${escHtml(currentProblem.category)}</div>
            <p>${escHtml(currentProblem.scenario)}</p>
          </div>

          <div class="t12-bank-box" data-drop-bucket="bank">
            <div class="t12-zone-title">📦 Statement Bank (Leave irrelevant distractor here)</div>
            <div class="t12-bank-items">
              ${byBucket.bank.length ? byBucket.bank.map((it) => renderCardHtml(it, 'bank')).join('') : '<div class="t12-empty-hint">All cards assigned. (Remember: 1 card is a distractor!)</div>'}
            </div>
          </div>

          <div class="t12-ipo-grid">
            <div class="t12-ipo-zone t12-zone-in ${selectedItemId ? 'tap-ready' : ''}" data-drop-bucket="input">
              <div class="t12-zone-title">📥 INPUT (Known Data)</div>
              <div class="t12-zone-body">
                ${byBucket.input.length ? byBucket.input.map((it) => renderCardHtml(it, 'input')).join('') : '<div class="t12-empty-hint">Drop or tap here to place Input</div>'}
              </div>
            </div>
            <div class="t12-ipo-zone t12-zone-proc ${selectedItemId ? 'tap-ready' : ''}" data-drop-bucket="process">
              <div class="t12-zone-title">⚙️ PROCESS (Formula / Rule)</div>
              <div class="t12-zone-body">
                ${byBucket.process.length ? byBucket.process.map((it) => renderCardHtml(it, 'process')).join('') : '<div class="t12-empty-hint">Drop or tap here to place Process</div>'}
              </div>
            </div>
            <div class="t12-ipo-zone t12-zone-out ${selectedItemId ? 'tap-ready' : ''}" data-drop-bucket="output">
              <div class="t12-zone-title">📤 OUTPUT (Required Result)</div>
              <div class="t12-zone-body">
                ${byBucket.output.length ? byBucket.output.map((it) => renderCardHtml(it, 'output')).join('') : '<div class="t12-empty-hint">Drop or tap here to place Output</div>'}
              </div>
            </div>
          </div>

          <div class="t12-actions">
            <button type="button" class="t12-btn t12-btn-primary" id="ipo-check-btn">✔ Check IPO Chart</button>
            <button type="button" class="t12-btn t12-btn-secondary" id="ipo-reset-btn">↺ Reset</button>
            <button type="button" class="t12-btn t12-btn-hint" id="ipo-solution-btn">💡 Show Model Answer</button>
            <span id="ipo-sync-pill" class="t12-sync-pill"></span>
          </div>
          <div id="ipo-feedback" class="t12-feedback" aria-live="polite"></div>
        </div>`;

      bindEvents();
    }

    function bindEvents() {
      const sel = container.querySelector('#ipo-prob-select');
      const rnd = container.querySelector('#ipo-random-btn');
      if (sel) {
        sel.addEventListener('change', () => {
          const found = PROBLEMS.find((p) => p.id === sel.value);
          if (found) loadProblem(found);
        });
      }
      if (rnd) {
        rnd.addEventListener('click', () => loadProblem(pickRandomProblem(currentProblem.id)));
      }

      // Quick assign buttons (mobile-first)
      container.querySelectorAll('[data-move]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          moveItem(btn.getAttribute('data-move'), btn.getAttribute('data-to'));
        });
      });

      // Card drag & tap-select
      container.querySelectorAll('.t12-ipo-card').forEach((card) => {
        const id = card.getAttribute('data-item-id');
        card.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', id);
          card.classList.add('dragging');
        });
        card.addEventListener('dragend', () => card.classList.remove('dragging'));
        card.addEventListener('click', (e) => {
          e.stopPropagation();
          selectedItemId = selectedItemId === id ? null : id;
          render();
        });
      });

      // Drop zones & tap-to-drop
      container.querySelectorAll('[data-drop-bucket]').forEach((zone) => {
        const bucket = zone.getAttribute('data-drop-bucket');
        zone.addEventListener('dragover', (e) => {
          e.preventDefault();
          zone.classList.add('drag-over');
        });
        zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
        zone.addEventListener('drop', (e) => {
          e.preventDefault();
          zone.classList.remove('drag-over');
          const id = e.dataTransfer.getData('text/plain');
          if (id) moveItem(id, bucket);
        });
        zone.addEventListener('click', () => {
          if (selectedItemId) moveItem(selectedItemId, bucket);
        });
      });

      container.querySelector('#ipo-reset-btn').addEventListener('click', () => loadProblem(currentProblem));
      container.querySelector('#ipo-solution-btn').addEventListener('click', () => {
        currentProblem.ipo.items.forEach((it) => {
          placements[it.id] = it.bucket === 'distractor' ? 'bank' : it.bucket;
        });
        selectedItemId = null;
        render();
        const fb = container.querySelector('#ipo-feedback');
        fb.className = 't12-feedback info';
        fb.innerHTML = '<strong>💡 Model Answer Loaded:</strong> Review why each item belongs to Input, Process, or Output, and why the irrelevant detail remains in the Statement Bank.';
      });

      container.querySelector('#ipo-check-btn').addEventListener('click', () => {
        const fb = container.querySelector('#ipo-feedback');
        const syncEl = container.querySelector('#ipo-sync-pill');
        let correct = 0;
        const total = currentProblem.ipo.items.length;
        const notes = [];

        currentProblem.ipo.items.forEach((it) => {
          const placed = placements[it.id];
          const expected = it.bucket === 'distractor' ? 'bank' : it.bucket;
          if (placed === expected) {
            correct++;
          } else if (it.bucket === 'distractor') {
            notes.push(`<li><strong>"${escHtml(it.text)}"</strong> is an irrelevant detail, so move it back to the Statement Bank.</li>`);
          } else {
            notes.push(`<li><strong>"${escHtml(it.text)}"</strong> is currently in <em>${placed.toUpperCase()}</em>, but belongs in <strong>${expected.toUpperCase()}</strong>.</li>`);
          }
        });

        const pct = Math.round((correct / total) * 100);
        if (correct === total) {
          solvedIds.add(currentProblem.id);
          const badge = container.querySelector('.t12-solved-badge');
          if (badge) badge.textContent = `Solved: ${solvedIds.size}/${PROBLEMS.length}`;
          fb.className = 't12-feedback pass';
          fb.innerHTML = `<strong>✅ Excellent! ${correct}/${total} (${pct}%)</strong>. Your IPO Chart for <em>${escHtml(currentProblem.title)}</em> is 100% accurate and filters out irrelevant data.`;
        } else {
          fb.className = 't12-feedback fail';
          fb.innerHTML = `<strong>⚠️ Score: ${correct}/${total} (${pct}%)</strong>. Fix the items below and check again:<ul>${notes.join('')}</ul>`;
        }

        logActivityToTracker(
          'Topic 1.2 IPO Builder',
          `${correct}/${total} (${pct}%)`,
          `${currentProblem.title}: ${correct === total ? 'Passed' : 'Attempted'}`,
          syncEl
        );
      });
    }

    loadProblem(PROBLEMS[0]);
  }

  /* =========================================================================
     ACTIVITY 1.2B: FLOWCHART BUILDER (ANSI SHAPES + ARROWS + PARAMETERS + SVG)
     ========================================================================= */
  function initFlowchartBuilder(container) {
    let currentProblem = PROBLEMS[0];
    let nodes = []; // { uid, shape, param, arrow }
    let uidCounter = 1;
    let selectedUid = null;
    const solvedIds = new Set();

    function loadProblem(prob) {
      currentProblem = prob;
      nodes = [];
      selectedUid = null;
      // Pre-seed START terminal so student sees how blocks & arrows work immediately
      addNode('terminal', 'START', 'next', false);
      render();
    }

    function addNode(shape, param, arrow, shouldRender) {
      const uid = 'fn_' + uidCounter++;
      const defaultParam = param || currentProblem.flowchart.params[0];
      const defaultArrow =
        arrow ||
        (shape === 'decision'
          ? 'branch'
          : shape === 'terminal' && nodes.length > 0
            ? 'none'
            : 'next');
      nodes.push({ uid, shape, param: defaultParam, arrow: defaultArrow });
      selectedUid = uid;
      if (shouldRender !== false) render();
    }

    function moveNode(idx, dir) {
      const target = idx + dir;
      if (target < 0 || target >= nodes.length) return;
      const tmp = nodes[idx];
      nodes[idx] = nodes[target];
      nodes[target] = tmp;
      render();
    }

    function removeNode(uid) {
      nodes = nodes.filter((n) => n.uid !== uid);
      if (selectedUid === uid) selectedUid = nodes.length ? nodes[nodes.length - 1].uid : null;
      render();
    }

    function renderMiniShapeSvg(shape) {
      if (shape === 'terminal') {
        return `<svg width="46" height="24" viewBox="0 0 46 24" aria-hidden="true"><rect x="2" y="2" width="42" height="20" rx="10" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/></svg>`;
      }
      if (shape === 'io') {
        return `<svg width="46" height="24" viewBox="0 0 46 24" aria-hidden="true"><polygon points="9,2 44,2 37,22 2,22" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/></svg>`;
      }
      if (shape === 'process') {
        return `<svg width="46" height="24" viewBox="0 0 46 24" aria-hidden="true"><rect x="3" y="2" width="40" height="20" rx="2" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/></svg>`;
      }
      return `<svg width="46" height="26" viewBox="0 0 46 26" aria-hidden="true"><polygon points="23,2 44,13 23,24 2,13" fill="#FCE7F3" stroke="#BE185D" stroke-width="2"/></svg>`;
    }

    function renderLiveSvg() {
      if (!nodes.length) {
        return `<div class="t12-empty-hint" style="padding:1.5rem;text-align:center;">Drag or tap ANSI shapes from the palette to build your flowchart.</div>`;
      }

      const w = 520;
      const cx = w / 2;
      let y = 20;
      const elems = [];
      const defs = `
        <defs>
          <marker id="t12-arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#1E69AA" />
          </marker>
          <marker id="t12-arrow-yes" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#15803D" />
          </marker>
          <marker id="t12-arrow-no" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#DC2626" />
          </marker>
        </defs>`;

      function drawShape(node, xCenter, topY, boxW, boxH) {
        const isSel = node.uid === selectedUid;
        const strokeExtra = isSel ? 'stroke-dasharray="4,2" stroke-width="3"' : 'stroke-width="2"';
        const label = escHtml(node.param.length > 34 ? node.param.slice(0, 32) + '…' : node.param);
        let shapeEl = '';
        if (node.shape === 'terminal') {
          shapeEl = `<rect x="${xCenter - boxW / 2}" y="${topY}" width="${boxW}" height="${boxH}" rx="${boxH / 2}" fill="#E0F2FE" stroke="#0369A1" ${strokeExtra}/>`;
        } else if (node.shape === 'io') {
          const skew = 14;
          const x1 = xCenter - boxW / 2 + skew;
          const x2 = xCenter + boxW / 2;
          const x3 = xCenter + boxW / 2 - skew;
          const x4 = xCenter - boxW / 2;
          shapeEl = `<polygon points="${x1},${topY} ${x2},${topY} ${x3},${topY + boxH} ${x4},${topY + boxH}" fill="#FEF3C7" stroke="#B45309" ${strokeExtra}/>`;
        } else if (node.shape === 'process') {
          shapeEl = `<rect x="${xCenter - boxW / 2}" y="${topY}" width="${boxW}" height="${boxH}" rx="4" fill="#DCFCE7" stroke="#15803D" ${strokeExtra}/>`;
        } else {
          const dh = boxH + 14;
          const dw = boxW - 20;
          shapeEl = `<polygon points="${xCenter},${topY} ${xCenter + dw / 2},${topY + dh / 2} ${xCenter},${topY + dh} ${xCenter - dw / 2},${topY + dh / 2}" fill="#FCE7F3" stroke="#BE185D" ${strokeExtra}/>`;
          return {
            svg: `<g class="t12-svg-node" data-select-uid="${node.uid}" style="cursor:pointer;">${shapeEl}<text x="${xCenter}" y="${topY + dh / 2 + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B2838">${label}</text></g>`,
            h: dh
          };
        }
        return {
          svg: `<g class="t12-svg-node" data-select-uid="${node.uid}" style="cursor:pointer;">${shapeEl}<text x="${xCenter}" y="${topY + boxH / 2 + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1B2838">${label}</text></g>`,
          h: boxH
        };
      }

      // Check if we have a classic decision split (decision followed by yes & no nodes)
      let i = 0;
      while (i < nodes.length) {
        const n = nodes[i];
        const next1 = nodes[i + 1];
        const next2 = nodes[i + 2];

        if (
          n.shape === 'decision' &&
          n.arrow === 'branch' &&
          next1 &&
          next2 &&
          ((next1.arrow === 'yes' && next2.arrow === 'no') || (next1.arrow === 'no' && next2.arrow === 'yes'))
        ) {
          const dec = drawShape(n, cx, y, 220, 40);
          elems.push(dec.svg);
          const decMidY = y + dec.h / 2;
          const branchY = y + dec.h + 32;
          const leftNode = next1.arrow === 'yes' ? next1 : next2;
          const rightNode = next1.arrow === 'yes' ? next2 : next1;
          const lx = 135;
          const rx = w - 135;

          // Yes arrow (left)
          elems.push(
            `<path d="M ${cx - 100} ${decMidY} L ${lx} ${decMidY} L ${lx} ${branchY - 3}" fill="none" stroke="#15803D" stroke-width="2" marker-end="url(#t12-arrow-yes)"/>` +
            `<text x="${lx + 8}" y="${decMidY - 6}" font-size="11" font-weight="700" fill="#15803D">YES</text>`
          );
          // No arrow (right)
          elems.push(
            `<path d="M ${cx + 100} ${decMidY} L ${rx} ${decMidY} L ${rx} ${branchY - 3}" fill="none" stroke="#DC2626" stroke-width="2" marker-end="url(#t12-arrow-no)"/>` +
            `<text x="${rx - 28}" y="${decMidY - 6}" font-size="11" font-weight="700" fill="#DC2626">NO</text>`
          );

          const leftDraw = drawShape(leftNode, lx, branchY, 210, 40);
          const rightDraw = drawShape(rightNode, rx, branchY, 210, 40);
          elems.push(leftDraw.svg, rightDraw.svg);

          const mergeY = branchY + Math.max(leftDraw.h, rightDraw.h) + 22;
          if (i + 3 < nodes.length) {
            elems.push(
              `<path d="M ${lx} ${branchY + leftDraw.h} L ${lx} ${mergeY} L ${cx} ${mergeY} L ${cx} ${mergeY + 18}" fill="none" stroke="#1E69AA" stroke-width="2" marker-end="url(#t12-arrowhead)"/>` +
              `<path d="M ${rx} ${branchY + rightDraw.h} L ${rx} ${mergeY} L ${cx} ${mergeY}" fill="none" stroke="#1E69AA" stroke-width="2"/>`
            );
            y = mergeY + 22;
          } else {
            y = mergeY + 8;
          }
          i += 3;
          continue;
        }

        const drawn = drawShape(n, cx, y, 270, 40);
        elems.push(drawn.svg);
        const bottomY = y + drawn.h;

        if (i < nodes.length - 1 && n.arrow !== 'none') {
          const arrowColor = n.arrow === 'yes' ? '#15803D' : n.arrow === 'no' ? '#DC2626' : '#1E69AA';
          const marker = n.arrow === 'yes' ? 'url(#t12-arrow-yes)' : n.arrow === 'no' ? 'url(#t12-arrow-no)' : 'url(#t12-arrowhead)';
          elems.push(
            `<line x1="${cx}" y1="${bottomY}" x2="${cx}" y2="${bottomY + 26}" stroke="${arrowColor}" stroke-width="2.2" marker-end="${marker}"/>`
          );
          if (n.arrow === 'yes' || n.arrow === 'no' || n.arrow === 'branch') {
            elems.push(
              `<text x="${cx + 8}" y="${bottomY + 16}" font-size="10.5" font-weight="700" fill="${arrowColor}">${n.arrow.toUpperCase()}</text>`
            );
          }
          y = bottomY + 30;
        } else {
          y = bottomY + 18;
        }
        i++;
      }

      const totalH = Math.max(120, y + 12);
      return `<svg class="t12-flow-svg" viewBox="0 0 ${w} ${totalH}" role="img" aria-label="Live ANSI Flowchart Diagram">${defs}${elems.join('')}</svg>`;
    }

    function render() {
      const selNode = nodes.find((n) => n.uid === selectedUid) || null;
      const probParams = currentProblem.flowchart.params;

      container.innerHTML = `
        <div class="lab-card t12-card">
          <div class="lab-header t12-header-row">
            <div>
              <span class="lab-badge">🔷 Activity 1.2B • ANSI Flowchart Builder</span>
              <h3>Drag-and-Drop ANSI Shapes, Flowline Arrows &amp; Parameter Builder</h3>
            </div>
            <span class="t12-solved-badge">Solved: ${solvedIds.size}/${PROBLEMS.length}</span>
          </div>

          <div class="lab-instructions">
            <div class="lab-instructions-title">🎯 Activity Instructions: Build Your ANSI Flowchart</div>
            <ol>
              <li>Read the scenario and note whether it is a <strong>Sequential</strong> calculation or a <strong>Selection (Decision)</strong> problem.</li>
              <li><strong>Add ANSI Shapes:</strong> Drag a symbol from the <em>ANSI Shape Palette</em> into the Flowchart Queue, or simply <strong>tap any shape</strong> (mobile-friendly).</li>
              <li><strong>Set Parameters &amp; Arrows:</strong> Click/tap any placed block to choose its <strong>Statement Parameter</strong> and <strong>Outgoing Arrow</strong> (use <code>↙ Yes / No ↘ Split</code> on a Decision Diamond, then <code>✔ Yes Branch</code> and <code>✘ No Branch</code> on its two branches).</li>
              <li>Watch the <strong>Live ANSI Diagram</strong> update automatically, then click <strong>Check Flowchart</strong>.</li>
            </ol>
          </div>

          ${renderProblemSelectorHtml('fc', currentProblem.id)}

          <div class="t12-scenario-box">
            <div class="t12-scenario-tag">${escHtml(currentProblem.category)} • ${currentProblem.type === 'decision' ? 'Uses Decision Diamond (Yes/No)' : 'Sequential Flow'}</div>
            <p>${escHtml(currentProblem.scenario)}</p>
          </div>

          <div class="t12-fc-palette" aria-label="ANSI Flowchart Shape Palette">
            <div class="t12-zone-title">🧰 ANSI Shape Palette (Drag to workspace or tap to add)</div>
            <div class="t12-palette-grid">
              ${ANSI_SHAPES.map(
                (s) => `
                  <button type="button" class="t12-shape-btn" draggable="true" data-add-shape="${s.key}">
                    ${renderMiniShapeSvg(s.key)}
                    <span class="t12-shape-name">${s.short}</span>
                    <span class="t12-shape-desc">${s.desc}</span>
                  </button>`
              ).join('')}
            </div>
          </div>

          <div class="t12-fc-workspace">
            <div class="t12-fc-queue" id="fc-dropzone">
              <div class="t12-zone-title">📋 Flowchart Blocks &amp; Parameters (${nodes.length} steps)</div>
              <div class="t12-fc-list">
                ${nodes
                  .map((n, idx) => {
                    const shapeMeta = ANSI_SHAPES.find((s) => s.key === n.shape);
                    const arrowMeta = ARROW_TYPES.find((a) => a.key === n.arrow);
                    const isSel = n.uid === selectedUid;
                    return `
                      <div class="t12-fc-item ${isSel ? 'selected' : ''}" data-select-uid="${n.uid}">
                        <div class="t12-fc-item-top">
                          <span class="t12-step-num">#${idx + 1}</span>
                          <span class="t12-shape-pill t12-pill-${n.shape}">${shapeMeta ? shapeMeta.short : n.shape}</span>
                          <span class="t12-fc-param-text">${escHtml(n.param)}</span>
                          <span class="t12-arrow-pill">${arrowMeta ? arrowMeta.label : n.arrow}</span>
                        </div>
                        <div class="t12-fc-item-controls">
                          <button type="button" class="t12-mini-btn" data-up="${idx}" ${idx === 0 ? 'disabled' : ''} title="Move Up">▲</button>
                          <button type="button" class="t12-mini-btn" data-down="${idx}" ${idx === nodes.length - 1 ? 'disabled' : ''} title="Move Down">▼</button>
                          <button type="button" class="t12-mini-btn t12-mini-del" data-del="${n.uid}" title="Remove Block">✕</button>
                        </div>
                      </div>`;
                  })
                  .join('')}
              </div>

              ${
                selNode
                  ? `
                <div class="t12-param-editor">
                  <div class="t12-zone-title">🎛️ Parameter &amp; Arrow Editor (Selected Step #${nodes.indexOf(selNode) + 1})</div>
                  <div class="t12-editor-grid">
                    <label>ANSI Shape:
                      <select id="fc-edit-shape">
                        ${ANSI_SHAPES.map(
                          (s) => `<option value="${s.key}" ${s.key === selNode.shape ? 'selected' : ''}>${s.label}</option>`
                        ).join('')}
                      </select>
                    </label>
                    <label>Statement / Parameter:
                      <select id="fc-edit-param">
                        ${probParams
                          .map((pr) => `<option value="${escHtml(pr)}" ${pr === selNode.param ? 'selected' : ''}>${escHtml(pr)}</option>`)
                          .join('')}
                      </select>
                    </label>
                    <label>Flowline Arrow:
                      <select id="fc-edit-arrow">
                        ${ARROW_TYPES.map(
                          (ar) => `<option value="${ar.key}" ${ar.key === selNode.arrow ? 'selected' : ''}>${ar.label}</option>`
                        ).join('')}
                      </select>
                    </label>
                  </div>
                </div>`
                  : ''
              }
            </div>

            <div class="t12-fc-preview">
              <div class="t12-zone-title">👁️ Live ANSI Flowchart Preview</div>
              <div class="t12-svg-stage">
                ${renderLiveSvg()}
              </div>
            </div>
          </div>

          <div class="t12-actions">
            <button type="button" class="t12-btn t12-btn-primary" id="fc-check-btn">✔ Check Flowchart</button>
            <button type="button" class="t12-btn t12-btn-secondary" id="fc-reset-btn">↺ Reset</button>
            <button type="button" class="t12-btn t12-btn-hint" id="fc-solution-btn">💡 Show Model Answer</button>
            <span id="fc-sync-pill" class="t12-sync-pill"></span>
          </div>
          <div id="fc-feedback" class="t12-feedback" aria-live="polite"></div>
        </div>`;

      bindEvents();
    }

    function bindEvents() {
      const sel = container.querySelector('#fc-prob-select');
      const rnd = container.querySelector('#fc-random-btn');
      if (sel) {
        sel.addEventListener('change', () => {
          const found = PROBLEMS.find((p) => p.id === sel.value);
          if (found) loadProblem(found);
        });
      }
      if (rnd) {
        rnd.addEventListener('click', () => loadProblem(pickRandomProblem(currentProblem.id)));
      }

      // Palette drag & tap
      container.querySelectorAll('[data-add-shape]').forEach((btn) => {
        const shape = btn.getAttribute('data-add-shape');
        btn.addEventListener('click', () => addNode(shape));
        btn.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', 'shape:' + shape);
        });
      });

      const dropzone = container.querySelector('#fc-dropzone');
      if (dropzone) {
        dropzone.addEventListener('dragover', (e) => {
          e.preventDefault();
          dropzone.classList.add('drag-over');
        });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('drag-over');
          const payload = e.dataTransfer.getData('text/plain');
          if (payload && payload.startsWith('shape:')) {
            addNode(payload.slice(6));
          }
        });
      }

      // Select block (from list or SVG)
      container.querySelectorAll('[data-select-uid]').forEach((el) => {
        el.addEventListener('click', () => {
          selectedUid = el.getAttribute('data-select-uid');
          render();
        });
      });

      container.querySelectorAll('[data-up]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          moveNode(Number(btn.getAttribute('data-up')), -1);
        });
      });
      container.querySelectorAll('[data-down]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          moveNode(Number(btn.getAttribute('data-down')), 1);
        });
      });
      container.querySelectorAll('[data-del]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          removeNode(btn.getAttribute('data-del'));
        });
      });

      const editShape = container.querySelector('#fc-edit-shape');
      const editParam = container.querySelector('#fc-edit-param');
      const editArrow = container.querySelector('#fc-edit-arrow');
      const selNode = nodes.find((n) => n.uid === selectedUid);
      if (selNode && editShape) {
        editShape.addEventListener('change', () => {
          selNode.shape = editShape.value;
          render();
        });
      }
      if (selNode && editParam) {
        editParam.addEventListener('change', () => {
          selNode.param = editParam.value;
          render();
        });
      }
      if (selNode && editArrow) {
        editArrow.addEventListener('change', () => {
          selNode.arrow = editArrow.value;
          render();
        });
      }

      container.querySelector('#fc-reset-btn').addEventListener('click', () => loadProblem(currentProblem));
      container.querySelector('#fc-solution-btn').addEventListener('click', () => {
        nodes = currentProblem.flowchart.expected.map((ex) => ({
          uid: 'fn_' + uidCounter++,
          shape: ex.shape,
          param: ex.param,
          arrow: ex.arrow
        }));
        selectedUid = nodes[0] ? nodes[0].uid : null;
        render();
        const fb = container.querySelector('#fc-feedback');
        fb.className = 't12-feedback info';
        fb.innerHTML = '<strong>💡 Model Flowchart Loaded:</strong> Inspect how each ANSI symbol (Terminal, Input/Output, Process, Decision) matches its parameter and arrow flowline.';
      });

      container.querySelector('#fc-check-btn').addEventListener('click', () => {
        const fb = container.querySelector('#fc-feedback');
        const syncEl = container.querySelector('#fc-sync-pill');
        const exp = currentProblem.flowchart.expected;
        const issues = [];
        let matched = 0;

        if (nodes.length !== exp.length) {
          issues.push(`<li>Expected <strong>${exp.length} flowchart blocks</strong>, but your diagram currently has <strong>${nodes.length}</strong>.</li>`);
        }

        const compareLen = Math.min(nodes.length, exp.length);
        for (let i = 0; i < compareLen; i++) {
          const got = nodes[i];
          const want = exp[i];
          const errs = [];
          if (got.shape !== want.shape) errs.push(`ANSI shape should be <strong>${want.shape.toUpperCase()}</strong>`);
          if (got.param !== want.param) errs.push(`parameter should be <code>${escHtml(want.param)}</code>`);
          if (got.arrow !== want.arrow) errs.push(`arrow should be <strong>${want.arrow.toUpperCase()}</strong>`);
          if (errs.length === 0) {
            matched++;
          } else {
            issues.push(`<li><strong>Step #${i + 1}:</strong> ${errs.join('; ')}.</li>`);
          }
        }

        const pct = Math.round((matched / exp.length) * 100);
        const passed = nodes.length === exp.length && matched === exp.length;

        if (passed) {
          solvedIds.add(currentProblem.id);
          const badge = container.querySelector('.t12-solved-badge');
          if (badge) badge.textContent = `Solved: ${solvedIds.size}/${PROBLEMS.length}`;
          fb.className = 't12-feedback pass';
          fb.innerHTML = `<strong>✅ Perfect Flowchart! ${matched}/${exp.length} (${pct}%)</strong>. All ANSI symbols, parameters, and flowline arrows for <em>${escHtml(currentProblem.title)}</em> are correct.`;
        } else {
          fb.className = 't12-feedback fail';
          fb.innerHTML = `<strong>⚠️ Score: ${matched}/${exp.length} steps matched (${pct}%)</strong><ul>${issues.join('')}</ul>`;
        }

        logActivityToTracker(
          'Topic 1.2 Flowchart Builder',
          `${matched}/${exp.length} (${pct}%)`,
          `${currentProblem.title}: ${passed ? 'Passed' : 'Attempted'}`,
          syncEl
        );
      });
    }

    loadProblem(PROBLEMS[0]);
  }

  /* =========================================================================
     ACTIVITY 1.2C: PSEUDOCODE BUILDER
     ========================================================================= */
  function initPseudocodeBuilder(container) {
    let currentProblem = PROBLEMS[0];
    let bankLines = []; // available lines
    let builtLines = []; // placed lines { id, keyword, expr, indent, choices?, chosenExpr }
    const solvedIds = new Set();

    function loadProblem(prob) {
      currentProblem = prob;
      const all = prob.pseudocode.steps.map((s) => ({
        ...s,
        chosenExpr: s.choices ? s.choices[0] : s.expr
      }));
      if (prob.pseudocode.distractor) {
        all.push({
          ...prob.pseudocode.distractor,
          isDistractor: true,
          chosenExpr: prob.pseudocode.distractor.expr
        });
      }
      // Randomize choices order for choice lines so first option isn't always the answer
      all.forEach((line) => {
        if (line.choices) {
          line.shuffledChoices = shuffle(line.choices);
          line.chosenExpr = ''; // force student to pick!
        }
      });
      bankLines = shuffle(all);
      builtLines = [];
      render();
    }

    function addLine(id) {
      const idx = bankLines.findIndex((l) => l.id === id);
      if (idx === -1) return;
      const [item] = bankLines.splice(idx, 1);
      builtLines.push(item);
      render();
    }

    function removeLine(id) {
      const idx = builtLines.findIndex((l) => l.id === id);
      if (idx === -1) return;
      const [item] = builtLines.splice(idx, 1);
      bankLines.push(item);
      render();
    }

    function moveLine(idx, dir) {
      const target = idx + dir;
      if (target < 0 || target >= builtLines.length) return;
      const tmp = builtLines[idx];
      builtLines[idx] = builtLines[target];
      builtLines[target] = tmp;
      render();
    }

    function render() {
      container.innerHTML = `
        <div class="lab-card t12-card">
          <div class="lab-header t12-header-row">
            <div>
              <span class="lab-badge">📝 Activity 1.2C • Pseudocode Builder</span>
              <h3>Structured Plain-Language Algorithm Builder</h3>
            </div>
            <span class="t12-solved-badge">Solved: ${solvedIds.size}/${PROBLEMS.length}</span>
          </div>

          <div class="lab-instructions">
            <div class="lab-instructions-title">🎯 Activity Instructions: Assemble Your Pseudocode</div>
            <ol>
              <li>Click/tap or drag statements from the <strong>Statement Bank</strong> into the <strong>Pseudocode Workspace</strong> in exact logical order (<code>START</code> &rarr; <code>END</code>).</li>
              <li>Use <strong>▲ / ▼</strong> to adjust order, and select the correct engineering formula/condition inside any <strong>dropdown slot</strong>.</li>
              <li>Leave the <strong>1 incorrect distractor line</strong> in the bank, then click <strong>Check Pseudocode</strong>.</li>
            </ol>
          </div>

          ${renderProblemSelectorHtml('pc', currentProblem.id)}

          <div class="t12-scenario-box">
            <div class="t12-scenario-tag">${escHtml(currentProblem.category)}</div>
            <p>${escHtml(currentProblem.scenario)}</p>
          </div>

          <div class="t12-pc-grid">
            <div class="t12-pc-bank">
              <div class="t12-zone-title">📦 Statement Bank (Tap or drag to add)</div>
              <div class="t12-pc-bank-list">
                ${
                  bankLines.length
                    ? bankLines
                        .map(
                          (l) => `
                        <button type="button" class="t12-pc-chip" draggable="true" data-pc-add="${l.id}">
                          <span class="t12-kw">${escHtml(l.keyword)}</span>
                          <span>${l.choices ? '[ choose expression... ]' : escHtml(l.expr)}</span>
                        </button>`
                        )
                        .join('')
                    : '<div class="t12-empty-hint">Bank empty (Remember: 1 line is a distractor!)</div>'
                }
              </div>
            </div>

            <div class="t12-pc-workspace" id="pc-dropzone">
              <div class="t12-zone-title">💻 Your Pseudocode Algorithm (${builtLines.length} lines)</div>
              <div class="t12-pc-code-area">
                ${
                  builtLines.length
                    ? builtLines
                        .map((l, idx) => {
                          const indentPx = (l.indent || 0) * 24;
                          return `
                            <div class="t12-pc-row" style="padding-left:${10 + indentPx}px;">
                              <span class="t12-pc-lnum">${idx + 1}</span>
                              <span class="t12-pc-kw">${escHtml(l.keyword)}</span>
                              ${
                                l.shuffledChoices
                                  ? `<select class="t12-pc-expr-sel" data-pc-expr="${l.id}" aria-label="Select expression for ${escHtml(l.keyword)}">
                                      <option value="">-- select formula / condition --</option>
                                      ${l.shuffledChoices
                                        .map(
                                          (ch) =>
                                            `<option value="${escHtml(ch)}" ${ch === l.chosenExpr ? 'selected' : ''}>${escHtml(ch)}</option>`
                                        )
                                        .join('')}
                                     </select>`
                                  : `<span class="t12-pc-expr">${escHtml(l.expr)}</span>`
                              }
                              <span class="t12-pc-row-btns">
                                <button type="button" class="t12-mini-btn" data-pc-up="${idx}" ${idx === 0 ? 'disabled' : ''} title="Move Up">▲</button>
                                <button type="button" class="t12-mini-btn" data-pc-down="${idx}" ${idx === builtLines.length - 1 ? 'disabled' : ''} title="Move Down">▼</button>
                                <button type="button" class="t12-mini-btn t12-mini-del" data-pc-rm="${l.id}" title="Remove Line">✕</button>
                              </span>
                            </div>`;
                        })
                        .join('')
                    : '<div class="t12-pc-placeholder">// Tap or drag pseudocode lines from the bank to start building...</div>'
                }
              </div>
            </div>
          </div>

          <div class="t12-actions">
            <button type="button" class="t12-btn t12-btn-primary" id="pc-check-btn">✔ Check Pseudocode</button>
            <button type="button" class="t12-btn t12-btn-secondary" id="pc-reset-btn">↺ Reset</button>
            <button type="button" class="t12-btn t12-btn-hint" id="pc-solution-btn">💡 Show Model Answer</button>
            <span id="pc-sync-pill" class="t12-sync-pill"></span>
          </div>
          <div id="pc-feedback" class="t12-feedback" aria-live="polite"></div>
        </div>`;

      bindEvents();
    }

    function bindEvents() {
      const sel = container.querySelector('#pc-prob-select');
      const rnd = container.querySelector('#pc-random-btn');
      if (sel) {
        sel.addEventListener('change', () => {
          const found = PROBLEMS.find((p) => p.id === sel.value);
          if (found) loadProblem(found);
        });
      }
      if (rnd) {
        rnd.addEventListener('click', () => loadProblem(pickRandomProblem(currentProblem.id)));
      }

      container.querySelectorAll('[data-pc-add]').forEach((btn) => {
        const id = btn.getAttribute('data-pc-add');
        btn.addEventListener('click', () => addLine(id));
        btn.addEventListener('dragstart', (e) => e.dataTransfer.setData('text/plain', 'pc:' + id));
      });

      const dropzone = container.querySelector('#pc-dropzone');
      if (dropzone) {
        dropzone.addEventListener('dragover', (e) => {
          e.preventDefault();
          dropzone.classList.add('drag-over');
        });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('drag-over');
          const payload = e.dataTransfer.getData('text/plain');
          if (payload && payload.startsWith('pc:')) addLine(payload.slice(3));
        });
      }

      container.querySelectorAll('[data-pc-up]').forEach((btn) => {
        btn.addEventListener('click', () => moveLine(Number(btn.getAttribute('data-pc-up')), -1));
      });
      container.querySelectorAll('[data-pc-down]').forEach((btn) => {
        btn.addEventListener('click', () => moveLine(Number(btn.getAttribute('data-pc-down')), 1));
      });
      container.querySelectorAll('[data-pc-rm]').forEach((btn) => {
        btn.addEventListener('click', () => removeLine(btn.getAttribute('data-pc-rm')));
      });
      container.querySelectorAll('[data-pc-expr]').forEach((selEl) => {
        const id = selEl.getAttribute('data-pc-expr');
        selEl.addEventListener('change', () => {
          const line = builtLines.find((l) => l.id === id);
          if (line) line.chosenExpr = selEl.value;
        });
      });

      container.querySelector('#pc-reset-btn').addEventListener('click', () => loadProblem(currentProblem));
      container.querySelector('#pc-solution-btn').addEventListener('click', () => {
        builtLines = currentProblem.pseudocode.steps.map((s) => ({
          ...s,
          shuffledChoices: s.choices ? s.choices.slice() : undefined,
          chosenExpr: s.expr
        }));
        bankLines = currentProblem.pseudocode.distractor
          ? [{ ...currentProblem.pseudocode.distractor, isDistractor: true, chosenExpr: currentProblem.pseudocode.distractor.expr }]
          : [];
        render();
        const fb = container.querySelector('#pc-feedback');
        fb.className = 't12-feedback info';
        fb.innerHTML = '<strong>💡 Model Pseudocode Loaded:</strong> Notice the clear sequence, indentation inside selection blocks, and exact engineering formula.';
      });

      container.querySelector('#pc-check-btn').addEventListener('click', () => {
        const fb = container.querySelector('#pc-feedback');
        const syncEl = container.querySelector('#pc-sync-pill');
        const exp = currentProblem.pseudocode.steps;
        const issues = [];
        let matched = 0;

        const hasDistractor = builtLines.some((l) => l.isDistractor);
        if (hasDistractor) {
          issues.push('<li>You included the <strong>distractor statement</strong>. Remove it back to the Statement Bank.</li>');
        }
        if (builtLines.length !== exp.length) {
          issues.push(`<li>Expected <strong>${exp.length} pseudocode lines</strong>, but your workspace has <strong>${builtLines.length}</strong>.</li>`);
        }

        const len = Math.min(builtLines.length, exp.length);
        for (let i = 0; i < len; i++) {
          const got = builtLines[i];
          const want = exp[i];
          if (got.id !== want.id) {
            issues.push(`<li><strong>Line ${i + 1}:</strong> Expected <code>${escHtml(want.keyword)} ${escHtml(want.expr)}</code>.</li>`);
          } else if (want.choices && got.chosenExpr !== want.expr) {
            issues.push(`<li><strong>Line ${i + 1} (${escHtml(want.keyword)}):</strong> Check your selected formula/condition, which is currently <code>${escHtml(got.chosenExpr || '(blank)')}</code>.</li>`);
          } else {
            matched++;
          }
        }

        const pct = Math.round((matched / exp.length) * 100);
        const passed = !hasDistractor && builtLines.length === exp.length && matched === exp.length;

        if (passed) {
          solvedIds.add(currentProblem.id);
          const badge = container.querySelector('.t12-solved-badge');
          if (badge) badge.textContent = `Solved: ${solvedIds.size}/${PROBLEMS.length}`;
          fb.className = 't12-feedback pass';
          fb.innerHTML = `<strong>✅ Pseudocode Verified! ${matched}/${exp.length} (${pct}%)</strong>. Your clean, unambiguous algorithm is ready to translate into C code!`;
        } else {
          fb.className = 't12-feedback fail';
          fb.innerHTML = `<strong>⚠️ Score: ${matched}/${exp.length} lines correct (${pct}%)</strong><ul>${issues.join('')}</ul>`;
        }

        logActivityToTracker(
          'Topic 1.2 Pseudocode Builder',
          `${matched}/${exp.length} (${pct}%)`,
          `${currentProblem.title}: ${passed ? 'Passed' : 'Attempted'}`,
          syncEl
        );
      });
    }

    loadProblem(PROBLEMS[0]);
  }

  /* =========================================================================
     MOUNT ALL 3 BUILDERS INSIDE TOPIC 1.2
     ========================================================================= */
  function initAll() {
    const host = document.querySelector('[data-djj-t12-builders]');
    if (!host) return;

    host.innerHTML = `
      <div class="t12-studio-wrap">
        <div class="t12-studio-banner">
          <div class="t12-studio-kicker">Interactive Problem-Solving Studio • Topic 1.2</div>
          <h4>Hands-On Engineering Design Builders (IPO &bull; ANSI Flowchart &bull; Pseudocode)</h4>
          <p>Practice designing engineering algorithms before coding in C. Each builder includes a randomized engineering problem bank, instant step-by-step diagnostics, and automatic progress logging to <strong>DJMTracker</strong>.</p>
          <div class="t12-tab-bar" role="tablist" aria-label="Topic 1.2 Interactive Builders">
            <button type="button" class="t12-tab active" role="tab" aria-selected="true" data-t12-tab="ipo">🧩 1.2A IPO Chart Builder</button>
            <button type="button" class="t12-tab" role="tab" aria-selected="false" data-t12-tab="fc">🔷 1.2B Flowchart Builder</button>
            <button type="button" class="t12-tab" role="tab" aria-selected="false" data-t12-tab="pc">📝 1.2C Pseudocode Builder</button>
          </div>
        </div>
        <div class="t12-panel active" id="t12-panel-ipo" role="tabpanel"></div>
        <div class="t12-panel" id="t12-panel-fc" role="tabpanel"></div>
        <div class="t12-panel" id="t12-panel-pc" role="tabpanel"></div>
      </div>`;

    const tabs = host.querySelectorAll('.t12-tab');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-t12-tab');
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        host.querySelectorAll('.t12-panel').forEach((p) => {
          p.classList.toggle('active', p.id === 't12-panel-' + key);
        });
      });
    });

    initIpoBuilder(host.querySelector('#t12-panel-ipo'));
    initFlowchartBuilder(host.querySelector('#t12-panel-fc'));
    initPseudocodeBuilder(host.querySelector('#t12-panel-pc'));
  }

  document.addEventListener('DOMContentLoaded', initAll);
})();
