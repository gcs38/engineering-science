/* Engineering Science Scotland: site wrapper for the National 5 Revision module (written by Ash Kimber).
   Ash's module (index.html) is kept exactly as he sends it, apart from ONE line in its <head>:
       <script src="ess.js"></script>
   Everything ESS-specific lives in this file, so a new version from Ash can simply replace index.html
   (and pictures/ if it has changed) and the line above is added back if it is missing.

   What this file does:
   1. Pupils: hides the Teacher Zone button, so the page is the pupil revision tool only.
   2. Teachers: shows the Teacher Zone after the teacher password has been checked. The password is the
      one used on teacher/resources.html; it is checked against that page's encrypted file list, so it
      stays correct if the teacher password is changed there. Opening the module from the Teacher
      resources page (same tab) carries the password over, so teachers are not asked again.
      Address for teachers: n5/revision/?zone=teacher
   3. Adds a thin "Engineering Science Scotland > National 5 > Revision" bar at the top, and the
      GoatCounter page count used on the rest of the site.
   Note: this keeps the Teacher Zone out of pupils' way; it is not strong security (the question bank
   and marking instructions are in the pupil side anyway). */
(function () {
  var PW_KEY = 'ess-teacher-pw';                 // same key as teacher/resources.html
  var RESOURCES = '../../teacher/resources.html';
  var wantTeacher = /[?&]zone=teacher\b/.test(location.search);

  // 1. hide the Teacher Zone button straight away (before the page draws)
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
    '.ess-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:7px 18px;background:#085041;color:#E1F5EE;font:600 13px/1.4 "DM Sans",Arial,sans-serif;border-top:5px solid #E8710A}' +
    '.ess-bar a{color:#fff;text-decoration:none}.ess-bar a:hover{text-decoration:underline}.ess-bar .sep{opacity:.6;margin:0 6px}' +
    '.ess-bar .tz{font-weight:500;color:#FFD9B8}' +
    '.ess-tz{max-width:440px;margin:40px auto;padding:26px 24px;background:#fff;border:1px solid #cbd5e1;border-top:5px solid #E8710A;border-radius:14px;text-align:center;font-family:"DM Sans",Arial,sans-serif}' +
    '.ess-tz h2{margin:0 0 6px;font-size:20px;color:#1C1C1A}.ess-tz p{margin:0 0 14px;font-size:13.5px;color:#64748b;line-height:1.55}' +
    '.ess-tz input{width:100%;box-sizing:border-box;padding:10px 12px;font-size:15px;text-align:center;border:1px solid #cbd5e1;border-radius:9px;margin-bottom:10px;font-family:inherit}' +
    '.ess-tz button{width:100%;padding:11px;font-size:14px;font-weight:600;color:#fff;background:#1D9E75;border:0;border-radius:9px;cursor:pointer;font-family:inherit}' +
    '.ess-tz button:disabled{opacity:.6;cursor:wait}.ess-tz .err{min-height:18px;margin-top:10px;font-size:12.5px;color:#b91c1c}' +
    '.ess-tz a{color:#0F6E56}';
  document.head.appendChild(css);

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
    var tag = document.querySelector('.ess-bar .tz'); if (tag) tag.hidden = false;
    var gate = document.getElementById('ess-tz-gate'); if (gate) gate.remove();
    var main = document.getElementById('mainContent'); if (main) main.style.display = '';
    if (open) { var b = document.getElementById('paperHeaderBtn'); if (b) b.click(); }
  }

  function gateForm() {
    var main = document.getElementById('mainContent');
    if (main) main.style.display = 'none';
    var d = document.createElement('div');
    d.className = 'ess-tz'; d.id = 'ess-tz-gate';
    d.innerHTML = '<h2>Teacher Zone</h2><p>Enter the teacher password to make test papers, homework, worksheets and prelims. Teachers can request the password from the <a href="../../teacher/login.html">Teacher area</a> page.</p><p>A bonus to the ESS unit tests, which remain available in <a href="../../teacher/resources.html">Teacher resources</a>.</p>' +
      '<form autocomplete="off"><input type="password" placeholder="Teacher password" aria-label="Teacher password"><button type="submit">Open the Teacher Zone</button></form>' +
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

  document.addEventListener('DOMContentLoaded', function () {
    // 3b. the ESS bar
    var bar = document.createElement('div');
    bar.className = 'ess-bar';
    bar.innerHTML = '<span><a href="../../index.html">Engineering Science Scotland</a><span class="sep">›</span><a href="../index.html">National 5</a><span class="sep">›</span>Revision</span>' +
      '<span class="tz" hidden>Teacher Zone unlocked · <a href="../../teacher/resources.html">Teacher resources</a></span>';
    document.body.insertBefore(bar, document.body.firstChild);

    // Ash testing the file on his own computer: everything shows, as before
    if (location.protocol === 'file:') { showTeacherZone(false); return; }

    var saved = null; try { saved = sessionStorage.getItem(PW_KEY); } catch (e) {}
    if (saved) {
      check(saved).then(function (ok) {
        if (ok) showTeacherZone(wantTeacher);
        else if (wantTeacher) gateForm();
      });
    } else if (wantTeacher) gateForm();
  });
})();
