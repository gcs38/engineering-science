/* ============================================================
   ESS ANSWER TOOLS (course notes pages)
   1. Every "Download my answers (PDF)" file also carries a hidden
      copy of the pupil's answers. "Load my answers" reads that PDF
      back on any device and restores the answers.
   2. Once the topic's answers password is entered, a "Show answer"
      button appears under each task, revealing the model answer.
   Loaded automatically by site.js on course-notes pages.
   Switch a topic on by adding its folder to ENABLED below.
   ============================================================ */
(function () {
  var ENABLED = ['n5/contexts/systems-approach', 'n5/contexts/energy-efficiency', 'n5/contexts/roles-disciplines', 'n5/contexts/impacts',
                 'n5/electronics/analogue', 'n5/electronics/digital', 'n5/electronics/control',
                 'n5/mechanisms/drive-systems', 'n5/mechanisms/pneumatics', 'n5/mechanisms/structures-forces', 'n5/mechanisms/materials',
                 'higher/electronics/analogue', 'higher/electronics/digital',
                 'higher/mechanisms/structures-forces', 'higher/electronics/control', 'higher/contexts/systems-approach', 'higher/contexts/energy-efficiency', 'higher/contexts/roles-impacts', 'higher/mechanisms/drive-systems', 'higher/mechanisms/pneumatics', 'higher/mechanisms/materials',
                 // Advanced Higher trial pages
                 'ah/trial/project-management', 'ah/trial/systems-energy', 'ah/trial/nodal-analysis', 'ah/trial/transistor-biasing', 'ah/trial/op-amps-oscillators', 'ah/trial/adc-dac', 'ah/trial/programmable-control', 'ah/trial/power-generation', 'ah/trial/drive-systems', 'ah/trial/shear-bending', 'ah/trial/bending-stress'];

  var m = location.pathname.match(/(n5|higher|ah)\/[a-z-]+\/[a-z-]+(?=\/course-notes\.html$)/);
  if (!m || ENABLED.indexOf(m[0]) < 0) return;
  // National 5 topics keep their plain names (e.g. 'analogue') so saved answers are untouched.
  // Higher and Advanced Higher topics get the level in front (e.g. 'higher-analogue') so they
  // never share saved answers, outcome ticks or passwords with National 5.
  var LEVEL = m[0].split('/')[0];
  var TOPIC = (LEVEL === 'n5' ? '' : LEVEL + '-') + m[0].split('/').pop();
  // Learning-outcome ticks are saved per topic (e.g. 'lo-pneumatics-3'), so ticking an
  // outcome in one topic no longer ticks the same-numbered outcome in every other topic.
  var LO_KEY = 'lo-' + TOPIC + '-';
  var PREFIX = 'ess_answers_';
  var MARK = 'ESSDATA1:', END = ':ESSEND';
  var PW_KEY = 'ess-answers-pw-' + TOPIC;

  // ── styles ──
  var css = document.createElement('style');
  css.textContent = [
    '.ess-tools{background:#f0fdfa;border:1px solid #99f6e4;border-radius:10px;padding:14px 16px;margin:0 0 26px;font-size:13.5px;line-height:1.5;color:#134e4a;}',
    '.ess-tools h3{font-size:14px;margin:0 0 8px;color:#0f766e;}',
    '.ess-tools-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;padding:6px 0;}',
    '.ess-tools-row + .ess-tools-row{border-top:1px dashed #99f6e4;}',
    '.ess-tools-row[hidden]{display:none;}',
    '.ess-tools-row span.t{flex:1 1 260px;}',
    '.ess-tbtn{font-family:inherit;font-size:12.5px;font-weight:600;padding:7px 12px;border-radius:8px;border:1px solid #0f766e;background:#fff;color:#0f766e;cursor:pointer;white-space:nowrap;}',
    '.ess-tbtn.primary{background:#0f766e;color:#fff;}',
    '.ess-tbtn:disabled{opacity:.6;cursor:wait;}',
    '.ess-pw{font-family:inherit;font-size:13px;padding:7px 10px;border:1px solid #99f6e4;border-radius:8px;width:150px;}',
    '.ess-msg{font-size:12px;width:100%;}',
    '.ess-msg.err{color:#b91c1c;}',
    '.ess-reveal{margin:6px 0 12px;}',
    '.ess-reveal-btn{font-family:inherit;font-size:12px;font-weight:600;padding:5px 11px;border-radius:7px;border:1px solid #0f766e;background:#fff;color:#0f766e;cursor:pointer;}',
    '.ess-model{display:none;margin-top:8px;padding:10px 14px;border-left:4px solid #0f766e;background:#f0fdfa;border-radius:6px;font-size:13.5px;line-height:1.6;color:#0f172a;}',
    '.ess-model.open{display:block;}',
    '.ess-model-h{font-size:11px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;color:#0f766e;margin-bottom:6px;}',
    '.ess-model-q{font-size:12px;font-weight:600;color:#475569;margin:8px 0 3px;}',
    '.ess-model p{margin:0 0 6px;} .ess-model ol,.ess-model ul{margin:0 0 6px 20px;}',
    '.ess-model .ans-diagram{width:100%;max-width:640px;height:auto;display:block;margin:6px 0;background:#fff;}',
    '.ess-model .ans-note{font-size:12px;color:#64748b;font-style:italic;}',
    '.ess-model .ans-calc{padding:6px 10px;background:#fff;border-left:3px solid #2dd4bf;border-radius:4px;margin:2px 0 6px;}',
    '.ess-model .ans-final{font-weight:700;color:#085041;}',
    '.ess-model table{border-collapse:collapse;font-size:12.5px;width:100%;}',
    '.ess-model th,.ess-model td{border:1px solid #cbd5e1;padding:5px 8px;text-align:left;vertical-align:top;}',
    '.ess-model th{background:#e1f5ee;}',
    '.ess-model .ob{text-decoration:overline;}',
    '@media print{.ess-tools,.ess-reveal{display:none!important;}}'
  ].join('\n');
  document.head.appendChild(css);

  // ── helpers ──
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function boxes() { return [].slice.call(document.querySelectorAll('[contenteditable="true"][data-key]')); }
  function toB64(str) { return btoa(unescape(encodeURIComponent(str))); }
  function fromB64(b) { return decodeURIComponent(escape(atob(b))); }
  function b64bytes(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function nameKey() {
    if (typeof NAME_KEY !== 'undefined') return NAME_KEY;
    if (typeof PUPIL_NAME_KEY !== 'undefined') return PUPIL_NAME_KEY;
    if (typeof SF_NAME_KEY !== 'undefined') return SF_NAME_KEY;
    return null;
  }
  function pageKeys() {
    var seen = {}, out = [];
    document.querySelectorAll('[data-key]').forEach(function (el) { var k = el.dataset.key; if (k && !seen[k]) { seen[k] = 1; out.push(k); } });
    return out;
  }

  // ════════ 1. answers travel inside the downloaded PDF ════════
  function snapshot() {
    var answers = {};
    pageKeys().forEach(function (k) {
      var el = document.querySelector('[contenteditable="true"][data-key="' + k + '"]'), v = '';
      if (el) v = el.innerHTML;
      if (!v || !v.replace(/<br\s*\/?>|&nbsp;|\s/g, '')) { try { v = localStorage.getItem(PREFIX + k) || ''; } catch (e) { v = ''; } }
      if (v && v.replace(/<br\s*\/?>|&nbsp;|\s/g, '')) answers[k] = v;
    });
    var nk = nameKey(), name = '';
    try { name = nk ? (localStorage.getItem(nk) || '') : ''; } catch (e) {}
    return { v: 1, topic: TOPIC, saved: new Date().toISOString(), name: name, answers: answers };
  }
  // Every PDF the page makes gets a hidden copy of the answers (wraps the PDF library's save).
  function patchPdf() {
    var lib = window.jspdf;
    if (!lib || !lib.jsPDF || lib.jsPDF._ess) return !!(lib && lib.jsPDF && lib.jsPDF._ess);
    var Orig = lib.jsPDF;
    var Wrapped = function () {
      var doc = new (Function.prototype.bind.apply(Orig, [null].concat([].slice.call(arguments))))();
      var save = doc.save;
      doc.save = function () {
        try { doc.setProperties({ title: 'Engineering Science Scotland — my answers', subject: 'ESS answers (' + TOPIC + ')',
                                  keywords: MARK + toB64(JSON.stringify(snapshot())) + END }); } catch (e) {}
        return save.apply(doc, arguments);
      };
      return doc;
    };
    for (var k in Orig) { try { Wrapped[k] = Orig[k]; } catch (e) {} }
    Wrapped.API = Orig.API; Wrapped.prototype = Orig.prototype; Wrapped._ess = true;
    lib.jsPDF = Wrapped;
    return true;
  }
  if (!patchPdf()) { var tries = 0, t = setInterval(function () { if (patchPdf() || ++tries > 40) clearInterval(t); }, 250); }

  function loadFromFile(file, msgEl) {
    var r = new FileReader();
    r.onload = function () {
      var bytes = new Uint8Array(r.result), text = '';
      for (var i = 0; i < bytes.length; i += 65536) text += String.fromCharCode.apply(null, bytes.subarray(i, i + 65536));
      var a = text.indexOf(MARK), z = a >= 0 ? text.indexOf(END, a) : -1;
      if (a < 0 || z < 0) { say(msgEl, 'This file doesn’t contain saved answers. Choose a PDF made with a “Download my answers” button in these notes.', true); return; }
      var data;
      try { data = JSON.parse(fromB64(text.slice(a + MARK.length, z))); } catch (e) { say(msgEl, 'Sorry, the answers in this file could not be read.', true); return; }
      if (data.topic !== TOPIC) { say(msgEl, 'This PDF holds answers for a different topic (' + data.topic.replace(/-/g, ' ') + '). Open that topic’s notes to load it.', true); return; }
      var keys = Object.keys(data.answers || {});
      var when = new Date(data.saved).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
      if (!keys.length) { say(msgEl, 'This PDF was saved before any answers had been typed.', true); return; }
      if (!confirm('Load ' + keys.length + ' answer' + (keys.length > 1 ? 's' : '') + ' saved on ' + when + (data.name ? ' by ' + data.name : '') +
                   '?\n\nAny answers to the same questions on this device will be replaced.')) return;
      var n = 0;
      keys.forEach(function (k) { try { localStorage.setItem(PREFIX + k, data.answers[k]); n++; } catch (e) {} });
      var nk = nameKey();
      if (nk && data.name) { try { localStorage.setItem(nk, data.name); } catch (e) {} }
      try { sessionStorage.setItem('ess-loaded-msg', '✅ ' + n + ' answer' + (n === 1 ? '' : 's') + ' loaded and saved on this device.'); } catch (e) {}
      location.reload();
    };
    r.readAsArrayBuffer(file);
  }
  function say(el, text, err) { el.textContent = text; el.className = 'ess-msg' + (err ? ' err' : ''); }

  // ════════ 2. model answers revealed in place ════════
  var answersDoc = null;
  async function unlock(pw) {
    var html = await (await fetch('answers.html', { cache: 'no-cache' })).text();
    var mm = html.match(/var ESS_ANSWERS = (\{.*?\});/);
    if (!mm) throw new Error('nodata');
    var p = JSON.parse(mm[1]);
    var base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
    var key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64bytes(p.s), iterations: p.it, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    var plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64bytes(p.i) }, key, b64bytes(p.c));
    answersDoc = new DOMParser().parseFromString('<div id="r">' + new TextDecoder().decode(plain) + '</div>', 'text/html');
  }

  function modelFor(keys) {
    var els = keys.map(function (k) { return answersDoc.querySelector('[data-key="' + k + '"]'); }).filter(Boolean);
    if (!els.length) return '';
    var tbl = els[0].closest('table');
    if (tbl && els.every(function (e) { return e.closest('table') === tbl; })) {
      // only the rows that hold these answers (plus the header row)
      var t = tbl.cloneNode(true);
      [].slice.call(t.rows).forEach(function (row, i) {
        if (i === 0 && row.querySelector('th')) return;
        if (!keys.some(function (k) { return row.querySelector('[data-key="' + k + '"]'); })) row.remove();
      });
      var wrap = tbl.closest('.ans-table-wrap') || tbl, intro = wrap.previousElementSibling, note = wrap.nextElementSibling;
      return (intro && intro.classList.contains('ans-q') ? '<div class="ess-model-q">' + intro.innerHTML + '</div>' : '') + t.outerHTML +
             (note && note.classList.contains('ans-note') ? note.outerHTML : '');
    }
    if (els.length === 1) { var a = els[0].querySelector('.ans-a'); return a ? a.innerHTML : els[0].innerHTML; }
    return els.map(function (e) {
      var q = e.querySelector('.ans-q'), a = e.querySelector('.ans-a');
      return (q && q.textContent.trim() ? '<div class="ess-model-q">' + esc(q.textContent) + '</div>' : '') + (a ? a.innerHTML : e.innerHTML);
    }).join('');
  }
  function anchorFor(el) {
    var item = el.closest('.task-item'), a = el;
    if (item) { while (a.parentElement && a.parentElement !== item) a = a.parentElement; return a; }
    var svg = el.closest('svg'); if (svg) a = svg;
    var tbl = a.closest('table'); if (tbl) a = tbl.closest('.table-wrap, .data-table-wrap') || tbl;
    return a;
  }

  function addRevealButtons() {
    document.querySelectorAll('.ess-reveal').forEach(function (e) { e.remove(); });
    var groups = [], byAnchor = new Map();
    document.querySelectorAll('[data-key]').forEach(function (b) {
      var k = b.dataset.key;
      if (!k || !answersDoc.querySelector('[data-key="' + k + '"]') || b.closest('.ess-tools, .ess-reveal')) return;
      var a = anchorFor(b);
      if (!byAnchor.has(a)) { var g = { anchor: a, keys: [], boxes: [] }; byAnchor.set(a, g); groups.push(g); }
      var g2 = byAnchor.get(a); if (g2.keys.indexOf(k) < 0) { g2.keys.push(k); g2.boxes.push(b); }
    });
    groups.forEach(function (g) {
      var html = modelFor(g.keys);
      if (!html) return;
      var w = document.createElement('div'); w.className = 'ess-reveal';
      w.innerHTML = '<button type="button" class="ess-reveal-btn">&#x1F441;&#xFE0F; Show answer</button>' +
                    '<div class="ess-model"><div class="ess-model-h">Model answer</div>' + html + '</div>';
      var btn = w.querySelector('button'), box = w.querySelector('.ess-model');
      btn.addEventListener('click', function () {
        var open = box.classList.contains('open');
        if (!open) {
          var tried = g.boxes.some(function (b) { return (b.innerText || '').trim() || b.querySelector('img'); });
          if (!tried && !document.body.classList.contains('ess-show-all') && !confirm('You haven’t answered this yet. Show the answer anyway?')) return;
        }
        box.classList.toggle('open', !open);
        btn.innerHTML = open ? '&#x1F441;&#xFE0F; Show answer' : '&#x1F648; Hide answer';
      });
      g.anchor.parentNode.insertBefore(w, g.anchor.nextSibling);
    });
  }
  function setAll(open) {
    document.querySelectorAll('.ess-reveal').forEach(function (w) {
      w.querySelector('.ess-model').classList.toggle('open', open);
      w.querySelector('button').innerHTML = open ? '&#x1F648; Hide answer' : '&#x1F441;&#xFE0F; Show answer';
    });
  }

  // ════════ 3. learning outcomes (collapsible box at the top of the notes) ════════
  var OUTCOMES = {"systems-approach": {"title": "The Systems Approach", "items": [["I can describe a system in terms of its inputs, process and outputs, and draw a universal system diagram.", "section-1", 0], ["I can identify wanted and unwanted outputs of a system.", "section-1", 0], ["I can draw a sub-system diagram, showing the system boundary, input devices, control unit, output drivers and output devices.", "section-2", 0], ["I can explain the purpose of the system boundary.", "section-2", 0], ["I can describe the function of input, process (control) and output sub-systems, including output drivers.", "section-2", 0], ["I can describe the difference between open-loop and closed-loop control.", "section-3", 0], ["I can explain how feedback is used in a closed-loop system to keep the output at a set level.", "section-3", 0], ["I can identify whether everyday systems use open-loop or closed-loop control.", "section-3", 0], ["I can describe, using the correct terms, how the sub-systems of a product work together.", "section-4", 0], ["I can apply the systems approach to analyse and design a system from a specification.", "section-6", 0]]}, "energy-efficiency": {"title": "Energy and Efficiency", "items": [["I can identify forms of energy (potential, kinetic, electrical, heat, light, sound, strain) in everyday systems.", "section-1", 0], ["I can describe the energy changes that take place in a system, including energy lost (wasted).", "section-1", 0], ["I can calculate work done using E<sub>w</sub> = Fd.", "section-2", 0], ["I can calculate potential energy using E<sub>p</sub> = mgh.", "section-3", 0], ["I can calculate kinetic energy using E<sub>k</sub> = ½mv².", "section-4", 0], ["I can calculate electrical energy using E<sub>e</sub> = VIt.", "section-5", 0], ["I can calculate heat energy using E<sub>h</sub> = cmΔT.", "section-6", 0], ["I can complete an energy audit for a system, showing the energy in, useful energy out and energy lost.", "section-7", 0], ["I can calculate efficiency, and rearrange the formula to find input or output energy or power.", "section-8", 0], ["I can calculate power using P = E/t.", "section-9", 0], ["I can describe how renewable energy sources work, and explain their limitations.", "section-10", 0], ["I can explain why a mix of energy sources is needed to give a reliable supply.", "section-10", 1]]}, "roles-disciplines": {"title": "Engineering Roles and Disciplines", "items": [["I can describe what engineers do and why engineering matters to society.", "section-1", 0], ["I can describe the work of civil, structural, mechanical, electrical, electronic, chemical and environmental engineers.", "section-2", 0], ["I can give examples of projects that each branch of engineering works on.", "section-2", 0], ["I can identify the branch of engineering responsible for a given task in a project.", "section-3", 0], ["I can explain how engineers from different disciplines work together on a large project.", "section-3", 0], ["I can describe the roles of engineers at each stage of a project: designing, implementing, testing and operating.", "section-4", 0], ["I can explain why engineers follow a code of conduct, and name a professional engineering body.", "section-4", 0], ["I can describe the qualifications and career paths that lead to a job in engineering.", "section-5", 1], ["I can describe specific roles that engineers would carry out in a given context.", "section-6", 0]]}, "impacts": {"title": "Impacts of Engineering", "items": [["I can describe positive and negative social impacts of engineering projects.", "section-2", 0], ["I can describe positive and negative economic impacts of engineering projects.", "section-3", 0], ["I can describe positive and negative environmental impacts of engineering projects.", "section-4", 0], ["I can classify an impact as social, economic or environmental.", "section-1", 0], ["I can explain what is meant by sustainable engineering, and give examples.", "section-4", 0], ["I can explain the causes and effects of climate change.", "section-5", 0], ["I can describe how engineering solutions can help to tackle climate change.", "section-5", 0], ["I can explain the possible impacts of an emerging technology.", "section-6", 0], ["I can evaluate an engineering project by weighing up its positive and negative impacts.", "section-7", 0]]}, "analogue": {"title": "Analogue Electronics", "items": [["I can describe current, voltage and resistance, and state their units.", "section-1", 0], ["I can recognise and draw the symbols for common electronic components.", "section-2", 0], ["I can use Ohm's law (V = IR) to calculate voltage, current or resistance.", "section-3", 0], ["I can calculate total resistance, current and voltages in series circuits.", "section-4", 0], ["I can calculate total resistance and branch currents in parallel circuits.", "section-6", 0], ["I can carry out calculations on circuits with series and parallel parts combined.", "section-7", 0], ["I can read the resistance of an LDR or thermistor from a graph.", "section-8", 0], ["I can calculate V<sub>out</sub> from a voltage divider.", "section-8", 0], ["I can explain how a voltage divider with an LDR or thermistor works as a light, dark, hot or cold sensor.", "section-8", 0], ["I can describe how a transistor acts as a switch, including the switching voltage (about 0.7 V).", "section-9", 0], ["I can explain why a relay is used to switch high-voltage or high-current devices.", "section-10", 0], ["I can explain why a diode is needed to protect a transistor when switching a motor, relay or solenoid.", "section-10", 0]]}, "digital": {"title": "Digital Electronics", "items": [["I can describe the difference between analogue and digital signals, and give examples of each.", "section-1", 0], ["I can recognise and draw the symbols for AND, OR and NOT gates, and complete their truth tables.", "section-2", 0], ["I can choose the correct logic gate for a given situation.", "section-2", 0], ["I can complete truth tables for combinational logic circuits, including intermediate outputs.", "section-3", 0], ["I can write a Boolean expression for a logic circuit.", "section-4", 0], ["I can draw a logic circuit from a Boolean expression.", "section-4", 0], ["I can write a Boolean expression from a truth table.", "section-5", 0], ["I can design a logic circuit from a written specification.", "section-6", 0], ["I can identify the logic gate ICs needed for a circuit, and state why the power pins must be connected.", "section-7", 0], ["I can apply logic gates to solve real-world control problems.", "section-8", 0]]}, "control": {"title": "Control Systems", "items": [["I can describe what a microcontroller is, and explain the advantages of microcontroller-based control systems over hard-wired circuits.", "section-2", 0], ["I can identify input and output devices used with a microcontroller, and describe the difference between digital and analogue inputs.", "section-8", 0], ["I can recognise and use the correct flowchart symbols: start/stop, input/output, process and decision.", "section-3", 0], ["I can draw a flowchart from a specification, switching outputs on and off and including time delays with units.", "section-4", 0], ["I can use a continuous loop to make a sequence repeat.", "section-4", 0], ["I can use decision boxes to respond to inputs, including waiting for a switch to be pressed.", "section-5", 0], ["I can use decision boxes to give AND and OR control.", "section-5", 0], ["I can use a counter (finite loop) to repeat part of a sequence a set number of times.", "section-6", 0], ["I can read a flowchart, describe what it does, and find and correct errors in it.", "section-7", 0], ["I can use a pin table to identify the input and output pin numbers in a flowchart.", "section-8", 0], ["I can describe how a flowchart is turned into program code.", "section-9", 0], ["I can explain why an output driver is needed between a microcontroller and devices such as motors.", "section-9b", 0]]}, "drive-systems": {"title": "Drive Systems", "items": [["I can identify rotary, linear, reciprocating and oscillating motion.", "section-1", 0], ["I can describe how simple gear trains change speed and direction of rotation.", "section-2", 0], ["I can calculate velocity ratio and output speed for a simple gear train.", "section-3", 0], ["I can explain the purpose of an idler gear.", "section-4", 0], ["I can calculate velocity ratio and output speed for a compound gear train.", "section-5", 0], ["I can explain why a compound gear train is used for a large change in speed.", "section-5", 0], ["I can describe how a worm and wheel works.", "section-6", 1], ["I can calculate velocity ratio and speeds for belt and chain drives.", "section-7", 1], ["I can describe how cams, cranks and sliders, and racks and pinions convert motion.", "section-9", 1]]}, "pneumatics": {"title": "Pneumatics", "items": [["I can describe the advantages and disadvantages of pneumatic systems, and the main safety rules.", "section-1", 0], ["I can recognise and draw the symbols for pneumatic components.", "section-2", 0], ["I can describe how a 3/2 valve works, including the functions of ports 1, 2 and 3.", "section-2", 0], ["I can describe how a single-acting cylinder (SAC) is controlled by a 3/2 valve.", "section-2", 0], ["I can design circuits using a T-piece, AND control (valves in series) and OR control (a shuttle valve).", "section-3", 0], ["I can explain how a uni-directional restrictor controls the speed of a cylinder.", "section-6", 0], ["I can describe how an air bleed circuit works.", "section-7", 0], ["I can describe how a double-acting cylinder (DAC) is controlled by a 5/2 valve.", "section-8", 0], ["I can describe the operation of semi-automatic and fully automatic circuits.", "section-9", 0], ["I can explain how a reservoir and restrictor create a time delay.", "section-11", 0], ["I can describe the difference between pilot-operated and solenoid-operated valves.", "section-12", 0], ["I can calculate pressure, force and area, including the instroke force of a double-acting cylinder.", "section-13", 0]]}, "structures-forces": {"title": "Structures and Forces", "items": [["I can identify tension, compression, bending, shear and torsion, and give examples of each.", "section-1", 0], ["I can draw a free-body diagram showing the forces acting on a structure.", "section-2", 0], ["I can identify the fulcrum, load and effort in a lever.", "section-3", 1], ["I can state the principle of moments, and calculate moments and torque.", "section-4", 0], ["I can calculate an unknown force or distance using the principle of moments.", "section-4", 0], ["I can calculate the reaction forces at the supports of a beam.", "section-5", 0], ["I can state the conditions for a structure to be in equilibrium.", "section-6", 0], ["I can find the size and direction of an unknown force using a scale drawing (triangle of forces).", "section-6", 0]]}, "materials": {"title": "Materials", "items": [["I can classify materials as metals, polymers, ceramics or composites.", "section-1", 1], ["I can describe the material properties strength, ductility, conductivity and corrosion resistance.", "section-2", 0], ["I can select a suitable material for a product and justify my choice using its properties.", "section-3", 0], ["I can calculate stress using σ = F/A, including finding the area of a circular cross-section.", "section-4", 0], ["I can rearrange the stress formula to find force or area.", "section-4", 0], ["I can calculate strain using ε = Δl/l, including changing units.", "section-5", 0], ["I can rearrange the strain formula to find the change in length or the original length.", "section-5", 0], ["I can use stress and strain calculations to decide whether a design meets its specification.", "section-6", 0]]}, "higher-analogue": {"title": "Higher Analogue Electronics", "items": [["I can explain how a variable resistor, an LDR and a thermistor are used in a voltage divider, and calculate V<sub>out</sub>.", "section-1", 0], ["I can read sensor characteristic graphs and use them to design a voltage divider to meet a specification.", "section-2", 0], ["I can describe the function and purpose of a BJT, and calculate its current gain h<sub>FE</sub>.", "section-3", 0], ["I can design a BJT circuit as a current amplifier, including choosing the base resistor.", "section-3", 0], ["I can calculate base current when the base is driven through a base resistor.", "section-4", 0], ["I can calculate base current when a sensor divider drives the base directly, using I<sub>B</sub> = I<sub>1</sub> &minus; I<sub>2</sub>.", "section-4", 0], ["I can calculate collector current, the minimum h<sub>FE</sub> for saturation and the power dissipated in a transistor.", "section-4", 0], ["I can describe the function and purpose of an n-channel enhancement mode MOSFET.", "section-5", 0], ["I can design a MOSFET circuit as a voltage-operated switch, including its on-resistance.", "section-5", 0], ["I can compare BJTs and MOSFETs and justify which to use in a given application.", "section-6", 0], ["I can calculate an op-amp&rsquo;s saturation voltage from the percentage of its supply.", "section-7", 0], ["I can calculate the output of inverting amplifiers, including two stages, and find gain from input and output readings.", "section-8", 0], ["I can calculate the output of a non-inverting amplifier, and choose resistors for a required gain.", "section-9", 0], ["I can describe the purpose of a voltage follower.", "section-10", 0], ["I can explain how a comparator gives two-state control and find its switching point using the balance method.", "section-11", 0], ["I can calculate the base current, collector current and power when a comparator drives a transistor.", "section-11", 0], ["I can calculate the reference voltages of a window comparator and describe how it operates.", "section-11", 0], ["I can calculate the output of a difference amplifier, and the input at which it saturates, and explain proportional control.", "section-12", 0], ["I can calculate the output of a summing amplifier.", "section-13", 0], ["I can choose a suitable op-amp configuration for a given application.", "section-14", 0], ["I can design, build, test and evaluate an analogue control circuit to meet a specification.", "section-15", 0]]}, "higher-structures-forces": {"title": "Higher Structures and Forces", "items": [["I can describe frames and beams, and calculate the weight of a load using W = mg.", "section-1", 0], ["I can draw free-body diagrams of nodes and structures.", "section-1", 0], ["I can resolve a vector force into horizontal and vertical components, whether its angle is given from the horizontal or the vertical.", "section-2", 0], ["I can calculate the magnitude and direction of a force from its components.", "section-2", 0], ["I can state the conditions for equilibrium, and explain why &Sigma;M is not needed for concurrent forces.", "section-3", 0], ["I can calculate the resultant of a set of concurrent forces, and the force needed to maintain equilibrium (the equilibrant).", "section-3", 0], ["I can apply &Sigma;F<sub>H</sub> = 0 and &Sigma;F<sub>V</sub> = 0 to find unknown forces at a point in equilibrium.", "section-4", 0], ["I can describe simple, hinge and roller supports and the reactions each can provide.", "section-5", 0], ["I can apply the principle of moments to beams, including forces at an angle.", "section-5", 0], ["I can calculate beam reactions, including the magnitude and direction of a hinge reaction when loads are angled.", "section-5", 0], ["I can calculate beam reactions with full and partial uniformly distributed loads.", "section-6", 0], ["I can calculate the reactions of a frame by taking moments.", "section-7", 0], ["I can explain the difference between struts and ties.", "section-8", 0], ["I can use nodal analysis to calculate the magnitude and nature of the forces in the members of a frame.", "section-8", 0], ["I can check my structural calculations using simulation software.", "section-8", 0], ["I can use substitution in simultaneous equations to find two unknown forces at a node.", "section-9", 0], ["I can design, simulate, test and evaluate a structure to meet a specification.", "section-10", 1]]}, "higher-digital": {"title": "Higher Digital Electronics", "items": [["I can explain the difference between analogue and digital signals, and what logic 1 and logic 0 mean.", "section-1", 0], ["I can describe the operation of AND, OR, NOT, NAND, NOR and EOR gates, with their symbols, truth tables and Boolean expressions.", "section-2", 0], ["I can work with gates that have up to four inputs, and know how many rows a truth table needs.", "section-2", 0], ["I can write Boolean expressions correctly, using bars and brackets in the right places.", "section-3", 0], ["I can complete truth tables for combinational logic circuits, including columns for intermediate points.", "section-4", 0], ["I can write the Boolean expression for a logic diagram.", "section-4", 0], ["I can develop a Boolean expression from a truth table.", "section-5", 0], ["I can construct truth tables, Boolean expressions and logic diagrams from a written specification.", "section-6", 0], ["I can explain why NAND equivalent circuits are used.", "section-7", 0], ["I can convert a logic circuit into its NAND equivalent and simplify it by removing double inverters.", "section-7", 0], ["I can identify common 7400-series logic ICs, and connect LEDs to logic outputs in source and sink modes.", "section-8", 0], ["I can design, simulate, test and evaluate a logic system to meet a specification.", "section-9", 0]]}, "higher-control": {"title": "Higher Programmable Control", "items": [["I can explain the advantages of a microcontroller-based system over a hard-wired circuit.", "section-1", 0], ["I can use the correct flowchart symbols, and draw infinite and finite loops.", "section-1", 0], ["I can read PBASIC or Arduino code, describe what a program does, and identify and correct faults.", "section-2", 0], ["I can design control routines that monitor up to four inputs using AND and OR arrangements of decision boxes.", "section-3", 0], ["I can draw a flowchart from a Boolean expression.", "section-3", 0], ["I can use variables and arithmetic operations to count events and make decisions.", "section-4", 0], ["I can explain why a counting system must wait for a sensor to switch off before counting again.", "section-4", 0], ["I can read, store and process an analogue input.", "section-5", 0], ["I can compare an analogue reading with fixed values, ranges and other readings to make decisions.", "section-5", 0], ["I can explain how pulse-width modulation controls the speed of a motor, using the terms mark, space and mark to space ratio.", "section-6", 0], ["I can draw PWM graphs for a given mark to space ratio, and describe how to increase or decrease speed with reference to mark and space.", "section-6", 0], ["I can describe the advantages and limitations of PWM.", "section-6", 0], ["I can design flowcharts that change the mark and space to accelerate a motor or control its speed from a sensor reading.", "section-7", 0], ["I can design, simulate, test and evaluate a programmable control system to meet a specification.", "section-9", 0]]}, "higher-systems-approach": {"title": "Higher Systems Approach", "items": [["I can draw and interpret sub-systems diagrams for complex systems with several interacting sub-systems and feedback paths.", "section-1", 0], ["I can describe open-loop control and explain its main limitation.", "section-2", 0], ["I can explain the role of the feedback sensor in a closed-loop control system.", "section-3", 0], ["I can describe how a comparator gives two-state control in a closed-loop system.", "section-4", 0], ["I can draw and complete control diagrams, including the error detector with the desired value and feedback correctly placed.", "section-5", 0], ["I can explain negative feedback and how it is used to reduce the error in a closed-loop system.", "section-5", 0], ["I can explain how lag causes overshoot, undershoot and hunting in two-state control.", "section-6", 0], ["I can describe positive feedback and explain why negative feedback is used in most control systems.", "section-6", 0], ["I can describe how a difference amplifier gives proportional control and compare it with two-state control.", "section-7", 0], ["I can calculate the output or feedback voltage of a difference amplifier used for proportional control.", "section-7", 0], ["I can sketch and describe the response of two-state and proportional control systems, including the effect of changing the gain.", "section-7", 0], ["I can analyse a complex engineering system using the systems approach.", "section-9", 0]]}, "higher-energy-efficiency": {"title": "Higher Energy and Efficiency", "items": [["I can select and use the correct formula for work done, potential, kinetic, heat and electrical energy.", "section-1", 0], ["I can calculate elastic strain energy, including from a load&ndash;extension graph, and distinguish between mass and weight.", "section-1", 0], ["I can calculate efficiency as useful energy (or power) out divided by total energy (or power) in.", "section-1", 0], ["I can carry out an energy audit, identifying total input, useful output and waste energy.", "section-2", 0], ["I can draw and complete an energy audit diagram showing all energies and the efficiency.", "section-2", 0], ["I can combine two or more formulae, using efficiency to move between input and useful output.", "section-2", 0], ["I can calculate a change in kinetic energy correctly when an object changes speed.", "section-2", 0], ["I can calculate power using P = E/t, P = VI, P = Fv and P = 2&pi;nT.", "section-3", 0], ["I can calculate efficiency using either energies or powers.", "section-3", 0], ["I can complete the missing values in an energy audit of a system with two or three sub-systems.", "section-4", 0], ["I can carry out an energy audit of a complex engineering system.", "section-4", 0], ["I can apply energy calculations to design and evaluate solutions to engineering problems.", "section-6", 0]]}, "higher-drive-systems": {"title": "Higher Drive Systems", "items": [["I can calculate velocity ratio and output speed for simple, idler and compound gear trains, belt drives and chain drives.", "section-1", 0], ["I can explain why a compound gear train or a worm and wheel is used for a large velocity ratio, and design a gear train using gears of 8 to 100 teeth.", "section-1", 0], ["I can draw and interpret diagrams of drive systems, including plan views and the bearing symbol.", "section-2", 0], ["I can select an appropriate drive system for a given application and justify my choice.", "section-2", 0], ["I can describe how a rack and pinion, a worm and nut, and a worm and wheel work, and calculate linear distances and speeds.", "section-3", 0], ["I can calculate torque using T = Fr, converting mass to force and diameter to radius.", "section-4", 0], ["I can explain how a gear train changes torque as well as speed.", "section-4", 0], ["I can calculate mechanical power using P = 2&pi;nT, rearrange it, and combine it with efficiency.", "section-5", 0], ["I can describe the purpose of rigid and flexible couplings, including flange and sleeve couplings, flexi-couplings and universal joints.", "section-6", 0], ["I can explain why friction must be reduced in drive systems and how lubrication and alternative types of bearings do this.", "section-7", 0], ["I can describe radial and axial loads and select plain, journal, ball, roller, thrust or split bearings.", "section-7", 0], ["I can explain the purpose of friction in brakes and clutches, and compare friction and dog clutches.", "section-8", 0], ["I can design, calculate, test and evaluate a drive system to meet a specification.", "section-10", 0]]}, "higher-roles-impacts": {"title": "Higher Engineering Roles and Impacts", "items": [["I can describe the responsibilities and specialist knowledge of civil, structural, mechanical, electrical, electronic and environmental engineers.", "section-1", 0], ["I can describe the phases of an engineering project and the engineers involved in each.", "section-2", 0], ["I can describe how professional engineers communicate and work in multi-disciplinary teams.", "section-2", 0], ["I can distinguish between a role, a skill and a piece of specialist knowledge, and describe each in a given context.", "section-3", 0], ["I can explain the difference between a skill and a piece of knowledge.", "section-3", 0], ["I can describe how an engineer applies mathematics to a specific purpose.", "section-3", 0], ["I can describe positive and negative social and economic impacts of engineering.", "section-4", 0], ["I can describe positive and negative environmental impacts across a product&rsquo;s life cycle.", "section-5", 0], ["I can explain what makes an engineering solution sustainable.", "section-5", 0], ["I can describe emerging technologies and their likely impacts.", "section-6", 0], ["I can present a critical analysis of an engineered solution to a contemporary problem.", "section-8", 0]]}, "higher-materials": {"title": "Higher Materials", "items": [["I can describe a tensile test and identify the elastic and plastic regions, yield point, ultimate tensile load and fracture on a load–extension graph.", "section-1", 0], ["I can describe what happens when a load is applied and then removed in the elastic and plastic regions.", "section-1", 0], ["I can describe strength, elasticity, plasticity, ductility, brittleness and malleability, and recognise them on a graph.", "section-2", 0], ["I can calculate stress and strain for solid, hollow and rectangular sections, rearranging the formulae where needed.", "section-3", 0], ["I can read yield stress, yield strain and ultimate tensile stress from a stress–strain graph and compare materials from their graphs.", "section-4", 0], ["I can calculate Young’s modulus from data or a graph, and use it to identify a material and find stress, strain, force or change in length.", "section-5", 0], ["I can calculate elastic strain energy using Es = ½Fx.", "section-6", 0], ["I can describe the causes of structural failure and the factors that affect the choice of factor of safety.", "section-7", 0], ["I can use the data booklet to choose a material for a member in tension or compression.", "section-7", 0], ["I can calculate factor of safety, and use it to find safe working stress, load or member size, including pre-tightened bolts.", "section-7", 0], ["I can explain how strain gauges work, including the purpose of a passive gauge, and calculate the output of a strain gauge circuit.", "section-8", 0]]}, "higher-pneumatics": {"title": "Higher Pneumatics", "items": [["I can use the correct terms (actuate, pilot air, change state, outstroke, instroke) and name components in the order actuator, valve type, return.", "section-1", 0], ["I can explain how air bleeds and uni-directional restrictors are used in pneumatic circuits.", "section-1", 0], ["I can write a sequence in A+ B+ notation.", "section-2", 0], ["I can describe, in full sentences, the operation of a sequential circuit with up to three cylinders.", "section-2", 0], ["I can explain why a 5/2 valve cannot change state when it receives pilot signals on both sides (signal conflict), and identify where it happens in a sequence.", "section-3", 0], ["I can use a testing table to show why roller trips and cut-off valves do not always remove signal conflict.", "section-3", 0], ["I can split a sequence into groups and explain the function of the group valve in a group air circuit.", "section-4", 0], ["I can describe circuits that include time delays, and explain why the restrictor must come before the reservoir.", "section-5", 0], ["I can describe fully automatic circuits and safety features such as two-handed control, stopping at the end of a cycle and emergency stops.", "section-6", 0], ["I can compare pneumatic and microcontroller control, and give environmental reasons for using pneumatics.", "section-7", 0], ["I can calculate outstroke and instroke forces and the bore needed for a given force.", "section-8", 0], ["I can identify faults in a pneumatic circuit and describe how to correct them.", "section-9", 0], ["I can design, simulate, test and evaluate a pneumatic system to meet a specification.", "section-11", 0]]}, "ah-project-management": {"title": "Engineering Project Management", "items": [["I can describe the stages of a project life cycle and the part research and development plays.", "section-2", 0], ["I can draw and interpret a Gantt chart, showing float and progress.", "section-3", 0], ["I can complete an activity network with earliest and latest times and float, and identify the critical path.", "section-4", 0], ["I can explain how a project manager uses the critical path and float to manage time and resources.", "section-4", 0], ["I can describe resource management, including resource levelling.", "section-5", 0], ["I can classify project costs as capital, direct, indirect or on-costs, and calculate a project cost.", "section-6", 0], ["I can report on the management and the social, economic, environmental and ethical impacts of a real project.", "section-7", 0]]}, "ah-systems-energy": {"title": "Systems, Energy and Calculations", "items": [["I can analyse complex time-based and event-based systems using system, sub-system and control diagrams.", "section-2", 0], ["I can carry out an energy audit and use costs and payback time to inform an engineering decision.", "section-3", 0], ["I can combine energy, work, power and efficiency formulae in complex situations.", "section-4", 0], ["I can convert units so that they are consistent, and give answers in engineering notation.", "section-5", 0], ["I can solve simultaneous and quadratic equations in engineering problems.", "section-6", 0], ["I can use differentiation and integration in familiar engineering contexts.", "section-7", 0]]}, "ah-nodal-analysis": {"title": "Nodal Analysis", "items": [["I can state Kirchhoff’s first and second laws and use them in a circuit.", "section-2", 0], ["I can write an equation for a node in terms of voltages and resistances.", "section-3", 0], ["I can find an unknown node voltage in a circuit with one unknown.", "section-3", 0], ["I can form and solve simultaneous equations for a circuit with two unknown node voltages.", "section-4", 0], ["I can apply nodal analysis at the inputs of an op-amp and in a strain gauge bridge.", "section-5", 0]]}, "ah-transistor-biasing": {"title": "Transistor Biasing", "items": [["I can explain why a transistor amplifier must be biased.", "section-2", 0], ["I can draw a DC load line and use it to find the Q-point.", "section-3", 0], ["I can design the voltage-divider bias for a class A BJT amplifier.", "section-4", 0], ["I can use a characteristic graph and a load line to bias a MOSFET amplifier.", "section-5", 0], ["I can find two bias resistors from their ratio and their parallel resistance.", "section-5", 0], ["I can calculate transconductance and voltage gain.", "section-5", 0]]}, "ah-op-amps-oscillators": {"title": "Op-Amps and Oscillators", "items": [["I can explain how positive feedback gives a Schmitt trigger two switching voltages, and calculate them.", "section-2", 0], ["I can sketch a hysteresis curve and explain how a Schmitt trigger produces a square wave.", "section-2", 0], ["I can calculate and sketch the output of an integrating amplifier, including saturation.", "section-3", 0], ["I can calculate the mark, space, frequency and duty cycle of a 555 astable, and choose components.", "section-4", 0], ["I can calculate the frequency of a Wien bridge oscillator, and explain why its gain must be 3.", "section-5", 0], ["I can calculate the effect of component tolerance on frequency.", "section-5", 0]]}, "ah-adc-dac": {"title": "A-D and D-A Conversion", "items": [["I can state the number of states and the largest value for an n-bit converter.", "section-2", 0], ["I can calculate the output of a D-A converter based on a summing amplifier, and choose its resistors.", "section-3", 0], ["I can explain how a counter-ramp A-D converter works.", "section-4", 0], ["I can calculate the digital output for an analogue input, and the reverse.", "section-5", 0], ["I can explain how resolution, speed and linearity affect a converter.", "section-6", 0], ["I can design a signal conditioning circuit to suit the input range of an ADC.", "section-7", 0]]}, "ah-programmable-control": {"title": "Programmable Control", "items": [["I can choose interfaces to connect digital and analogue devices to a microcontroller.", "section-2", 0], ["I can choose variable types, and avoid overflow and rounding errors in arithmetic.", "section-3", 0], ["I can write and trace programs with branching, and with fixed, conditional and nested loops.", "section-4", 0], ["I can write sub-procedures and pass values to them.", "section-5", 0], ["I can calculate duty cycle and period, and write code that produces a pulse of a given width.", "section-6", 0], ["I can write a proportional control program that uses gain and limits its output.", "section-7", 0], ["I can use bitwise logic to read or change individual bits.", "section-8", 0], ["I can find, explain and correct errors in a program.", "section-9", 0]]}, "ah-power-generation": {"title": "Generation and Transmission", "items": [["I can describe how electricity is generated from at least four energy sources, with typical ratings.", "section-2", 0], ["I can define base load and peak load, and explain how supply is matched to demand.", "section-3", 0], ["I can draw and explain a single-line diagram of the grid, including busbars and circuit breakers.", "section-4", 0], ["I can use the ideal transformer relationships, and calculate the efficiency of a real transformer.", "section-5", 0], ["I can explain why power is transmitted at high voltage, and calculate line losses and efficiency.", "section-6", 0], ["I can explain how AC is converted to DC, and DC to AC, and why this is needed.", "section-7", 0]]}, "ah-drive-systems": {"title": "Drive Systems", "items": [["I can calculate the torque and power transmitted by a belt from the two belt tensions.", "section-2", 0], ["I can explain why a belt slips, and use a given formula to find the limiting tensions.", "section-3", 0], ["I can calculate the tangential and radial components of the force between two spur gears from the torque and the pressure angle.", "section-4", 0], ["I can use the balance of torques on a shaft running at constant speed.", "section-5", 0], ["I can draw free-body diagrams of a shaft in two perpendicular planes.", "section-6", 0], ["I can calculate the magnitude and direction of the reaction at a bearing.", "section-6", 0]]}, "ah-shear-bending": {"title": "Shear Force and Bending Moment", "items": [["I can calculate the shear force and the bending moment at any point in a beam.", "section-2", 0], ["I can draw a shear force diagram for point loads and uniformly distributed loads.", "section-3", 0], ["I can draw a bending moment diagram, and find the position and value of the maximum bending moment.", "section-4", 0], ["I can use the relationship between shear force and bending moment.", "section-5", 0], ["I can analyse cantilevers and beams with overhangs.", "section-6", 0]]}, "ah-bending-stress": {"title": "Bending Stress and Deflection", "items": [["I can describe how the stress varies across a beam in bending, and explain what the neutral axis is.", "section-2", 0], ["I can calculate the second moment of area of solid, hollow and I-shaped sections, and find it in tables.", "section-3", 0], ["I can use the general bending equation to find stress, bending moment, load, size or radius of curvature.", "section-4", 0], ["I can select a suitable beam from a table of standard sections.", "section-5", 0], ["I can use the standard formulae to calculate the deflection of a beam.", "section-6", 0], ["I can use an unfamiliar formula with consistent units.", "section-7", 0]]}};
  function buildOutcomes() {
    var lo = OUTCOMES[TOPIC]; if (!lo) return;
    var host = document.querySelector('.notes-wrap') || document.querySelector('.content'); if (!host) return;
    var st = document.createElement('style');
    st.textContent = '.ess-lo{border:1px solid #99f6e4;border-radius:10px;background:#fff;margin:0 0 24px;}' +
      '.ess-lo summary{cursor:pointer;list-style:none;padding:12px 16px;font-weight:700;color:#0f766e;font-size:15px;display:flex;justify-content:space-between;align-items:center;gap:10px;}' +
      '.ess-lo summary::-webkit-details-marker{display:none;}' +
      '.ess-lo summary .c{font-size:12px;font-weight:600;color:#475569;background:#f0fdfa;border-radius:20px;padding:3px 10px;white-space:nowrap;}' +
      '.ess-lo summary:after{content:"\\25BC";font-size:11px;color:#0f766e;margin-left:6px;} .ess-lo[open] summary:after{content:"\\25B2";}' +
      '.ess-lo-body{padding:0 16px 12px;} .ess-lo-hint{font-size:12.5px;color:#475569;margin:0 0 10px;}' +
      '.ess-lo-item{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px solid #f1f5f9;font-size:13.5px;line-height:1.45;}' +
      '.ess-lo-item input{width:18px;height:18px;margin:1px 0 0;accent-color:#0f766e;flex:0 0 auto;cursor:pointer;}' +
      '.ess-lo-item label{flex:1;cursor:pointer;} .ess-lo-item a{font-size:12px;color:#0f766e;white-space:nowrap;text-decoration:none;}' +
      '.ess-lo-item a:hover{text-decoration:underline;} .ess-lo-item.ne label{color:#94a3b8;} .ess-lo-item .ne-tag{font-size:11px;color:#94a3b8;font-style:italic;}' +
      '@media print{.ess-lo{display:none!important;}}';
    document.head.appendChild(st);
    var d = document.createElement('details'); d.className = 'ess-lo';
    var html = '<summary><span>&#x1F3AF; Learning outcomes</span><span class="c"></span></summary><div class="ess-lo-body">' +
      '<p class="ess-lo-hint">Tick each outcome when you feel confident you can do it. Your ticks are saved on this device and included in your downloaded answers PDF.</p>';
    lo.items.forEach(function (it, i) {
      var id = 'ess-lo-' + i, key = LO_KEY + i, sec = document.getElementById(it[1]);
      html += '<div class="ess-lo-item' + (it[2] ? ' ne' : '') + '"><input type="checkbox" id="' + id + '" data-key="' + key + '">' +
              '<label for="' + id + '">' + it[0] + (it[2] ? ' <span class="ne-tag">(not examined)</span>' : '') + '</label>' +
              (sec ? '<a href="#' + it[1] + '">Go to section &rarr;</a>' : '') + '</div>';
    });
    d.innerHTML = html + '</div>';
    host.insertBefore(d, host.firstChild);
    function count() {
      var all = d.querySelectorAll('input'), on = d.querySelectorAll('input:checked');
      d.querySelector('.c').textContent = on.length + ' of ' + all.length + ' ticked';
    }
    d.querySelectorAll('input').forEach(function (cb) {
      var k = PREFIX + cb.dataset.key;
      try { cb.checked = localStorage.getItem(k) === '1'; } catch (e) {}
      cb.addEventListener('change', function () { try { if (cb.checked) localStorage.setItem(k, '1'); else localStorage.removeItem(k); } catch (e) {} count(); });
    });
    d.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) { var t = document.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); } });
    });
    count();
  }

  // ── tools panel ──
  function build() {
    // sits immediately before the first task (falls back to the top of the notes)
    var firstTask = document.querySelector('.assignment');
    var host = document.querySelector('.notes-wrap') || document.querySelector('.content');
    if (!firstTask && !host) return;
    var p = document.createElement('div'); p.className = 'ess-tools';
    p.innerHTML =
      '<h3>Your answers to tasks</h3>' +
      '<div class="ess-tools-row"><span class="t">&#x1F4BE; Answers save on this device only. <strong>Using a different device?</strong> Load the PDF you downloaded last time (any &ldquo;Download my answers&rdquo; PDF from these notes) to carry on where you left off.</span>' +
      '<button type="button" class="ess-tbtn" data-act="load">&#x1F4C2; Load my answers</button><input type="file" accept=".pdf,application/pdf" hidden>' +
      '<div class="ess-msg" data-msg="load"></div></div>' +
      '<div class="ess-tools-row" data-row="lock"><span class="t">&#x1F512; <strong>Model answers</strong> &mdash; enter the password from your teacher to show the answer under each task.</span>' +
      '<input class="ess-pw" type="password" placeholder="Answers password" aria-label="Answers password"><button type="button" class="ess-tbtn primary" data-act="unlock">Unlock</button>' +
      '<div class="ess-msg" data-msg="lock"></div></div>' +
      '<div class="ess-tools-row" data-row="open" hidden><span class="t">&#x2705; <strong>Model answers unlocked.</strong> Use the &ldquo;Show answer&rdquo; button under each task.</span>' +
      '<button type="button" class="ess-tbtn" data-act="all">Show all</button><button type="button" class="ess-tbtn" data-act="none">Hide all</button><button type="button" class="ess-tbtn" data-act="lock">&#x1F512; Lock</button></div>';
    if (firstTask) firstTask.parentNode.insertBefore(p, firstTask); else host.insertBefore(p, host.firstChild);

    var fileIn = p.querySelector('input[type=file]'), loadMsg = p.querySelector('[data-msg=load]'), lockMsg = p.querySelector('[data-msg=lock]');
    try { var lm = sessionStorage.getItem('ess-loaded-msg'); if (lm) { say(loadMsg, lm, false); sessionStorage.removeItem('ess-loaded-msg'); } } catch (e) {}
    p.querySelector('[data-act=load]').addEventListener('click', function () { fileIn.value = ''; fileIn.click(); });
    fileIn.addEventListener('change', function () { if (fileIn.files[0]) loadFromFile(fileIn.files[0], loadMsg); });

    // also offer "Load my answers" beside "Download ALL my answers" at the end of the notes
    var bar = document.querySelector('.controls-bar');
    if (bar) {
      var lb = document.createElement('button'); lb.type = 'button'; lb.className = 'ctrl-btn'; lb.innerHTML = '&#x1F4C2; Load my answers';
      lb.addEventListener('click', function () { fileIn.value = ''; fileIn.click(); p.scrollIntoView({ behavior: 'smooth' }); });
      bar.appendChild(lb);
    }

    var pwIn = p.querySelector('.ess-pw'), ub = p.querySelector('[data-act=unlock]');
    async function doUnlock(pw, quiet) {
      ub.disabled = true; if (!quiet) say(lockMsg, 'Checking…', false);
      try {
        await unlock(pw.trim().toLowerCase());
        addRevealButtons();
        p.querySelector('[data-row=lock]').hidden = true; p.querySelector('[data-row=open]').hidden = false;
        say(lockMsg, '', false);
        try { sessionStorage.setItem(PW_KEY, pw.trim().toLowerCase()); } catch (e) {}
      } catch (e) {
        say(lockMsg, quiet ? '' : (e.message === 'nodata' ? 'Model answers are not available for this topic yet.' : 'That password is not correct. Please try again.'), !quiet);
        try { sessionStorage.removeItem(PW_KEY); } catch (e2) {}
      }
      ub.disabled = false;
    }
    ub.addEventListener('click', function () { doUnlock(pwIn.value); });
    pwIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); doUnlock(pwIn.value); } });
    p.querySelector('[data-act=all]').addEventListener('click', function () { document.body.classList.add('ess-show-all'); setAll(true); });
    p.querySelector('[data-act=none]').addEventListener('click', function () { document.body.classList.remove('ess-show-all'); setAll(false); });
    p.querySelector('[data-act=lock]').addEventListener('click', function () {
      document.querySelectorAll('.ess-reveal').forEach(function (e) { e.remove(); });
      answersDoc = null; pwIn.value = ''; document.body.classList.remove('ess-show-all');
      try { sessionStorage.removeItem(PW_KEY); } catch (e) {}
      p.querySelector('[data-row=lock]').hidden = false; p.querySelector('[data-row=open]').hidden = true;
    });
    var saved = null; try { saved = sessionStorage.getItem(PW_KEY); } catch (e) {}
    if (saved) doUnlock(saved, true);
  }

  // ── "Add photo" beside each answer box (pages that set window.ESS_PHOTOS = true, because
  //    their PDF code includes every image). Uses a file picker, which offers the camera on
  //    phones and tablets; the photo is shrunk to a JPEG and saved with the answer. ──
  function addPhotoButtons() {
    if (!window.ESS_PHOTOS) return;
    var st = document.createElement('style');
    st.textContent = '.ess-photo-btn{font-family:inherit;font-size:11.5px;font-weight:600;padding:3px 9px;margin-left:8px;border-radius:999px;border:1px solid #99f6e4;background:#f0fdfa;color:#0f766e;cursor:pointer;vertical-align:middle;}.ess-photo-btn:hover{background:#ccfbf1;}.answer-box img{max-width:100%;height:auto;display:block;margin:4px 0;border-radius:4px;}@media print{.ess-photo-btn{display:none!important;}}';
    document.head.appendChild(st);
    function shrink(file, cb) {
      var r = new FileReader();
      r.onload = function () {
        var img = new Image();
        img.onload = function () {
          var s = Math.min(1, 1000 / Math.max(img.width, img.height));
          var c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
          var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
          cb(c.toDataURL('image/jpeg', 0.72));
        };
        img.onerror = function () { cb(null); };
        img.src = r.result;
      };
      r.onerror = function () { cb(null); };
      r.readAsDataURL(file);
    }
    document.querySelectorAll('.answer-box[data-key]').forEach(function (box) {
      var item = box.closest('.task-item'); var lab = item ? item.querySelector('.answer-label') : null;
      if (!lab || lab.querySelector('.ess-photo-btn')) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ess-photo-btn';
      b.innerHTML = '&#x1F4F7; Add photo'; b.title = 'Add a photo of your handwritten working';
      var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.style.display = 'none';
      b.addEventListener('click', function () { inp.value = ''; inp.click(); });
      inp.addEventListener('change', function () {
        var file = inp.files && inp.files[0]; if (!file) return;
        shrink(file, function (url) {
          if (!url) { alert('Sorry, that photo could not be read. Try another photo or a screenshot.'); return; }
          box.insertAdjacentHTML('beforeend', '<img src="' + url + '" alt="Photo of working"><br>');
          box.dispatchEvent(new Event('input', { bubbles: true }));
          try { localStorage.setItem(PREFIX + box.dataset.key, box.innerHTML); }
          catch (e) { alert('This photo is too big to save in this browser. Download your answers as a PDF now so you do not lose it, or remove an older photo.'); }
        });
      });
      lab.appendChild(b); lab.appendChild(inp);
    });
  }
  function start() { buildOutcomes(); build(); addPhotoButtons(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
