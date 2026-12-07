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
}
