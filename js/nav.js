function buildSidebar(level, depth) {
  var d = depth || "../../";

  // Inject hamburger button into topbar (mobile only)
  // Runs after DOM is ready; safe to call multiple times
  document.addEventListener('DOMContentLoaded', function() {
    // Section names link to their overview pages (the separate Overview links were removed)
    if (!document.getElementById('sb-section-link-css')) {
      var st = document.createElement('style'); st.id = 'sb-section-link-css';
      st.textContent = '.sb-section-btn{cursor:default;}' +
        '.sb-section-link{text-decoration:none;flex:1;min-width:0;}' +
        '.sb-section-link:hover{text-decoration:underline;}' +
        '.sb-section-link.active{color:var(--teal-600);}' +
        '.sb-chev-btn{background:none;border:none;cursor:pointer;padding:2px 4px;margin:-2px -4px -2px 8px;line-height:1;}';
      document.head.appendChild(st);
    }
    // Highlight the section name when its overview page is open
    document.querySelectorAll('.sb-section-link').forEach(function (a) {
      var h = a.getAttribute('href') || '';
      var tail = h.replace(/^(\.\.\/)+/, '');
      if (tail && location.pathname.replace(/\/$/, '/index.html').endsWith('/' + tail)) a.classList.add('active');
    });

    if (document.getElementById('mob-menu-btn')) return; // already added

    // GoatCounter analytics
    var gc = document.createElement('script');
    gc.setAttribute('data-goatcounter', 'https://engineeringsciencescotland.goatcounter.com/count');
    gc.async = true;
    gc.src = 'https://gc.zgo.at/count.js';
    document.head.appendChild(gc);

    // Replace SVG logo-mark with custom logo image
    var logoMark = document.querySelector('.logo-mark');
    if (logoMark) {
      var img = document.createElement('img');
      img.src = d + 'images/logo.png';
      img.alt = 'Engineering Science Scotland logo';
      img.style.cssText = 'height:34px;width:auto;display:block;';
      logoMark.replaceWith(img);
    }

    // Update logo text: "Engineering Science" on top, "S C O T L A N D" below
    var logoTitle = document.querySelector('.logo-title');
    var logoSub   = document.querySelector('.logo-sub');
    if (logoTitle) logoTitle.textContent = 'Engineering Science';
    if (logoSub)   logoSub.textContent   = 'S C O T L A N D';

    // Create overlay
    var overlay = document.createElement('div');
    overlay.className = 'mob-overlay';
    overlay.id = 'mob-overlay';
    overlay.addEventListener('click', closeMobileMenu);
    document.body.appendChild(overlay);

    // Create hamburger button and insert at start of topbar
    var btn = document.createElement('button');
    btn.className = 'mob-menu-btn';
    btn.id = 'mob-menu-btn';
    btn.setAttribute('aria-label', 'Open navigation menu');
    btn.innerHTML = '<span></span>';
    btn.addEventListener('click', toggleMobileMenu);
    var topbar = document.querySelector('.topbar');
    if (topbar) topbar.insertBefore(btn, topbar.firstChild);
  });

  function toggleMobileMenu() {
    var sidebar = document.querySelector('.sidebar');
    var overlay = document.getElementById('mob-overlay');
    if (!sidebar || !overlay) return;
    var isOpen = sidebar.classList.contains('mob-open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      sidebar.classList.add('mob-open');
      overlay.classList.add('open');
    }
  }

  function closeMobileMenu() {
    var sidebar = document.querySelector('.sidebar');
    var overlay = document.getElementById('mob-overlay');
    if (sidebar) sidebar.classList.remove('mob-open');
    if (overlay) overlay.classList.remove('open');
  }

  // Close drawer when any sidebar link is tapped
  document.addEventListener('click', function(e) {
    if (e.target.closest && e.target.closest('.sidebar a')) {
      closeMobileMenu();
    }
  });

  var n5 = `
    <div class="sb-group-title">Course Contents</div>
    <div class="sb-section">
      <div class="sb-section-btn">
        <a class="sb-section-title sb-section-link" href="${d}n5/contexts/index.html" title="Open the Engineering contexts overview">Engineering contexts</a>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('ctx-n5')" aria-label="Show or hide the Engineering contexts topics"><span class="sb-chevron open" id="ctx-n5-chev">›</span></button>
      </div>
      <div class="sb-children open" id="ctx-n5-children">
        <a class="sb-subtopic" href="${d}n5/contexts/systems-approach/index.html">The systems approach</a>
        <a class="sb-subtopic" href="${d}n5/contexts/energy-efficiency/index.html">Energy and efficiency</a>
        <a class="sb-subtopic" href="${d}n5/contexts/roles-disciplines/index.html">Engineering roles and disciplines</a>
        <a class="sb-subtopic" href="${d}n5/contexts/impacts/index.html">Impacts of engineering</a>
      </div>
    </div>
    <div class="sb-section">
      <div class="sb-section-btn">
        <a class="sb-section-title sb-section-link" href="${d}n5/electronics/index.html" title="Open the Electronics and control overview">Electronics &amp; control</a>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('elec-n5')" aria-label="Show or hide the Electronics and control topics"><span class="sb-chevron open" id="elec-n5-chev">›</span></button>
      </div>
      <div class="sb-children open" id="elec-n5-children">
        <a class="sb-subtopic" href="${d}n5/electronics/analogue/index.html">Analogue electronics</a>
        <a class="sb-subtopic" href="${d}n5/electronics/digital/index.html">Digital electronics</a>
        <a class="sb-subtopic" href="${d}n5/electronics/control/index.html">Control systems</a>
      </div>
    </div>
    <div class="sb-section">
      <div class="sb-section-btn">
        <a class="sb-section-title sb-section-link" href="${d}n5/mechanisms/index.html" title="Open the Mechanisms and structures overview">Mechanisms &amp; structures</a>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('mech-n5')" aria-label="Show or hide the Mechanisms and structures topics"><span class="sb-chevron open" id="mech-n5-chev">›</span></button>
      </div>
      <div class="sb-children open" id="mech-n5-children">
        <a class="sb-subtopic" href="${d}n5/mechanisms/drive-systems/index.html">Drive systems</a>
        <a class="sb-subtopic" href="${d}n5/mechanisms/pneumatics/index.html">Pneumatics</a>
        <a class="sb-subtopic" href="${d}n5/mechanisms/structures-forces/index.html">Structures and forces</a>
        <a class="sb-subtopic" href="${d}n5/mechanisms/materials/index.html">Materials</a>
      </div>
    </div>
    <div class="sb-group-title">Course Assessment</div>
    <div class="sb-assess">
      <a class="sb-subtopic" href="${d}n5/assignment/index.html">The assignment</a>
      <a class="sb-subtopic" href="${d}n5/exam/index.html">The exam</a>
      <a class="sb-subtopic" href="${d}n5/data-booklet/N4-N5_Engineering-Science_Data-Booklet.pdf" target="_blank" rel="noopener" title="Qualifications Scotland data booklet (January 2026), opens as a PDF in a new tab">The data booklet</a>
      <a class="sb-subtopic sb-tips" href="${d}n5/top-tips/index.html">Top tips</a>
    </div>`;

  var higher = `
    <div class="sb-group-title">Course Contents</div>
    <div class="sb-section">
      <div class="sb-section-btn">
        <a class="sb-section-title sb-section-link" href="${d}higher/contexts/index.html" title="Open the Engineering contexts overview">Engineering contexts</a>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('ctx-h')" aria-label="Show or hide the Engineering contexts topics"><span class="sb-chevron open" id="ctx-h-chev">›</span></button>
      </div>
      <div class="sb-children open" id="ctx-h-children">
        <a class="sb-subtopic" href="${d}higher/contexts/systems-approach/index.html">The systems approach</a>
        <a class="sb-subtopic" href="${d}higher/contexts/energy-efficiency/index.html">Energy and efficiency</a>
        <a class="sb-subtopic" href="${d}higher/contexts/roles-impacts/index.html">Engineering roles and impacts</a>
      </div>
    </div>
    <div class="sb-section">
      <div class="sb-section-btn">
        <a class="sb-section-title sb-section-link" href="${d}higher/electronics/index.html" title="Open the Electronics and control overview">Electronics &amp; control</a>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('elec-h')" aria-label="Show or hide the Electronics and control topics"><span class="sb-chevron open" id="elec-h-chev">›</span></button>
      </div>
      <div class="sb-children open" id="elec-h-children">
        <a class="sb-subtopic" href="${d}higher/electronics/analogue/index.html">Analogue electronics</a>
        <a class="sb-subtopic" href="${d}higher/electronics/digital/index.html">Digital electronics</a>
        <a class="sb-subtopic" href="${d}higher/electronics/control/index.html">Programmable control</a>
      </div>
    </div>
    <div class="sb-section">
      <div class="sb-section-btn">
        <a class="sb-section-title sb-section-link" href="${d}higher/mechanisms/index.html" title="Open the Mechanisms and structures overview">Mechanisms &amp; structures</a>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('mech-h')" aria-label="Show or hide the Mechanisms and structures topics"><span class="sb-chevron open" id="mech-h-chev">›</span></button>
      </div>
      <div class="sb-children open" id="mech-h-children">
        <a class="sb-subtopic" href="${d}higher/mechanisms/drive-systems/index.html">Drive systems</a>
        <a class="sb-subtopic" href="${d}higher/mechanisms/pneumatics/index.html">Pneumatics</a>
        <a class="sb-subtopic" href="${d}higher/mechanisms/structures-forces/index.html">Structures and forces</a>
        <a class="sb-subtopic" href="${d}higher/mechanisms/materials/index.html">Materials</a>
      </div>
    </div>
    <div class="sb-group-title">Course Assessment</div>
    <div class="sb-assess">
      <a class="sb-subtopic" href="${d}higher/assignment/index.html">The assignment</a>
      <a class="sb-subtopic" href="${d}higher/exam/index.html">The exam</a>
      <a class="sb-subtopic" href="${d}higher/data-booklet/NH_Engineering-Science_Data-Booklet.pdf" target="_blank" rel="noopener" title="Qualifications Scotland data booklet (January 2026), opens as a PDF in a new tab">The data booklet</a>
      <a class="sb-subtopic sb-tips" href="${d}higher/top-tips/index.html">Top tips</a>
    </div>`;

  var ah = `
    <div class="sb-section">
      <div class="sb-section-btn">
        <a class="sb-section-title sb-section-link" href="${d}ah/project-management/index.html" title="Open the Project management overview">Project management</a>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('pm-ah')" aria-label="Show or hide the Project management topics"><span class="sb-chevron open" id="pm-ah-chev">›</span></button>
      </div>
      <div class="sb-children open" id="pm-ah-children">
        <a class="sb-subtopic" href="${d}ah/project-management/gantt/index.html">Gantt charts</a>
        <a class="sb-subtopic" href="${d}ah/project-management/critical-path/index.html">Critical path analysis</a>
        <a class="sb-subtopic" href="${d}ah/project-management/cost/index.html">Cost management</a>
      </div>
    </div>
    <div class="sb-section">
      <div class="sb-section-btn">
        <a class="sb-section-title sb-section-link" href="${d}ah/electronics/index.html" title="Open the Electronics and control overview">Electronics &amp; control</a>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('elec-ah')" aria-label="Show or hide the Electronics and control topics"><span class="sb-chevron open" id="elec-ah-chev">›</span></button>
      </div>
      <div class="sb-children open" id="elec-ah-children">
        <a class="sb-subtopic" href="${d}ah/electronics/kirchhoff/index.html">Kirchhoff's laws</a>
        <a class="sb-subtopic" href="${d}ah/electronics/transistor/index.html">Transistor biasing</a>
        <a class="sb-subtopic" href="${d}ah/electronics/op-amp/index.html">Op-amp oscillators</a>
        <a class="sb-subtopic" href="${d}ah/electronics/adc-dac/index.html">ADC and DAC</a>
        <a class="sb-subtopic" href="${d}ah/electronics/power/index.html">Power generation</a>
      </div>
    </div>
    <div class="sb-section">
      <div class="sb-section-btn">
        <a class="sb-section-title sb-section-link" href="${d}ah/mechanisms/index.html" title="Open the Mechanisms and structures overview">Mechanisms &amp; structures</a>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('mech-ah')" aria-label="Show or hide the Mechanisms and structures topics"><span class="sb-chevron open" id="mech-ah-chev">›</span></button>
      </div>
      <div class="sb-children open" id="mech-ah-children">
        <a class="sb-subtopic" href="${d}ah/mechanisms/shear-bending/index.html">Shear force and bending moments</a>
        <a class="sb-subtopic" href="${d}ah/mechanisms/second-moment/index.html">Second moment of area</a>
        <a class="sb-subtopic" href="${d}ah/mechanisms/beam-deflection/index.html">Beam deflection</a>
      </div>
    </div>`;

  // Advanced Higher trial pages (ah/trial/). Reached only from the 'trial' button on the Site development page.
  var ahtrial = `
    <div class="sb-group-title">Advanced Higher (trial)</div>
    <div class="sb-section">
      <div class="sb-section-btn">
        <span class="sb-section-title">Project management</span>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('pm-aht')" aria-label="Show or hide the Project management topics"><span class="sb-chevron open" id="pm-aht-chev">›</span></button>
      </div>
      <div class="sb-children open" id="pm-aht-children">
        <a class="sb-subtopic" href="${d}ah/trial/project-management/index.html">Engineering Project Management</a>
        <a class="sb-subtopic" href="${d}ah/trial/systems-energy/index.html">Systems, Energy and Calculations</a>
      </div>
    </div>
    <div class="sb-section">
      <div class="sb-section-btn">
        <span class="sb-section-title">Electronics &amp; control</span>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('elec-aht')" aria-label="Show or hide the Electronics &amp; control topics"><span class="sb-chevron open" id="elec-aht-chev">›</span></button>
      </div>
      <div class="sb-children open" id="elec-aht-children">
        <a class="sb-subtopic" href="${d}ah/trial/nodal-analysis/index.html">Nodal Analysis</a>
        <a class="sb-subtopic" href="${d}ah/trial/transistor-biasing/index.html">Transistor Biasing</a>
        <a class="sb-subtopic" href="${d}ah/trial/op-amps-oscillators/index.html">Op-Amps and Oscillators</a>
        <a class="sb-subtopic" href="${d}ah/trial/adc-dac/index.html">A-D and D-A Conversion</a>
        <a class="sb-subtopic" href="${d}ah/trial/programmable-control/index.html">Programmable Control</a>
        <a class="sb-subtopic" href="${d}ah/trial/power-generation/index.html">Generation and Transmission</a>
      </div>
    </div>
    <div class="sb-section">
      <div class="sb-section-btn">
        <span class="sb-section-title">Mechanisms &amp; structures</span>
        <button type="button" class="sb-chev-btn" onclick="toggleSection('mech-aht')" aria-label="Show or hide the Mechanisms &amp; structures topics"><span class="sb-chevron open" id="mech-aht-chev">›</span></button>
      </div>
      <div class="sb-children open" id="mech-aht-children">
        <a class="sb-subtopic" href="${d}ah/trial/drive-systems/index.html">Drive Systems</a>
        <a class="sb-subtopic" href="${d}ah/trial/shear-bending/index.html">Shear Force and Bending Moment</a>
        <a class="sb-subtopic" href="${d}ah/trial/bending-stress/index.html">Bending Stress and Deflection</a>
      </div>
    </div>
    <div class="sb-group-title">Course Assessment</div>
    <div class="sb-assess">
      <a class="sb-subtopic" href="${d}ah/trial/project/index.html">The project</a>
      <a class="sb-subtopic" href="${d}ah/trial/exam/index.html">The exam</a>
      <a class="sb-subtopic" href="${d}ah/trial/data-booklet/NAH_Engineering-Science_Data-Booklet.pdf" target="_blank" rel="noopener" title="Qualifications Scotland data booklet, opens as a PDF in a new tab">The data booklet</a>
      <a class="sb-subtopic sb-tips" href="${d}ah/trial/top-tips/index.html">Top tips</a>
    </div>`;

  var map = {n5: n5, higher: higher, ah: ah, ahtrial: ahtrial};
  return map[level] || n5;
}

