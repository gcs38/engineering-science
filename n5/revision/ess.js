/* Engineering Science Scotland: site wrapper for the National 5 Revision module (written by Ash Kimber).
   Ash's module (index.html) is kept exactly as he sends it, apart from ONE line in its <head>:
       <script src="ess.js"></script>
   Everything ESS-specific lives in this file, so a new version from Ash can simply replace index.html
   (and pictures/ if it has changed) and the line above is added back if it is missing.

   What this file does:
   Ash's module calls its teacher tools the "Teacher Zone"; on ESS they are the "Paper Builder", part of the
   Teacher area, so this file relabels them (button, hover text and page heading).
   1. Pupils: hides the Paper Builder (Teacher Zone) button, so the page is the pupil revision tool only.
   2. Teachers: shows the Paper Builder after the teacher password has been checked. The password is the
      one used on teacher/resources.html; it is checked against that page's encrypted file list, so it
      stays correct if the teacher password is changed there. Opening the module from the Teacher
      resources page (same tab) carries the password over, so teachers are not asked again.
      Address for teachers: n5/revision/?zone=teacher
   3. Adds the standard ESS top bar (logo, level tabs, User Guide, Simulators, About ESS, Teacher area,
      Feedback button) from js/site.js and css/style.css, so navigation matches the rest of the site,
      and the GoatCounter page count. Only the top-bar rules are taken from style.css, so the site's
      styles cannot change the look of Ash's module.
   Note: this keeps the Paper Builder out of pupils' way; it is not strong security (the question bank
   and marking instructions are in the pupil side anyway). */
