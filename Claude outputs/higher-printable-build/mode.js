(a) => {
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const el = (tag, cls, h) => { const e = document.createElement(tag); if (cls) e.className = cls; if (h != null) e.innerHTML = h; return e; };
  const mode = a.mode;
  // aide-memoire task: the exemplar is online only
  $$('.task-q').forEach(q => { q.innerHTML = q.innerHTML.replace(/click the blurred panel below to see an exemplar aide-memoire/, 'look at the exemplar aide-memoire in the online notes'); });
  $$('.am-thumb, .sim-fullscreen-btn').forEach(b => b.remove());
  const sub = document.querySelector('.pc-sub');
  if (mode === 'condensed' && sub) sub.textContent = 'Course notes — condensed (with tasks)';
  if (mode === 'facts') {
    // notes only: no tasks, no simulator activities, no design challenges or review task
    const cut = id => { const h = document.getElementById(id); if (!h) return; let n = h; const stop = []; while (n) { const nx = n.nextElementSibling; stop.push(n); n = nx; if (n && n.matches('.notes-h1')) break; } stop.forEach(x => x.remove()); };
    $$('.notes-h1').forEach(h => { if (/Design Challenges|Engineering Challenges|Exam-Style Questions|Review and Reflect/i.test(h.textContent)) cut(h.id); });
    $$('.assignment, .pc-simnote, .pc-sim, .sim-check, .sim-check-row').forEach(e => e.remove());
    // headings left with nothing under them before the next heading
    $$('.notes-h2, .notes-h3').forEach(h => { const n = h.nextElementSibling; if (!n || n.matches('.notes-h1, .notes-h2') || (h.matches('.notes-h3') && n.matches('.notes-h3'))) h.remove(); });
    // paragraphs that only introduce a task or a simulator
    $$('.notes-p').forEach(p => { if (/(Task \d+|the tasks? below|simulator below|in the simulator|Open .* in NODEarama)/i.test(p.textContent) && p.textContent.length < 260) p.remove(); });
    $$('.notes-p').forEach(p => { p.innerHTML = p.innerHTML.replace(/(^|[.!?]\s+)[^.!?]*(simulator below|simulation below|in action below|in the simulator)[^.!?]*[.!?]/gi, '$1').trim(); if (!p.textContent.trim()) p.remove(); });
    if (sub) sub.textContent = 'Course notes — condensed (without tasks)';
    const w = document.querySelector('.pc-where');
    if (w) { const q = w.querySelector('.qr'); w.innerHTML = '<div><strong>This version contains the notes only.</strong> The tasks, simulator activities, design challenges and the end-of-topic review are in the online course notes, and in the other printable versions.</div>'; if (q) w.appendChild(q); }
  }
  if (mode === 'full') {
    if (sub) sub.textContent = 'Course notes — full (with space for your answers)';
    const w = document.querySelector('.pc-where');
    if (w) { const q = w.querySelector('.qr'); w.innerHTML = '<div><strong>Where to write your answers:</strong> write your answers in the spaces under each question in this booklet. If you have a device, you can also type your answers into the online course notes, where they are saved as you go.</div>'; if (q) w.appendChild(q); }
    $$('.task-item').forEach(it => {
      const qtext = $$('.task-q, .task-q-sub', it).map(q => q.textContent).join(' ');
      if (it.querySelector('.am-list')) return;                       // aide-memoire: done on separate paper
      if (it.querySelector('.answer-cell') && !/Describe|Explain/i.test(qtext)) return; // results tables: cells are the space
      let n = 4;
      if (/\b(calculate|find|resolve|work out|show that|determine|write (the )?(an )?(equation|expressions?))/i.test(qtext)) n = 7;
      if (/nodal analysis|every member|magnitude and nature/i.test(qtext)) n = 12;
      if (/\((ii|iii)\)/.test(qtext)) n += 2;
      if (/\(iii\)/.test(qtext)) n += 2;
      if (/^\s*[a-z]\)\s*(Design|Evaluate)\./i.test(qtext)) n = Math.max(n, 10);
      if (/Explain why|Describe|Explain the|State/i.test(qtext) && n === 4 && qtext.length > 220) n = 6;
      let space = '';
      if (/\bDraw\b|free-body diagram/i.test(qtext)) space += '<div class="pc-drawbox"></div>';
      space += '<div class="pc-lines">' + '<div></div>'.repeat(n) + '</div>';
      const sp = el('div', 'pc-ans', space);
      it.appendChild(sp);
    });
  }

  if (mode === 'tasks') {
    // TASKS ONLY: cover with learning outcomes, then every task, packed together (no task split over two pages)
    const wrap = document.querySelector('.notes-wrap');
    const cover = document.querySelector('.pc-cover');
    if (sub) sub.textContent = 'Tasks only';
    const w = document.querySelector('.pc-where');
    if (w) { const q = w.querySelector('.qr'); w.innerHTML = '<div><strong>This booklet contains the tasks only.</strong> Answer them on separate plain paper or in your jotter, with the task and question number beside each answer. The notes you need are in the online course notes, and in the other printable versions. Tasks marked with a QR code use a simulator: scan the code, or use the online notes, if you have a device.</div>'; if (q) w.appendChild(q); }
    // sensor graphs: if the only printed copy is in the notes, give it to the first task that needs it
    const graphs = document.querySelector('.pc-graphs');
    if (graphs && !graphs.closest('.assignment')) {
      const need = $$('.assignment .pc-note').find(n => /graphs in Section 1/.test(n.textContent));
      if (need) need.replaceWith(graphs.cloneNode(true));
      $$('.assignment .pc-note').forEach(n => { if (/graphs in Section 1/.test(n.textContent)) n.textContent = 'Use the ORP12 LDR and thermistor graphs printed in an earlier task.'; });
    }
    // printed graphs the tasks read from (e.g. the LDR and thermistor graphs): copy them into the first task that uses them
    const gfigs = $$('.notes-wrap figure, .notes-wrap .fig, .notes-wrap .circuit-figure').filter(f => !f.closest('.assignment') && !f.closest('.pc-cover') && f.querySelector('img[src*="graph"]'));
    if (gfigs.length) {
      const user = $$('.assignment').find(t => /graph[^.]*above|graphs? (in|from) (the notes|Section)/i.test(t.textContent) && /\b(LDR|thermistor|sensor)\b/i.test(t.textContent));
      if (user) {
        const g = el('div', 'pc-graphs pc-tgraphs');
        gfigs.forEach(f => { const c = f.cloneNode(true); c.classList.remove('pc-float', 'pc-afloat'); g.appendChild(c); });
        // printed large enough to read values from, just before the first task that uses them
        const blk = el('div', 'pc-tgraph-block', '<div class="pc-tgraph-h">Graphs for the tasks that follow</div>');
        blk.appendChild(g);
        user.parentNode.insertBefore(blk, user);
        user.classList.add('pc-tgraph-user');
        const first = (user.querySelector('.assignment-body') || user).querySelector('.notes-p, p');
        if (first) first.innerHTML = first.innerHTML.replace(/\)\s*above\b/, ') printed just before this task').replace(/\babove\b/, 'printed just before this task');
      }
    }
    // the simulator each task uses: the simulator in the same section, just before the task; otherwise the online notes
    let lastSim = null;
    const tasks = [];
    $$('.notes-h1, .pc-sim, .pc-simnote, .assignment').forEach(e => {
      if (e.matches('.notes-h1')) { lastSim = null; return; }
      if (!e.matches('.assignment')) { lastSim = e; return; }
      if (e.parentElement && e.parentElement.closest('.assignment')) return;
      // tasks only: no investigations, design or engineering challenges, or projects
      const ttl = ((e.querySelector('.assignment-title') || {}).textContent || '').replace(/^[^A-Za-z]+/, '');
      if (/^(Investigation|Design Challenge|Challenge \d|Design, test and evaluate|Systems analysis project|Optional extension)/i.test(ttl)) return;
      const txt = e.textContent;
      if (/simulat|NoResistance|NoNANDSense|NoSyntax|No Pressure|NoStress|NoGrind|NODEarama|NoTension/i.test(txt)) {
        const qr = lastSim ? lastSim.querySelector('.pc-qr') : null;
        const t = lastSim ? ((lastSim.querySelector('b') || {}).textContent || 'Simulator') : 'Simulator';
        const line = qr
          ? el('div', 'pc-tsim', qr.outerHTML + '<span>&#x1F5A5;&#xFE0F; <b>' + t + '</b> &mdash; this task uses a simulator. Scan the QR code to open it, or use the online notes.</span>')
          : el('div', 'pc-tsim', '<span class="pc-qr">' + (a.qr || '') + '</span><span>&#x1F5A5;&#xFE0F; This task uses a simulator. Scan the QR code to open the online course notes, which have the simulator built in.</span>');
        const body = e.querySelector('.assignment-body') || e;
        body.insertBefore(line, body.firstChild);
      }
      e.querySelectorAll('.task-q, .notes-p, p').forEach(p => { p.innerHTML = p.innerHTML.replace(/(simulator|simulation) above/g, '$1').replace(/paste your completed circuit design into the answer space below/g, 'sketch your completed circuit design in your jotter').replace(/into the answer (space|box) below/g, 'in your jotter'); });
      tasks.push(e);
    });
    // the graph block travels with its task
    tasks.forEach((t, i) => { const pv = t.previousElementSibling; if (pv && pv.matches('.pc-tgraph-block')) { tasks.splice(i, 0, pv); } });
    // diagrams: float to the right of the question they belong to, so the tasks pack into fewer pages
    tasks.forEach(t => {
      $$('.circuit-figure, figure, .fig', t).forEach(f => {
        if (f.closest('.pc-tgraphs') || f.closest('.data-table')) return;
        let nx = f.nextElementSibling;
        if (!f.closest('.task-item') && nx && nx.matches('.task-item')) nx.insertBefore(f, nx.firstChild);
        f.classList.add('pc-tfig');
      });
      // a diagram image sitting directly in a question: beside the question and its table
      $$('.task-item > img', t).forEach(im => { if (!im.closest('.pc-tgraphs')) im.classList.add('pc-tfig', 'pc-timg'); });
    });
    const box = el('div', 'pc-tasks');
    box.appendChild(el('div', 'pc-tasks-note', '&#x270F;&#xFE0F; <b>Answer these tasks on separate plain paper or in your jotter.</b> Write the task and question number beside each answer. Tables can be copied into your jotter, or filled in here.'));
    tasks.forEach(t => box.appendChild(t));
    Array.from(wrap.children).forEach(c => { if (c !== cover) c.remove(); });
    wrap.appendChild(box);
  }
}