/* Desktop auto-hiding sidebar.
   On computers with a mouse (and a screen wider than 768px) the menu stays
   out of the way. A "Menu" tab runs down the left edge: moving the mouse to
   the left edge, or onto the tab, slides the menu in; moving the mouse away
   slides it out again. Keyboard users can Tab to the menu tab and press
   Enter. Touch screens and phones keep the existing behaviour. */
(function () {
  if (!window.matchMedia) return;
  var mq = window.matchMedia('(min-width: 769px) and (hover: hover) and (pointer: fine)');
  var root = document.documentElement;
  root.classList.add('sb-autohide');

  function setup() {
    var sb = document.querySelector('.sidebar');
    if (!sb) { root.classList.remove('sb-autohide'); return; }
    if (document.getElementById('sb-edge-tab')) return;

    var tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'sb-edge-tab';
    tab.id = 'sb-edge-tab';
    tab.setAttribute('aria-label', 'Show the navigation menu');
    tab.setAttribute('aria-expanded', 'false');
    tab.innerHTML = '<span>&#9776;&nbsp; Menu</span>';
    document.body.appendChild(tab);

    var timer = null;
    function active() { return mq.matches; }
    function open() {
      if (!active()) return;
      clearTimeout(timer);
      sb.classList.add('sb-peek');
      tab.setAttribute('aria-expanded', 'true');
    }
    function closeSoon(delay) {
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (sb.matches(':hover') || sb.contains(document.activeElement)) return;
        sb.classList.remove('sb-peek');
        tab.setAttribute('aria-expanded', 'false');
      }, delay == null ? 350 : delay);
    }

    tab.addEventListener('mouseenter', open);
    tab.addEventListener('click', function () {
      if (sb.classList.contains('sb-peek')) { sb.classList.remove('sb-peek'); tab.setAttribute('aria-expanded', 'false'); }
      else { open(); var f = sb.querySelector('a, button'); if (f && document.activeElement === tab) f.focus(); }
    });
    sb.addEventListener('mouseenter', open);
    sb.addEventListener('mouseleave', function () { closeSoon(); });
    sb.addEventListener('focusin', open);
    sb.addEventListener('focusout', function () { closeSoon(150); });
    document.addEventListener('mousemove', function (e) {
      if (e.clientX <= 8 && e.clientY > 52) open();
    }, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sb.classList.contains('sb-peek')) { sb.classList.remove('sb-peek'); tab.setAttribute('aria-expanded', 'false'); }
    });
    var onChange = function () { if (!mq.matches) sb.classList.remove('sb-peek'); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
