(a) => {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const wrap = $('.notes-wrap');
  const el = (tag, cls, htmlStr) => { const e = document.createElement(tag); if (cls) e.className = cls; if (htmlStr != null) e.innerHTML = htmlStr; return e; };

  /* ---------- topic-specific replacements for interactive widgets ---------- */
  if (a.key === 'systems-approach') {
    const lab = $('#ctlLab');
    if (lab) {
      const cv = $('#ctlCanvas');
      const btn = m => $('#ctlLab .ctl-mode[data-mode="' + m + '"]');
      btn('2').click(); const img2 = cv.toDataURL('image/png'); const r2 = $('#ctlReadout').textContent;
      btn('p').click(); const imgP = cv.toDataURL('image/png'); const rP = $('#ctlReadout').textContent;
      btn('2').click();
      const snap = el('div', 'pc-snap',
        '<div><img src="' + img2 + '"><b>Two-state control</b> (desired temperature 21 °C). ' + r2 + '</div>' +
        '<div><img src="' + imgP + '"><b>Proportional control, gain 5</b> (desired temperature 21 °C). ' + rP + '</div>');
      lab.replaceWith(snap);
      const h2 = $$('.notes-h2').find(h => /Investigate: two-state/.test(h.textContent));
      if (h2) {
        h2.textContent = 'Two-state and proportional control compared';
        const p = h2.nextElementSibling;
        if (p && p.matches('.notes-p')) p.innerHTML = 'The graphs below model a room heated by a heater with a little lag. Under <strong>two-state control</strong> the temperature keeps rising for a while after the heater switches off, and keeps falling for a while after it switches back on, so it <strong>hunts</strong> above and below the desired temperature. Under <strong>proportional control</strong> it settles a little <strong>below</strong> the desired temperature, because some error is needed to keep the heater on. A higher gain brings it closer to the desired temperature, but makes it rise faster and overshoot more. The orange graph underneath each one shows the <strong>heater output</strong>: fully on or fully off under two-state control, while under proportional control the power falls as the error gets smaller. <em>In the online notes you can change the gain and desired temperature yourself.</em>';
      }
      $$('.key-point').forEach(k => { if (/gain in the explorer only goes up to 10/.test(k.textContent)) k.innerHTML = k.innerHTML.replace('The gain in the explorer only goes up to 10. With a lag, a much higher gain', 'With a lag, a very high gain'); });
    }
  }

  if (a.key === 'energy-efficiency') {
    const se = $('#seLab'); if (se) { const n = se.nextElementSibling; se.remove(); if (n && n.tagName === 'SCRIPT') n.remove(); }
    const ea = $('#eaLab');
    if (ea) {
      const h2 = $$('.notes-h2').find(h => /energy audit builder/.test(h.textContent));
      if (h2) { const p = h2.nextElementSibling; if (p && p.matches('.notes-p')) p.remove(); h2.remove(); }
      ea.remove();
    }
  }

  if (a.key === 'roles-impacts') {
    /* Emerging or established? -> tick table (answers are online) */
    const g = $('#etGrid');
    if (g) {
      const names = $$('.et-card .et-name', g).map(n => n.innerHTML);
      const t = el('table', 'pc-tick', '<tr><th>Technology</th><th style="text-align:center">Emerging</th><th style="text-align:center">Established</th></tr>' +
        names.map(n => '<tr><td>' + n + '</td><td class="c"><span></span></td><td class="c"><span></span></td></tr>').join(''));
      g.replaceWith(t);
      const sc = $('#etScore'); if (sc) sc.remove();
      const h2 = $$('.notes-h2').find(h => /Emerging or established/.test(h.textContent));
      const p = h2 && h2.nextElementSibling;
      if (p && p.matches('.notes-p')) p.innerHTML = 'Decide whether each technology is <strong>emerging</strong> or already <strong>established</strong>, and tick one box. Check your answers in the online notes.';
    }
    /* Would it get the mark? -> table of answers to judge */
    const mk = $('#mkLab');
    if (mk) {
      const src = $$('script').map(s => s.textContent).find(s => s.indexOf('mkLab') > -1 && s.indexOf('var D =') > -1);
      let rows = [];
      try { rows = eval('(' + src.slice(src.indexOf('var D =') + 7, src.indexOf(']], i = 0') + 2) + ')'); } catch (e) { rows = []; }
      const t = el('table', 'pc-tick', '<tr><th style="width:4%">#</th><th style="width:38%">Question</th><th>Pupil answer</th><th style="text-align:center">Mark?</th></tr>' +
        rows.map((r, i) => '<tr><td>' + (i + 1) + '</td><td>' + r[0] + '</td><td>&ldquo;' + r[1] + '&rdquo;</td><td class="c"><span></span> yes &nbsp;<span></span> no</td></tr>').join(''));
      t.querySelectorAll('td.c').forEach(c => c.style.width = '92px');
      mk.replaceWith(t);
      const h1 = $('#section-8'); const p = h1 && h1.nextElementSibling;
      if (p && p.matches('.notes-p')) p.innerHTML = 'These answers cover the whole unit. Decide whether each one would get the mark, and be ready to explain why. The feedback for each answer is in the online notes.';
    }
  }

  /* ---------- electronics ---------- */
  // embedded simulators: analogue circuits become a snapshot, empty builders become a short note
  let si = 0;
  $$('.notes-wrap iframe, .notes-wrap video').forEach(ifr => {
    const qr = (a.qrs || [])[si]; const snap = (a.sims || [])[si++];
    const sec = ifr.closest('.sim-embed-section, .sim-panel') || ifr;
    if (ifr.tagName === 'VIDEO') { if (snap) { const im = document.createElement('img'); im.src = snap; ifr.replaceWith(im); } else ifr.remove(); return; }
    const tEl = sec.querySelector('.sim-embed-title, .sim-head');
    let title = ifr.getAttribute('title') || 'Simulator'; if (tEl) { const c = tEl.cloneNode(true); c.querySelectorAll('a, button').forEach(x => x.remove()); title = c.textContent; } title = title.trim();
    const link = (ifr.src || '').replace(/^https?:\/\/[^/]+\//, 'engineeringsciencescotland.co.uk/').replace(/\?.*$/, '');
    let box;
    if (snap) box = el('div', 'pc-sim', '<img src="' + snap + '"><div class="pc-sim-cap">' + (qr ? '<span class="pc-qr">' + qr + '</span>' : '') + '<span><b>' + title + '</b> &mdash; snapshot of the simulator. Tasks that use it need a device: scan the QR code, or use the online notes.</span></div>');
    else box = el('div', 'pc-simnote', (qr ? '<span class="pc-qr">' + qr + '</span>' : '') + '<span>&#x1F5A5;&#xFE0F; <b>' + title + '</b> &mdash; the tasks that use this simulator need a device. ' + (qr ? 'Scan the QR code to open it, or use the online notes.' : 'Use the online notes, or open <span class="u">' + link + '</span>.') + '</span>');
    sec.replaceWith(box);
  });
  // analogue: sensor graph buttons -> the graphs themselves (first time), a pointer after that
  $$('.graph-btn').forEach((b, i) => {
    const holder = b.parentElement && b.parentElement.children.length === 1 ? b.parentElement : b;
    if (i === 0) {
      const base = new URL('../../../n5/electronics/analogue/', location.href).href;
      holder.replaceWith(el('div', 'pc-graphs', '<div><img src="' + base + 'ldr-graph.png"><span>ORP12 LDR</span></div><div><img src="' + base + 'thermistor-graph.png"><span>Thermistor graph</span></div>'));
    } else holder.replaceWith(el('div', 'pc-note', 'Use the ORP12 LDR and thermistor graphs in Section 1.'));
  });
  $$('.notes-p').forEach(p => { p.innerHTML = p.innerHTML.replace(/Open them with the button below[^.]*?\./, 'They are printed below.'); });
  // digital: expression builders off; NAND equivalents shown
  $$('.expr-builder-toggle, .expr-builder-panel, .reveal-btn').forEach(e => e.remove());
  const rv = $('#neq-reveal');
  if (rv) { rv.hidden = false; rv.removeAttribute('hidden'); rv.insertBefore(el('div', 'worked-example-title', 'NAND equivalents &mdash; answers to Investigation 1'), rv.firstChild); rv.classList.add('pc-reveal'); }

  // circuit beside its question: move the figure ahead of the question text so the text wraps round it
  $$('.task-item figure.circuit-figure').forEach(f => {
    let pv = f.previousElementSibling, first = null;
    while (pv && pv.matches('.task-q, .task-q-sub, .notes-p, p')) { first = pv; pv = pv.previousElementSibling; }
    if (first) first.parentNode.insertBefore(f, first);
  });

  // digital: a gate diagram and its truth table side by side
  $$('.inv-fig').forEach(f => {
    const t = f.nextElementSibling;
    if (t && (t.matches('table') || t.querySelector && t.querySelector('table.tt-answer'))) { const w = el('div', 'pc-side'); f.parentNode.insertBefore(w, f); w.appendChild(f); w.appendChild(t); }
  });

  // control: pin table floats beside the specification paragraph that introduces it
  $$('table.pin-table').forEach(t => {
    const pv = t.previousElementSibling;
    if (pv && pv.matches('.notes-p')) { const k = el('div', 'pc-keep'); pv.parentNode.insertBefore(k, pv); k.appendChild(t); k.appendChild(pv); }
  });

  // tall diagrams (flowcharts) need more height to stay readable
  $$('.notes-wrap svg').forEach(v => { const vb = v.viewBox && v.viewBox.baseVal; if (vb && vb.width && vb.height / vb.width > 1.0 && vb.height > 250) v.classList.add('pc-tall'); });

  // mechanisms: interactive explorers and calculators
  const dt = $('#dtLab'); if (dt) dt.remove();
  $$('.notes-h2').forEach(h => { if (/Try it: drive-train calculator/.test(h.textContent)) h.textContent = 'Drive-train calculations'; });
  $$('.assignment-body > p').forEach(p => { if (/drive-train calculator below/.test(p.textContent)) p.innerHTML = 'Work out each answer yourself, showing your working. You can check your answers with the drive-train calculator in the online notes.'; });
  const tt = $('#ttWidget');
  if (tt) { const pv = tt.previousElementSibling; if (pv && /explorer below/.test(pv.textContent)) pv.remove(); tt.remove(); }
  $$('.key-point').forEach(k => { if (/Add photo/.test(k.textContent)) k.remove(); });
  $$('[contenteditable], .answer-cell-editable').forEach(c => { c.removeAttribute('data-placeholder'); c.classList.remove('answer-cell-editable'); c.innerHTML = ''; });

  /* online-only wording in tasks */
  $$('.task-q').forEach(q => {
    if (/^\s*Write your report here\.?\s*$/.test(q.textContent)) q.textContent = 'Write your report in your jotter, or type it in the online notes.';
        if (/In the explorer, select/.test(q.textContent)) q.innerHTML = q.innerHTML.replace(/In the explorer, select[\s\S]*?from 1 to 10\./, 'Using the control response explorer in the online notes (or the graphs of low and high gain in Section 7), describe what happens to the temperature as the gain is increased.');
  });

  /* make every link point at the live website, not the build folder */
  $$('a[href]').forEach(l => {
    const h = l.getAttribute('href'); if (/^(https?:|mailto:)/.test(h)) return;
    const page = 'https://engineeringsciencescotland.co.uk/' + a.level + '/' + a.path + '/course-notes.html';
    if (h.charAt(0) === '#') { l.removeAttribute('href'); return; }
    l.href = new URL(h, page).href;
  });

  /* ---------- generic clean-up ---------- */
  ['.topbar', '#sidebar', '.sidebar', '.hero', '.back-link', '.controls-bar', '#storage-status', '.page-nav',
   '.toc-panel', '.toc-overlay', '.toc-fab', '.answer-label', '.answer-box', '.task-download-row', 'iframe',
   '.esschk-banner', '.sim-embed-section'].forEach(s => $$(s).forEach(e => e.remove()));
  // anything fixed to the screen (feedback button, banners, pop-ups)
  $$('body *').forEach(e => { const cs = getComputedStyle(e); if (cs.position === 'fixed' || cs.position === 'sticky') e.remove(); });
  // name panel, dev banner, etc. that sit outside the notes
  $$('body > *').forEach(e => { if (!e.contains(wrap) && e.tagName !== 'SCRIPT' && e.tagName !== 'STYLE') e.remove(); });
  // remove "click / drag / type" hints left in tasks
  $$('.hr-collapse, .show-answer, .model-answer, [data-answer]').forEach(e => e.remove());

  /* lone photos -> float right beside the following text */
  $$('.fig').forEach(f => {
    const imgs = f.querySelectorAll('img'); if (imgs.length !== 1 || f.querySelector('svg')) return;
    if (imgs[0].naturalWidth / imgs[0].naturalHeight >= 1.9) return;  // wide infographics stay full width
    if (f.closest('.fig-row') || f.closest('.assignment')) return;
    const nx = f.nextElementSibling;
    if (nx && nx.matches('.notes-p, .notes-ul')) { f.classList.add('pc-float'); return; }
    const pv = f.previousElementSibling;
    if (pv && pv.matches('.notes-p')) { f.classList.add('pc-float'); pv.parentNode.insertBefore(f, pv); }
  });

  $$('.assignment .fig, .assignment figure').forEach(f => { if (f.querySelectorAll('img').length === 1 && !f.querySelector('svg')) f.classList.add('pc-afloat'); });

  /* keep each floated photo with its text (and a heading just above) */
  $$('.pc-float').forEach(f => {
    const k = el('div', 'pc-keep'); const nx = f.nextElementSibling; const pv = f.previousElementSibling;
    f.parentNode.insertBefore(k, f);
    if (pv && pv.matches('.notes-h2, .notes-h3')) k.appendChild(pv);
    k.appendChild(f); if (nx && nx.matches('.notes-p, .notes-ul')) k.appendChild(nx);
  });

  /* ---------- cover page ---------- */
  const lo = a.outcomes.map((o, i) => '<tr><td class="n">' + (i + 1) + '</td><td>' + o + '</td><td class="b"><span></span></td></tr>').join('');
  const cover = el('div', 'pc-cover',
    '<div class="pc-brand"><img src="' + a.logo + '"><div><b>Engineering Science Scotland</b><span>engineeringsciencescotland.co.uk</span></div></div>' +
    '<div class="pc-kicker">' + a.levelLabel + ' Engineering Science &middot; ' + a.area + '</div>' +
    '<div class="pc-title">' + a.title + '</div><div class="pc-sub">Course notes</div>' +
    '<div class="pc-ver">Version: ' + a.version + '</div>' +
    '<div class="pc-nc"><div>Name<span class="ln" style="width:300px"></span></div><div>Class<span class="ln" style="width:130px"></span></div></div>' +
    '<div class="pc-lo-h">Learning outcomes</div><div class="pc-lo-i">Tick each box when you feel confident you can do it. Come back to this page before your unit test.</div>' +
    '<table class="pc-lo"><tr><th colspan="2">BY THE END OF THIS TOPIC&hellip;</th><th>&#10003;</th></tr>' + lo + '</table>' +
    '<div class="pc-where"><div><strong>Where to write your answers:</strong> if you have access to a device, use the online course notes &mdash; you can type your answers into the answer panels and they are saved as you go. Otherwise, write your answers in your jotter, with the task and question number beside each answer.</div>' +
    '<div class="qr">' + a.qr + 'Scan for the online<br>course notes</div></div>');
  if (a.outcomes.length > 12) cover.classList.add('pc-many');
  if (a.outcomes.length > 16) cover.classList.add('pc-lots');
  wrap.insertBefore(cover, wrap.firstChild);
}