(function () {
  var PW_KEY = 'ess-teacher-pw';                 // same key as teacher/resources.html
  var RESOURCES = '../../teacher/resources.html';
  var wantTeacher = /[?&]zone=teacher\b/.test(location.search);

  // 1. hide the Paper Builder (Teacher Zone) button straight away (before the page draws)
  var hide = document.createElement('style');
  hide.id = 'ess-hide-tz';
  hide.textContent = '#paperHeaderBtn{display:none!important}';
  document.head.appendChild(hide);

  // 3a. GoatCounter
  if (location.protocol !== 'file:') {
    var gc = document.createElement('script');
    gc.async = true; gc.src = 'https://gc.zgo.at/count.js';
    gc.setAttribute('data-goatcounter', 'https://engineeringsciencescotland.goatcounter.com/count');
    document.head.appendChild(gc);
  }

  var css = document.createElement('style');
  css.textContent =
    'body{padding-top:var(--ess-tb,57px)}' +
    '.topbar{z-index:1000;font-family:"Segoe UI",Calibri,Arial,sans-serif;visibility:hidden}' +
    '.topbar.ess-ready{visibility:visible}' +
    '.topbar a{text-decoration:none}' +
    '.ess-pb-sub{margin:4px 0 14px;font-size:13.5px;line-height:1.55;color:#0F6E56}.ess-pb-sub a{color:#085041}' +
    '.ess-tz{max-width:440px;margin:40px auto;padding:26px 24px;background:#fff;border:1px solid #cbd5e1;border-top:5px solid #E8710A;border-radius:14px;text-align:center;font-family:"DM Sans",Arial,sans-serif}' +
    '.ess-tz h2{margin:0 0 6px;font-size:20px;color:#1C1C1A}.ess-tz p{margin:0 0 14px;font-size:13.5px;color:#64748b;line-height:1.55}' +
    '.ess-tz input{width:100%;box-sizing:border-box;padding:10px 12px;font-size:15px;text-align:center;border:1px solid #cbd5e1;border-radius:9px;margin-bottom:10px;font-family:inherit}' +
    '.ess-tz button{width:100%;padding:11px;font-size:14px;font-weight:600;color:#fff;background:#1D9E75;border:0;border-radius:9px;cursor:pointer;font-family:inherit}' +
    '.ess-tz button:disabled{opacity:.6;cursor:wait}.ess-tz .err{min-height:18px;margin-top:10px;font-size:12.5px;color:#b91c1c}' +
    '.ess-tz a{color:#0F6E56}';
  document.head.appendChild(css);

  // 3b. the site script (top-bar buttons, User Guide, About ESS, Feedback), loaded in order like any other page
  if (location.protocol !== 'file:') document.write('<script src="../../js/site.js"><\/script>');

  // 3c. the top-bar rules from the site stylesheet, applied only to the top bar
  function topbarCSS() {
    return fetch('../../css/style.css').then(function (r) { return r.text(); }).then(function (txt) {
      var sh = new CSSStyleSheet(); sh.replaceSync(txt.replace(/@import[^;]+;/g, ''));
      var want = /topbar|logo|level-tab|teacher-btn|tb-label|#ess-(guide|about|tips|sims)-btn/;
      function pick(rules) {
        var out = '';
        Array.prototype.forEach.call(rules, function (r) {
          if (r.type === 1) {
            if (r.selectorText.trim() === ':root') { out += '.topbar{' + r.style.cssText + '}'; return; }
            var keep = r.selectorText.split(',').filter(function (x) { return want.test(x); });
            if (keep.length) out += keep.join(',') + '{' + r.style.cssText + '}';
          } else if (r.type === 4) {
            var inner = pick(r.cssRules);
            if (inner) out += '@media ' + r.media.mediaText + '{' + inner + '}';
          }
        });
        return out;
      }
      var st = document.createElement('style'); st.id = 'ess-topbar-css';
      st.textContent = pick(sh.cssRules);
      document.head.appendChild(st);
    }).catch(function () {}).then(function () {
      var tb = document.querySelector('.topbar'); if (!tb) return;
      tb.classList.add('ess-ready');
      var fit = function () { document.documentElement.style.setProperty('--ess-tb', tb.offsetHeight + 'px'); };
      fit(); window.addEventListener('resize', fit);
    });
  }

  // ---- teacher password check (same method as teacher/resources.html) ----
  function b64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  var lockData = null;
  function getLock() {
    if (lockData) return Promise.resolve(lockData);
    return fetch(RESOURCES, { cache: 'no-cache' }).then(function (r) { return r.text(); }).then(function (t) {
      var m = /var ESS_TEACHER\s*=\s*(\{[^\n]*\})\s*;?/.exec(t);
      if (!m) throw new Error('no lock');
      lockData = JSON.parse(m[1]); return lockData;
    });
  }
  function check(pw) {
    pw = String(pw || '').trim().toLowerCase();
    if (!pw || !window.crypto || !crypto.subtle) return Promise.resolve(false);
    return getLock().then(function (L) {
      return crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']).then(function (base) {
        return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(L.s), iterations: L.it, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      }).then(function (key) {
        return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(L.i) }, key, b64(L.c));
      }).then(function () {
        try { sessionStorage.setItem(PW_KEY, pw); } catch (e) {}
        return true;
      });
    }).catch(function () { return false; });
  }

  function showTeacherZone(open) {
    var h = document.getElementById('ess-hide-tz'); if (h) h.remove();
    setTimeout(fitHeader, 0);
    var gate = document.getElementById('ess-tz-gate'); if (gate) gate.remove();
    var main = document.getElementById('mainContent'); if (main) main.style.display = '';
    if (open) { var b = document.getElementById('paperHeaderBtn'); if (b) b.click(); }
  }

  function gateForm() {
    var main = document.getElementById('mainContent');
    if (main) main.style.display = 'none';
    var d = document.createElement('div');
    d.className = 'ess-tz'; d.id = 'ess-tz-gate';
    d.innerHTML = '<h2>Paper Builder</h2><p>Part of the ESS Teacher area. Enter the Teacher area password to build worksheets, homework, class tests and prelims. Teachers can request the password from the <a href="../../teacher/login.html">Teacher area</a> page.</p><p>A bonus to the ESS unit tests, which remain available in <a href="../../teacher/resources.html">Teacher resources</a>.</p>' +
      '<form autocomplete="off"><input type="password" placeholder="Teacher password" aria-label="Teacher password"><button type="submit">Open the Paper Builder</button></form>' +
      '<div class="err"></div><p style="margin:14px 0 0"><a href="./">Pupils: go to the revision questions</a></p>';
    (main && main.parentNode ? main.parentNode : document.body).insertBefore(d, main || null);
    var f = d.querySelector('form'), inp = d.querySelector('input'), btn = d.querySelector('button'), err = d.querySelector('.err');
    f.addEventListener('submit', function (e) {
      e.preventDefault(); btn.disabled = true; err.textContent = 'Checking…';
      check(inp.value).then(function (ok) {
        btn.disabled = false;
        if (ok) showTeacherZone(true); else err.textContent = 'That password is not correct. Please try again.';
      });
    });
    inp.focus();
  }

  // Ash's "Teacher Zone" shown as the ESS "Paper Builder"
  var PB = 'Paper Builder';
  function relabel() {
    var b = document.getElementById('paperHeaderBtn');
    if (b) {
      if (b.title && b.title.indexOf('Teacher Zone') > -1) b.title = 'Paper Builder: build worksheets, homework, class tests and prelims';
      var sp = b.querySelector('span'); if (sp && sp.textContent !== PB) sp.textContent = PB;
    }
    document.querySelectorAll('.tz-title').forEach(function (t) {
      if (t.textContent.trim() === 'Teacher Zone') {
        t.textContent = PB;
        var sub = document.createElement('div'); sub.className = 'ess-pb-sub';
        sub.innerHTML = 'Build worksheets, homework, class tests and prelims. Part of the ESS <a href="../../teacher/resources.html">Teacher area</a>, and a bonus to the ESS unit tests, which remain available in Teacher resources.';
        t.parentNode.insertBefore(sub, t.nextSibling);
      }
    });
  }

  // Ash's second bar (module logo, Home/Topics button, quiz score, Paper Builder button):
  // hidden when it has nothing to show, i.e. the module's opening screen for pupils
  function fitHeader() {
    var h = document.querySelector('.header'); if (!h) return;
    var shown = ['paperHeaderBtn', 'homeHeaderBtn', 'headerScore'].some(function (id) {
      var e = document.getElementById(id); return e && getComputedStyle(e).display !== 'none';
    });
    var want = shown ? '' : 'none';
    if (h.style.display !== want) h.style.display = want;
  }

  document.addEventListener('DOMContentLoaded', function () {
    relabel(); fitHeader();
    new MutationObserver(function () { relabel(); fitHeader(); }).observe(document.body, { childList: true, subtree: true });
    ['paperHeaderBtn', 'homeHeaderBtn', 'headerScore'].forEach(function (id) {
      var e = document.getElementById(id); if (e) new MutationObserver(fitHeader).observe(e, { attributes: true, attributeFilter: ['style', 'class'] });
    });
    // Ash testing the file on his own computer: no site top bar, and everything shows, as before
    if (location.protocol === 'file:') { document.documentElement.style.setProperty('--ess-tb', '0px'); showTeacherZone(false); return; }

    // 3a. the standard ESS top bar (same markup as the other pages; site.js adds its buttons)
    var bar = document.createElement('nav');
    bar.className = 'topbar';
    bar.innerHTML = '<a href="../../index.html" class="logo"><img src="../../images/logo.png" alt="Engineering Science Scotland logo" style="height:34px;width:auto;display:block;"><div class="logo-text"><span class="logo-title">Engineering Science</span><span class="logo-sub">S C O T L A N D</span></div></a>' +
      '<div class="level-tabs"><a href="../index.html" class="level-tab active" data-level="n5">National 5</a><a href="../../higher/index.html" class="level-tab" data-level="higher">Higher</a><a href="../../ah/index.html" class="level-tab" data-level="ah">Advanced Higher</a></div>' +
      '<div class="topbar-right"><a href="../../teacher/login.html" class="teacher-btn"><svg viewBox="0 0 16 16" fill="none"><rect x="3" y="7" width="10" height="8" rx="1.5" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 7V5a2.5 2.5 0 015 0v2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>Teacher area</a></div>';
    document.body.insertBefore(bar, document.body.firstChild);
    topbarCSS();


    var saved = null; try { saved = sessionStorage.getItem(PW_KEY); } catch (e) {}
    if (saved) {
      check(saved).then(function (ok) {
        if (ok) showTeacherZone(wantTeacher);
        else if (wantTeacher) gateForm();
      });
    } else if (wantTeacher) gateForm();
  });
})();
