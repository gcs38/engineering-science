// Site root, worked out from where this script is loaded (…/js/site.js)
var ESS_ROOT = (function () {
  var src = document.currentScript ? document.currentScript.src : '';
  return src ? src.replace(/js\/site\.js.*$/, '') : '/';
})();

// ── SIDEBAR TOGGLE ──
function toggleSection(id) {
  const children = document.getElementById(id + '-children');
  const chev = document.getElementById(id + '-chev');
  if (!children) return;
  const isOpen = children.classList.contains('open');
  children.classList.toggle('open', !isOpen);
  if (chev) chev.classList.toggle('open', !isOpen);
}

// ── ACTIVE NAV from URL ──
function setActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.sb-topic, .sb-subtopic').forEach(el => {
    const href = el.getAttribute('href') || '';
    const page = href.split('/').pop();
    if (page && path.endsWith(page)) {
      el.classList.add('active');
      const section = el.closest('.sb-children');
      if (section) {
        section.classList.add('open');
        const id = section.id.replace('-children', '');
        const chev = document.getElementById(id + '-chev');
        if (chev) chev.classList.add('open');
      }
    }
  });
}

// ── TEACHER AUTH ──
// The old password login has been retired: a password written in this file
// can be read by anyone. Teachers now request access by email (see
// teacher/login.html) and teacher documents are shared directly from
// Google Drive. Any old teacher page now sends visitors to that message.
function teacherLogin(event) { if (event) event.preventDefault(); }

function checkTeacherAuth() {
  window.location.href = ESS_ROOT + 'teacher/login.html';
}

function teacherLogout() {
  window.location.href = ESS_ROOT + 'index.html';
}

document.addEventListener('DOMContentLoaded', setActiveNav);

/* ============================================================
   RESOURCE STATUS
   Controls the Available / Not yet available badges on every
   topic index page.

   HOW TO UPDATE WHEN YOU UPLOAD A NEW RESOURCE:
   1. Open js/site.js in Notepad
   2. Find the topic below (e.g. 'pneumatics')
   3. Find the resource you've just uploaded (e.g. 'homework')
   4. Change 'soon' to 'available'
   5. Save the file and push via GitHub Desktop
   The badge on the index page updates automatically.

   RESOURCE KEYS:
   notes        = Course notes
   extension    = Extension tasks
   homework     = Homework assignment
   presentation = Teaching presentation
   practical    = Practical tasks and demonstrations
   ============================================================ */

var RESOURCE_STATUS = {
  'systems-approach':  { notes:'available', extension:'available', homework:'soon', presentation:'soon', practical:'soon' },
  'energy-efficiency': { notes:'available', extension:'available', homework:'soon', presentation:'soon', practical:'soon' },
  'roles-disciplines': { notes:'available', extension:'available', homework:'soon', presentation:'soon', practical:'soon' },
  'impacts':           { notes:'available', extension:'available', homework:'soon', presentation:'soon', practical:'soon' },
  'analogue':          { notes:'available', extension:'soon',      homework:'soon', presentation:'soon', practical:'soon' },
  'digital':           { notes:'available', extension:'soon',      homework:'soon', presentation:'soon', practical:'soon' },
  'control':           { notes:'available', extension:'soon',      homework:'soon', presentation:'soon', practical:'soon' },
  'drive-systems':     { notes:'available', extension:'soon',      homework:'soon', presentation:'soon', practical:'soon' },
  'pneumatics':        { notes:'available', extension:'soon',      homework:'soon', presentation:'available', practical:'soon' },
  'structures-forces': { notes:'available', extension:'soon',      homework:'soon', presentation:'soon', practical:'soon' },
  'materials':         { notes:'available', extension:'soon',      homework:'soon', presentation:'soon', practical:'soon' },

  // ── Higher (topic names start with 'higher-' so they never mix with National 5) ──
  'higher-systems-approach':   { notes:'available' },
  'higher-energy-efficiency':  { notes:'available' },
  'higher-roles-impacts':      { notes:'available' },
  'higher-analogue':           { notes:'available' },
  'higher-digital':            { notes:'available' },
  'higher-control':            { notes:'available' },
  'higher-drive-systems':      { notes:'available' },
  'higher-pneumatics':         { notes:'available' },
  'higher-structures-forces':  { notes:'available' },
  'higher-materials':          { notes:'available' },

  // ── Advanced Higher trial pages (ah/trial/) ──
  'ah-project-management': { notes:'available' },
  'ah-systems-energy': { notes:'available' },
  'ah-nodal-analysis': { notes:'available' },
  'ah-transistor-biasing': { notes:'available' },
  'ah-op-amps-oscillators': { notes:'available' },
  'ah-adc-dac': { notes:'available' },
  'ah-programmable-control': { notes:'available' },
  'ah-power-generation': { notes:'available' },
  'ah-drive-systems': { notes:'available' },
  'ah-shear-bending': { notes:'available' },
  'ah-bending-stress': { notes:'available' }
};

// Reads the TOPIC variable declared on each index page and sets badges accordingly
document.addEventListener('DOMContentLoaded', function () {
  if (typeof TOPIC === 'undefined') return;
  var status = RESOURCE_STATUS[TOPIC];
  if (!status) return;
  document.querySelectorAll('[data-resource]').forEach(function (card) {
    var key = card.getAttribute('data-resource');
    var badge = card.querySelector('.rtc-badge-auto');
    if (!badge || !status[key]) return;
    if (status[key] === 'available') {
      badge.className = 'rtc-badge';
      badge.textContent = 'Available';
    } else {
      badge.className = 'rtc-badge-unavailable';
      badge.textContent = 'Not yet available';
    }
  });
});

/* ============================================================
   UNIT TESTS
   Unit tests and their marking instructions are no longer on the
   website. They are kept in the restricted ESS Teacher Materials
   folder in Google Drive and shared directly with teachers.
   ============================================================ */


/* ============================================================
   TEACHER DOCUMENTS
   Controls the document cards on each Teacher Area topic page.

   HOW TO ADD A DOCUMENT:
   1. Upload the file to Google Drive
   2. Set sharing to "Anyone with the link can view"
   3. Copy the file ID from the share URL
   4. Find the topic and document key below
   5. Replace '' in id: '' with your file ID (keep the quotes)
   6. Change status: 'soon' to status: 'available'
   7. Save and push via GitHub Desktop

   DOCUMENT KEYS:
   notes_pdf         = Printable course notes (PDF)
   ext_marking       = Marking instructions — extension tasks
   hw_marking        = Marking instructions — homework
   ============================================================ */

var TEACHER_DOCS = {

  // ── Advanced Higher trial pages (ah/trial/) ─────────────────

  'ah-project-management': [
    { key: 'notes_pdf',         status: 'soon',      id: '',                      label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' }
  ],
  'ah-systems-energy': [
    { key: 'notes_pdf',         status: 'soon',      id: '',                      label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' }
  ],
  'ah-nodal-analysis': [
    { key: 'notes_pdf',         status: 'soon',      id: '',                      label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' }
  ],
  'ah-transistor-biasing': [
    { key: 'notes_pdf',         status: 'soon',      id: '',                      label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' }
  ],
  'ah-op-amps-oscillators': [
    { key: 'notes_pdf',         status: 'soon',      id: '',                      label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' }
  ],
  'ah-adc-dac': [
    { key: 'notes_pdf',         status: 'soon',      id: '',                      label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' }
  ],
  'ah-programmable-control': [
    { key: 'notes_pdf',         status: 'soon',      id: '',                      label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' }
  ],
  'ah-power-generation': [
    { key: 'notes_pdf',         status: 'soon',      id: '',                      label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' }
  ],
  'ah-drive-systems': [
    { key: 'notes_pdf',         status: 'soon',      id: '',                      label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' }
  ],
  'ah-shear-bending': [
    { key: 'notes_pdf',         status: 'soon',      id: '',                      label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' }
  ],
  'ah-bending-stress': [
    { key: 'notes_pdf',         status: 'soon',      id: '',                      label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' }
  ],

  // ── Higher ─────────────────────────────────────────────────

  'higher-analogue': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
  ],

  'higher-digital': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
  ],

  'higher-structures-forces': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
  ],

  'higher-roles-impacts': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
  ],

  'higher-energy-efficiency': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
  ],

  'higher-systems-approach': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
  ],

  'higher-drive-systems': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
  ],

  'higher-pneumatics': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
  ],

  'higher-control': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
  ],

  'higher-materials': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
  ],

  // ── Engineering Contexts ──────────────────────────────────

  'systems-approach': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
    { key: 'ext_marking',       status: 'soon',      id: '',                              label: 'Marking instructions \u2014 extension tasks', icon: '\u2705' },
    { key: 'hw_marking',        status: 'soon',      id: '',                              label: 'Marking instructions \u2014 homework',        icon: '\u2705' },
  ],
  'energy-efficiency': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
    { key: 'ext_marking',       status: 'soon',      id: '',                              label: 'Marking instructions \u2014 extension tasks', icon: '\u2705' },
    { key: 'hw_marking',        status: 'soon',      id: '',                              label: 'Marking instructions \u2014 homework',        icon: '\u2705' },
  ],
  'roles-disciplines': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
    { key: 'ext_marking',       status: 'soon',      id: '',                              label: 'Marking instructions \u2014 extension tasks', icon: '\u2705' },
    { key: 'hw_marking',        status: 'soon',      id: '',                              label: 'Marking instructions \u2014 homework',        icon: '\u2705' },
  ],
  'impacts': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
    { key: 'ext_marking',       status: 'soon',      id: '',                              label: 'Marking instructions \u2014 extension tasks', icon: '\u2705' },
    { key: 'hw_marking',        status: 'soon',      id: '',                              label: 'Marking instructions \u2014 homework',        icon: '\u2705' },
  ],

  // ── Electronics and Control ───────────────────────────────

  'analogue': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
    { key: 'ext_marking',       status: 'soon',      id: '',                              label: 'Marking instructions \u2014 extension tasks', icon: '\u2705' },
    { key: 'hw_marking',        status: 'soon',      id: '',                              label: 'Marking instructions \u2014 homework',        icon: '\u2705' },
  ],
  'digital': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
    { key: 'ext_marking',       status: 'soon',      id: '',                              label: 'Marking instructions \u2014 extension tasks', icon: '\u2705' },
    { key: 'hw_marking',        status: 'soon',      id: '',                              label: 'Marking instructions \u2014 homework',        icon: '\u2705' },
  ],
  'control': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
    { key: 'ext_marking',       status: 'soon',      id: '',                              label: 'Marking instructions \u2014 extension tasks', icon: '\u2705' },
    { key: 'hw_marking',        status: 'soon',      id: '',                              label: 'Marking instructions \u2014 homework',        icon: '\u2705' },
  ],

  // ── Mechanisms and Structures ─────────────────────────────

  'drive-systems': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
    { key: 'ext_marking',       status: 'soon', id: '', label: 'Marking instructions \u2014 extension tasks', icon: '\u2705' },
    { key: 'hw_marking',        status: 'soon',      id: '',                              label: 'Marking instructions \u2014 homework',        icon: '\u2705' },
  ],
  'pneumatics': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
    { key: 'ext_marking',       status: 'soon',      id: '',                              label: 'Marking instructions \u2014 extension tasks', icon: '\u2705' },
    { key: 'hw_marking',        status: 'soon',      id: '',                              label: 'Marking instructions \u2014 homework',        icon: '\u2705' },
  ],
  'structures-forces': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
    { key: 'ext_marking',       status: 'soon',      id: '',                              label: 'Marking instructions \u2014 extension tasks', icon: '\u2705' },
    { key: 'hw_marking',        status: 'soon',      id: '',                              label: 'Marking instructions \u2014 homework',        icon: '\u2705' },
  ],
  'materials': [
    { key: 'notes_pdf',         status: 'available', id: '', page: 'course-notes.pdf', label: 'Printable course notes \u2014 PDF',           icon: '\uD83D\uDDA8' },
    { key: 'notes_answers',     status: 'available', id: '', page: 'answers.html',     label: 'Answers to course notes',                   icon: '\u2705' },
    { key: 'ext_marking',       status: 'soon',      id: '',                              label: 'Marking instructions \u2014 extension tasks', icon: '\u2705' },
    { key: 'hw_marking',        status: 'soon',      id: '',                              label: 'Marking instructions \u2014 homework',        icon: '\u2705' },
  ]

};

/* ============================================================
   PRINTABLE COURSE NOTES: FOUR VERSIONS
   Page counts for each topic's four printable PDFs, in the order
   Full, Condensed (with tasks), Condensed (without tasks), Tasks only.
   Files in each topic folder:
     course-notes-full.pdf      Full (space to write answers)
     course-notes.pdf           Condensed (with tasks)
     course-notes-no-tasks.pdf  Condensed (without tasks)
     course-notes-tasks.pdf     Tasks only (learning outcomes and the tasks, to answer on paper)
   Remake the PDFs and update the page counts whenever the notes change.
   ============================================================ */
var PRINT_VERSIONS = {
  "systems-approach": [20, 9, 5, 4],
  "energy-efficiency": [34, 15, 7, 7],
  "roles-disciplines": [15, 9, 5, 3],
  "impacts": [19, 9, 5, 3],
  "analogue": [52, 26, 14, 9],
  "digital": [27, 15, 9, 7],
  "control": [32, 20, 13, 6],
  "drive-systems": [27, 14, 7, 5],
  "pneumatics": [40, 18, 10, 5],
  "structures-forces": [29, 18, 12, 8],
  "materials": [20, 10, 7, 3],
  "higher-systems-approach": [29, 14, 10, 3],
  "higher-energy-efficiency": [28, 13, 8, 5],
  "higher-roles-impacts": [23, 11, 8, 4],
  "higher-analogue": [72, 34, 18, 14],
  "higher-digital": [37, 18, 10, 7],
  "higher-control": [45, 26, 18, 6],
  "higher-drive-systems": [55, 24, 15, 8],
  "higher-materials": [47, 24, 16, 7],
  "higher-pneumatics": [35, 21, 9, 5],
  "higher-structures-forces": [52, 28, 17, 13]
};

/* ============================================================
   TOPIC PAGE CARDS
   Sets the Available / Not yet available badges on the
   Printable course notes and Answers to course notes cards on each
   topic index page.
   - Printable notes and Answers: set in TEACHER_DOCS below
     (keys notes_pdf and notes_answers). For a Google Drive file use
     id: 'FILE-ID'; for a page on this site (the locked HTML answers)
     use page: 'answers.html'. Then set status: 'available'.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  if (typeof TOPIC === 'undefined') return;

  function markAvailable(card, badge) {
    card.style.opacity = '1';
    badge.className = 'rtc-badge';
    badge.textContent = 'Available';
  }

  // Printable course notes + Answers to course notes (Google Drive PDFs)
  var docs = (typeof TEACHER_DOCS !== 'undefined') ? TEACHER_DOCS[TOPIC] : null;
  document.querySelectorAll('[data-doc]').forEach(function (card) {
    if (!docs) return;
    var key = card.getAttribute('data-doc');
    var doc = docs.find(function (d) { return d.key === key; });
    var badge = card.querySelector('.rtc-badge-unavailable');
    var pv = (typeof PRINT_VERSIONS !== 'undefined') ? PRINT_VERSIONS[TOPIC] : null;
    if (key === 'notes_pdf' && pv && doc && doc.status === 'available') {
      // Four versions of the printable notes, each with its page count
      var files = ['course-notes-full.pdf', 'course-notes.pdf', 'course-notes-no-tasks.pdf', 'course-notes-tasks.pdf'];
      var names = ['Full', 'Condensed<br>(with tasks)', 'Condensed<br>(without tasks)', 'Tasks only'];
      var box = document.createElement('div');
      box.className = card.className + ' rtc-print3';
      box.setAttribute('data-doc', 'notes_pdf');
      var img = card.querySelector('.rtc-photo');
      box.innerHTML = (img ? img.outerHTML : '') +
        '<div class="rtc-title">Printable course notes</div>' +
        '<div class="rtc-sub">A4 PDFs, ready to print. Choose a version:</div>' +
        '<div class="rtc-p3-list">' + files.map(function (f, i) {
          if (pv[i] == null) return '';
          return '<a class="rtc-p3" href="' + f + '" target="_blank" rel="noopener"><span class="rtc-p3-name">' + names[i] + '</span><span class="rtc-p3-pages">' + pv[i] + ' pages</span></a>';
        }).join('') + '</div>';
      card.parentNode.replaceChild(box, card);
      if (!document.getElementById('rtc-p3-style')) {
        var st = document.createElement('style'); st.id = 'rtc-p3-style';
        st.textContent = '.rtc-print3{cursor:default;opacity:1!important}.rtc-print3:hover{transform:none}' +
          '.rtc-p3-list{width:100%;display:flex;flex-direction:column;gap:6px;margin-top:10px}' +
          '.rtc-p3{display:flex;justify-content:space-between;align-items:center;gap:8px;border:1px solid var(--teal-100);background:var(--teal-50);border-radius:8px;padding:6px 8px;text-decoration:none;color:var(--gray-900);text-align:left;font-size:12px;font-weight:500;line-height:1.3}' +
          '.rtc-p3:hover{border-color:var(--teal-400);background:#fff}.rtc-p3-name{white-space:nowrap}' +
          '.rtc-p3-pages{font-size:11px;font-weight:700;color:var(--teal-800);background:#fff;border-radius:20px;padding:2px 8px;white-space:nowrap}';
        document.head.appendChild(st);
      }
      return;
    }
    if (doc && doc.status === 'available' && doc.page && badge) {
      // A page on this site (e.g. the locked HTML answers)
      card.href = doc.page;
      if (/\.pdf$/i.test(doc.page)) card.target = '_blank';
      card.onclick = null;
      card.removeAttribute('onclick');
      markAvailable(card, badge);
    } else if (doc && doc.status === 'available' && doc.id && badge) {
      card.href = 'https://drive.google.com/file/d/' + doc.id + '/view';
      card.target = '_blank';
      card.onclick = null;
      card.removeAttribute('onclick');
      markAvailable(card, badge);
    }
  });


});

function renderTeacherDocs(topicKey, containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;
  var docs = TEACHER_DOCS[topicKey];
  if (!docs) return;
  var html = '';
  docs.forEach(function(doc) {
    var available = doc.status === 'available' && doc.id && doc.id !== 'REPLACE_WITH_DRIVE_ID';
    var href = available ? 'https://drive.google.com/file/d/' + doc.id + '/view' : '#';
    var badge = available
      ? '<span class="rtc-badge">Available</span>'
      : '<span class="rtc-badge-unavailable" style="display:inline-block;font-size:10px;font-weight:500;background:#fef2f2;color:#b91c1c;padding:2px 7px;border-radius:20px;margin-top:6px;">Not yet available</span>';
    html += '<a href="' + href + '" ' + (available ? 'target="_blank"' : '') + ' class="resource-type-card' + (available ? '' : ' teacher-only') + '" style="text-align:center;' + (available ? '' : 'opacity:0.5;pointer-events:none;') + '">' +
      '<div class="rtc-icon">' + doc.icon + '</div>' +
      '<div class="rtc-title">' + doc.label + '</div>' +
      badge +
      '</a>';
  });
  container.innerHTML = html;
}

/* ============================================================
   SITEWIDE UI
   Development banner, feedback button, and pop-out feedback panel.
   Set SHOW_BANNER = false when the site is complete.
   ============================================================ */

(function () {

  var SHOW_BANNER    = false;
  var FEEDBACK_EMAIL = 'engineeringsciencescotland@gmail.com';

  // ---- Pop-out feedback panel (shared by banner link and floating button) ----
  function injectFeedbackPanel() {
    if (document.getElementById('essfb-overlay')) return;

    var style = document.createElement('style');
    style.textContent =
      '.essfb-overlay{display:none;position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:100000;align-items:center;justify-content:center;padding:20px;}' +
      '.essfb-overlay.open{display:flex;}' +
      '.essfb-panel{background:#fff;border-radius:14px;max-width:420px;width:100%;padding:28px 26px 24px;box-shadow:0 20px 60px rgba(0,0,0,.35);position:relative;font-family:inherit;}' +
      '.essfb-close{position:absolute;top:12px;right:14px;background:none;border:none;font-size:22px;line-height:1;color:#94a3b8;cursor:pointer;padding:4px 6px;}' +
      '.essfb-close:hover{color:#334155;}' +
      '.essfb-panel h3{margin:0 0 12px;font-size:18px;color:#0f766e;}' +
      '.essfb-panel p{margin:0 0 18px;font-size:14px;line-height:1.6;color:#475569;}' +
      '.essfb-email{display:flex;align-items:center;justify-content:center;gap:8px;background:#0f766e;color:#fff;font-size:14px;font-weight:700;padding:12px 18px;border-radius:9px;text-decoration:none;transition:background .15s;}' +
      '.essfb-email:hover{background:#0d9488;}';
    document.head.appendChild(style);

    var overlay = document.createElement('div');
    overlay.className = 'essfb-overlay';
    overlay.id = 'essfb-overlay';
    overlay.addEventListener('click', function(e){ if (e.target === overlay) closeFeedbackPanel(); });
    overlay.innerHTML =
      '<div class="essfb-panel">' +
        '<button class="essfb-close" onclick="window.ESSFeedback.close()" aria-label="Close">&times;</button>' +
        '<h3>Help us improve this site</h3>' +
        '<p>Spotted a typo, a broken link, a confusing explanation, or an outright mistake? Every report &mdash; however small &mdash; helps us make these notes better for every pupil and teacher who uses them. We read every message.</p>' +
        '<a class="essfb-email" href="mailto:' + FEEDBACK_EMAIL + '?subject=ESS%20Website%20Feedback">&#x2709;&#xFE0F; ' + FEEDBACK_EMAIL + '</a>' +
      '</div>';
    document.body.appendChild(overlay);
  }

  function openFeedbackPanel(e) {
    if (e) e.preventDefault();
    injectFeedbackPanel();
    document.getElementById('essfb-overlay').classList.add('open');
  }
  function closeFeedbackPanel() {
    var overlay = document.getElementById('essfb-overlay');
    if (overlay) overlay.classList.remove('open');
  }
  window.ESSFeedback = { open: openFeedbackPanel, close: closeFeedbackPanel };

  if (SHOW_BANNER) {
    var bannerStyle = [
      'display:flex', 'align-items:center', 'justify-content:center',
      'gap:12px', 'flex-wrap:wrap', 'background:#ffd000',
      'border-bottom:1px solid #e6bb00', 'padding:5px 20px',
      'font-size:12px', 'color:#5c3d00', 'font-family:inherit',
      'text-align:center', 'position:sticky', 'top:0', 'z-index:999',
      'width:100%', 'box-sizing:border-box'
    ].join(';');
    var linkStyle = 'color:#5c3d00;font-weight:normal;text-decoration:underline;cursor:pointer';
    var banner = document.createElement('div');
    banner.setAttribute('style', bannerStyle);
    banner.innerHTML =
      '<span>&#x1F6A7; This site is under active development &mdash; some resources are not yet available.</span>' +
      '<a href="#" onclick="window.ESSFeedback.open(event)" style="' + linkStyle + '">Spotted an issue? Let us know.</a>';
    var main = document.querySelector('.main');
    if (main) main.insertBefore(banner, main.firstChild);
  }

  var btnStyle = [
    'position:fixed', 'bottom:24px', 'right:24px', 'z-index:9999',
    'display:inline-flex', 'align-items:center', 'justify-content:center', 'gap:7px',
    'width:120px', 'box-sizing:border-box',
    'background:#0f766e', 'color:white', 'font-size:13px', 'font-weight:700',
    'font-family:inherit', 'padding:12px 14px', 'border-radius:999px',
    'box-shadow:0 4px 14px rgba(0,0,0,0.18)', 'text-decoration:none',
    'transition:background 0.2s, transform 0.15s', 'cursor:pointer', 'border:none'
  ].join(';');

  var feedbackBtn = document.createElement('a');
  feedbackBtn.href = '#';
  feedbackBtn.addEventListener('click', function(e){ window.ESSFeedback.open(e); });
  feedbackBtn.setAttribute('style', btnStyle);
  feedbackBtn.innerHTML = '&#x2709;&#xFE0F; Feedback';
  feedbackBtn.title = 'Report an issue or send feedback about this site';
  feedbackBtn.addEventListener('mouseover', function(){ this.style.background='#0d9488'; this.style.transform='translateY(-2px)'; });
  feedbackBtn.addEventListener('mouseout',  function(){ this.style.background='#0f766e'; this.style.transform='translateY(0)'; });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function(){ document.body.appendChild(feedbackBtn); });
  } else {
    document.body.appendChild(feedbackBtn);
  }

  // ---- About ESS pop-out (same style as the feedback panel) ----
  function openAboutPanel(e) {
    if (e) e.preventDefault();
    injectFeedbackPanel();              // makes sure the shared panel styles exist
    var overlay = document.getElementById('essab-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'essfb-overlay';
      overlay.id = 'essab-overlay';
      overlay.addEventListener('click', function(ev){ if (ev.target === overlay) closeAboutPanel(); });
      overlay.innerHTML =
        '<div class="essfb-panel" style="max-height:90vh;overflow-y:auto;font-size:13.5px;width:min(980px,94vw);max-width:none;box-sizing:border-box;">' +
          '<style>' +
          '#essab-overlay .essab-team{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:6px 0 18px;}' +
          '#essab-overlay .essab-person{border:1px solid #DEDDD9;border-radius:12px;padding:16px 14px 12px;display:flex;flex-direction:column;align-items:center;text-align:center;}' +
          '#essab-overlay .essab-pw{position:relative;width:92px;height:92px;margin-bottom:10px;}' +
          '#essab-overlay .essab-photo{width:92px;height:92px;border-radius:50%;object-fit:cover;display:block;}' +
          '#essab-overlay .essab-badge{position:absolute;right:-18px;bottom:-4px;width:38px;height:38px;filter:drop-shadow(0 1px 3px rgba(0,0,0,.18));}' +
          '#essab-overlay h5{margin:0 0 2px;font-size:15.5px;color:#1C1C1A;}' +
          '#essab-overlay .essab-role{font-size:12.5px;color:#0F6E56;font-weight:600;margin-bottom:10px;}' +
          '#essab-overlay .essab-bio{text-align:left;border-top:1px solid #DEDDD9;padding-top:10px;}' +
          '#essab-overlay .essab-bio p{font-size:12.5px;line-height:1.55;margin:0 0 8px;}' +
          '@media (max-width:760px){#essab-overlay .essab-team{grid-template-columns:minmax(0,1fr);}}' +
        '</style>' +
          '<button class="essfb-close" onclick="window.ESSAbout.close()" aria-label="Close">&times;</button>' +
          '<h3>About Engineering Science Scotland</h3>' +
          '<p>Engineering Science Scotland (ESS) is a free online resource for National 5 and Higher Engineering Science, written by three Engineering Science teachers to support teachers and pupils in schools across Scotland. Advanced Higher is being worked on.</p>' +
          '<p>It brings together course notes, simulators, printable resources and answers, with the aim of making Engineering Science easier to teach, easier to learn, and open to more pupils in more schools.</p>' +
          '<p>The site has been developed thanks to the generous funders of the Edinburgh Computing &amp; Engineering Science in Schools (ECSES) project, which exists to broaden access to digital and engineering futures.</p>' +
          '<p>Whilst AI has been used to structure the site and compile some information, everything has been thoroughly checked (and often re-written) by people. All materials follow the Qualifications Scotland course specifications for Engineering Science.</p>' +
          '<h4 style="margin:18px 0 8px;font-size:14px;">Meet the team</h4>' +
          '<div class="essab-team">' +
          '<section class="essab-person">' +
            '<div class="essab-pw"><img class="essab-photo" src="' + ESS_ROOT + 'images/team/graham-sanderson.jpg" alt="Graham Sanderson"><img class="essab-badge" src="' + ESS_ROOT + 'images/team/badge-imeche.png" alt="IMechE logo"></div>' +
            '<h5>Graham Sanderson</h5><div class="essab-role">George Watson&rsquo;s College</div>' +
            '<div class="essab-bio"><p>Graham is a mechanical engineering graduate who spent 16 years in various manufacturing industries in a range of technical and managerial roles. During that time he became a chartered member of the Institution of Mechanical Engineers (IMechE) and gained an MBA. He moved into teaching in 2004, and teaching Engineering Science has been a highlight ever since. He brings that industry experience to ESS, helping pupils see how what they learn in class is used by real engineers.</p><p><strong>Favourite engineering:</strong> canal locks. An early, yet-to-be-beaten example of levers and gears, and of how to lift a 65&nbsp;000&nbsp;kg barge 6&nbsp;m upwards without electricity!</p></div>' +
          '</section>' +
          '<section class="essab-person">' +
            '<div class="essab-pw"><img class="essab-photo" src="' + ESS_ROOT + 'images/team/ashley-kimber.jpg" alt="Ashley Kimber"><img class="essab-badge" src="' + ESS_ROOT + 'images/team/badge-qs.png" alt="Qualifications Scotland logo"></div>' +
            '<h5>Ashley Kimber</h5><div class="essab-role">Craigmount High School</div>' +
            '<div class="essab-bio"><p>Ashley swapped circuit boards for classrooms almost as soon as he&rsquo;d finished his degree in electrical and electronic engineering. Since then he has taught across a wide range of CDT courses and taken on a variety of leadership roles in schools in Fife and Edinburgh. Engineering Science has always been closest to his heart, so much so that he has spent the last 20 years writing SQA exams and assignments.</p><p><strong>Favourite engineering:</strong> has to be the transistor. The building block of the modern world.</p></div>' +
          '</section>' +
          '<section class="essab-person">' +
            '<div class="essab-pw"><img class="essab-photo" src="' + ESS_ROOT + 'images/team/peter-strain.jpg" alt="Peter Strain"><img class="essab-badge" src="' + ESS_ROOT + 'images/team/badge-qs.png" alt="Qualifications Scotland logo"></div>' +
            '<h5>Peter Strain</h5><div class="essab-role">Bearsden Academy</div>' +
            '<div class="essab-bio"><p>A Design and Technology teacher since 2010, Peter has held strategic STEM leadership roles and worked extensively in national assessment as a Qualifications Scotland Team Leader. He is passionate about widening access to Engineering Science, most visibly through the NoStrain Simulation suite: free, browser-based engineering tools, built into this site, that support pupils and departments nationwide without cost barriers.</p><p><strong>Favourite engineering:</strong> the bicycle. Over a century of structural, aerodynamic and mechanical refinement, and still the most efficient machine for turning human effort into speed.</p></div>' +
          '</section>' +
          '</div>' +
          '<h4 style="margin:16px 0 6px;font-size:14px;">Terms of use</h4>' +
          '<p><strong>Free for educational use.</strong> Everything on Engineering Science Scotland is free for schools, colleges, teachers, pupils and parents to use for education. It must not be used in any profit-making situation (for example selling it, including it in paid-for courses, tutoring or products, or putting it behind a paywall) without written permission from Engineering Science Scotland.</p>' +
          '<h4 style="margin:16px 0 6px;font-size:14px;">Get in touch</h4>' +
          '<p style="margin-bottom:6px;">We&rsquo;d love to hear from you, especially if:</p>' +
          '<ul style="margin:0 0 10px 18px;padding:0;font-size:13px;line-height:1.6;color:inherit;">' +
            '<li>you&rsquo;ve spotted a typo, a broken link, a confusing explanation or a mistake;</li>' +
            '<li>you have an idea for a resource, or a suggestion to improve the site;</li>' +
            '<li>you&rsquo;re using ESS with your classes and would like to tell us how it&rsquo;s going;</li>' +
            '<li><strong>you could help us develop materials for Advanced Higher</strong>, which is coming next.</li>' +
          '</ul>' +
          '<p>Every message is read.</p>' +
          '<a class="essfb-email" href="mailto:' + FEEDBACK_EMAIL + '?subject=About%20ESS">&#x2709;&#xFE0F; ' + FEEDBACK_EMAIL + '</a>' +
        '</div>';
      document.body.appendChild(overlay);
    }
    overlay.classList.add('open');
  }
  function closeAboutPanel() {
    var overlay = document.getElementById('essab-overlay');
    if (overlay) overlay.classList.remove('open');
    if ((location.hash || '').toLowerCase() === '#about' && window.history && history.replaceState) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  }
  window.ESSAbout = { open: openAboutPanel, close: closeAboutPanel };
  // A link ending #about (e.g. engineeringsciencescotland.co.uk/#about) opens About ESS straight away
  function aboutFromHash() {
    if ((location.hash || '').toLowerCase() === '#about') openAboutPanel();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aboutFromHash);
  else aboutFromHash();
  window.addEventListener('hashchange', aboutFromHash);
  // ---- User guide pop-out (same style as About ESS) ----
  function openGuidePanel(e) {
    if (e) e.preventDefault();
    injectFeedbackPanel();
    var overlay = document.getElementById('essug-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'essfb-overlay';
      overlay.id = 'essug-overlay';
      overlay.addEventListener('click', function(ev){ if (ev.target === overlay) closeGuidePanel(); });
      overlay.innerHTML =
        '<div class="essfb-panel essug-panel" style="max-height:90vh;overflow-y:auto;font-size:13.5px;width:min(760px,94vw);max-width:none;box-sizing:border-box;">' +
          '<button class="essfb-close" onclick="window.ESSGuide.close()" aria-label="Close">&times;</button>' +
          '<h3>User guide</h3><p>Engineering Science Scotland (ESS) is a free resource for Engineering Science in Scottish schools, with everything a class needs to work through the course and a password-protected area for teachers.</p><h4>What&rsquo;s on the site</h4><ul><li><strong>National 5: complete.</strong> All 11 topics have course notes, printable notes, answers to the course notes, and unit tests with marking instructions (in the Teacher area).</li><li><strong>Higher: complete.</strong> All 10 topics have course notes, printable notes and answers to the course notes. Unit tests and marking instructions are available in the Teacher area but have not yet been verified. The Higher notes build on the National 5 notes, so pupils can look back at those for a reminder.</li><li><strong>Advanced Higher: being worked on.</strong> The Advanced Higher notes are being written now and will be added when they are ready.</li></ul><p>ESS is written by teachers to follow the Qualifications Scotland course specifications, but it is not yet endorsed by Qualifications Scotland.</p><h4>The course notes: the heart of the site</h4><p>The online course notes are the main part of ESS. Each topic&rsquo;s notes take pupils through the content step by step, with explanations, diagrams, worked examples, built-in simulators, tasks and design challenges.</p><p><strong>They&rsquo;re designed to be taught from</strong> &mdash; shown on a projector or smartboard so you can talk the class through explanations, go over worked examples and demonstrate the simulators live, then set the tasks that follow. <strong>They also work for independent study:</strong> each topic is self-contained, so pupils can work through the notes on their own for catch-up, homework, working at their own pace or revision.</p><h4>Finding your way around</h4><p>Click <strong>National 5</strong> or <strong>Higher</strong> at the top of any page to see that level&rsquo;s topics. Each topic page has up to four cards:</p><ul><li><strong>Course notes</strong> &mdash; the main online notes.</li><li><strong>Printable course notes</strong> &mdash; A4 PDFs in three versions (see below).</li><li><strong>Simulator</strong> &mdash; for topics that have one.</li><li><strong>Answers to course notes</strong> &mdash; all the answers for the topic on one page, locked with a password.</li></ul><p>Each level also has <strong>Assessment</strong> pages (assignment and exam advice, with past papers, past assignments and marking instructions), the <strong>Data booklet</strong> and <strong>Top tips</strong>. All the simulators are gathered on the <strong>Simulators</strong> page (top of the page).</p><h4>National 5 Revision (new)</h4><p>The <strong>Revision</strong> button (on the home page and the National 5 page) opens an exam revision module for National 5, written by Ash Kimber. Pupils can choose from:</p><ul><li><strong>Theory questions</strong> &mdash; quick-fire questions on every topic, as flashcards or scored multiple choice.</li><li><strong>Calculations</strong> &mdash; past-paper calculation and logic questions with their original values or freshly generated new values, each with Qualifications Scotland-style marking instructions, plus worksheets that get harder step by step.</li><li><strong>Written questions</strong> &mdash; past-paper describe, explain, draw and complete questions on electronic circuits, microcontrollers and flowcharts, and pneumatics, with the marking instructions.</li></ul><p>Nothing needs to be installed or logged into, so it works well for revision at home and on phones.</p><p><strong>Paper Builder (bonus):</strong> teachers can open the National 5 Paper Builder from the <strong>Teacher area</strong> (under National 5 in Teacher resources) to make test papers, homework, worksheets and full unique 110-mark prelims (with alternative numbers and scenarios, all matched to the QS specification) from the past-paper question bank, as PDF or Word files, with your school&rsquo;s name and crest if you add them. This is an extra to the ESS unit tests, not a replacement: the unit tests and marking instructions in Teacher resources were carefully written and checked for every topic, and remain the recommended end-of-unit assessments. The Paper Builder is ideal for extra practice, re-tests, homework and prelims.</p><h4>Learning outcomes</h4><p>Each topic&rsquo;s course notes open with a <strong>Learning outcomes</strong> box: a list of &ldquo;I can&hellip;&rdquo; statements for the topic. Pupils tick each one when they feel confident, and the box shows how many they&rsquo;ve ticked. Each outcome has a <strong>Go to section</strong> link to the matching part of the notes. Outcomes that are not examined are shown in grey.</p><h4>How pupils complete the tasks</h4><ul><li><strong>Answers save automatically</strong> in the browser on that device, so pupils can close the page and carry on later on the same device.</li><li><strong>Handing in work:</strong> <strong>Download my answers (PDF)</strong> creates a PDF of the pupil&rsquo;s name and answers to submit through Teams, Google Classroom or email.</li><li><strong>Moving between devices:</strong> answers aren&rsquo;t stored online, but every downloaded answers PDF carries a hidden copy of all the pupil&rsquo;s answers and learning outcome ticks. On another device, pupils click <strong>Load my answers</strong> (in the &ldquo;Your answers to tasks&rdquo; box before the first task) and choose that PDF to carry on where they left off. Pupils should keep the original downloaded file &mdash; a PDF edited and re-saved in another app may lose its hidden answers.</li><li><strong>Shared devices:</strong> other pupils using the same browser profile could see saved answers, so ask pupils to download their answers at the end of each lesson.</li><li><strong>Simulators</strong> are built into many tasks; use the full-screen button for more space.</li></ul><h4>Checking answers</h4><p>Each topic has its own <strong>answers password</strong>, so teachers decide when pupils can check their work. Once a pupil enters it, they can:</p><ul><li>use the <strong>Show answer</strong> button that appears under each task in the course notes, to check their work as they go (pupils are asked to try a task before revealing its answer), or <strong>Show all</strong> answers at once &mdash; useful on the smartboard; or</li><li>open the <strong>Answers to course notes</strong> page for the whole topic.</li></ul><p>Teachers can find every topic&rsquo;s answers password in the Teacher area. Once a pupil knows a password it may spread around the class, so release it only when you&rsquo;re happy for everyone to see the answers.</p><h4>Printable notes: three versions</h4><p>Every National 5 and Higher topic has printable notes in four versions. Choose the one that suits the class (the topic page shows how many pages each one is):</p><ul><li><strong>Full</strong> &mdash; the complete notes with space to write answers, so pupils can work on paper instead of a device.</li><li><strong>Condensed (with tasks)</strong> &mdash; the same notes and tasks in fewer pages, without answer spaces; pupils write their answers in their jotters.</li><li><strong>Condensed (without tasks)</strong> &mdash; the notes only, useful for revision.</li><li><strong>Tasks only</strong> &mdash; the learning outcomes and the tasks, without the notes, packed into as few pages as possible (no task is split over two pages unless it is longer than a page). Investigations and design challenges are left out. Pupils answer on plain paper or in their jotters.</li></ul><p>The printable notes start with a <strong>cover sheet</strong>: space for the pupil&rsquo;s name and class, and the learning outcomes with tick boxes for pupils to track their progress. QR codes open the online notes and each simulator on a phone or tablet.</p><h4>The Teacher area</h4><p>Click <strong>Teacher area</strong> (top right), then <strong>Open teacher resources</strong>, and enter the <strong>teacher password</strong> we send to verified teachers. There you&rsquo;ll find the answers passwords for every topic, the teacher copies of the answers, the unit tests and their marking instructions (National 5 complete; Higher available but not yet verified), and a summary of all the learning outcomes for course planning. <strong>Please never share the teacher password, or any of these files, with pupils.</strong></p><h4>Suggested ways to use ESS</h4><ul><li><strong>Teaching from the front</strong> with the course notes on the projector or smartboard.</li><li><strong>Classwork:</strong> pupils work through the tasks on their own devices, checking answers when you release the password.</li><li><strong>Working on paper:</strong> the Full printable notes, for pupils without a device.</li><li><strong>Independent study</strong> for catch-up, homework or working at their own pace.</li><li><strong>Self-assessment</strong> with the learning outcome ticks.</li><li><strong>End of topic:</strong> the unit test and marking instructions from the Teacher area.</li><li><strong>Revision</strong> with the National 5 Revision module, the condensed printable notes and the past papers.</li></ul><h4>Terms of use</h4><p><strong>Free for educational use.</strong> Everything on Engineering Science Scotland is free for schools, colleges, teachers, pupils and parents to use for education. It must not be used in any profit-making situation (for example selling it, including it in paid-for courses, tutoring or products, or putting it behind a paywall) without written permission from Engineering Science Scotland.</p><h4>Feedback and help</h4><p>If you spot a mistake, a broken link or anything confusing, or have an idea for something new, please use the <strong>Feedback</strong> button or email us. We&rsquo;d also love to hear from anyone who could help develop materials for <strong>Advanced Higher</strong>.</p>' +
          '<a class="essfb-email" href="mailto:' + FEEDBACK_EMAIL + '?subject=ESS%20user%20guide">&#x2709;&#xFE0F; ' + FEEDBACK_EMAIL + '</a>' +
        '</div>';
      var st = document.createElement('style');
      st.textContent = '.essug-panel h4{margin:16px 0 6px;font-size:14px;color:#0f766e;}.essug-panel ul{margin:0 0 10px 18px;padding:0;}.essug-panel li{margin:3px 0;line-height:1.55;}.essug-panel p{line-height:1.6;}';
      document.head.appendChild(st);
      document.body.appendChild(overlay);
    }
    overlay.classList.add('open');
    var pnl = overlay.querySelector('.essug-panel'); if (pnl) pnl.scrollTop = 0;
  }
  function closeGuidePanel() {
    var overlay = document.getElementById('essug-overlay');
    if (overlay) overlay.classList.remove('open');
  }
  window.ESSGuide = { open: openGuidePanel, close: closeGuidePanel };
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeGuidePanel(); });

  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') { closeAboutPanel(); closeFeedbackPanel(); }
  });

  // ---- Topbar tidy-up: logo, level tabs, About button ----
  // Runs after every other page script so nothing overwrites it.
  function tidyTopbar() {
    // Logo: same image and wording on every page
    var logoMark = document.querySelector('.topbar .logo-mark');
    if (logoMark) {
      var img = document.createElement('img');
      img.src = ESS_ROOT + 'images/logo.png';
      img.alt = 'Engineering Science Scotland logo';
      img.style.cssText = 'height:34px;width:auto;display:block;';
      logoMark.replaceWith(img);
    }
    var logoTitle = document.querySelector('.topbar .logo-title');
    var logoSub   = document.querySelector('.topbar .logo-sub');
    if (logoTitle) logoTitle.textContent = 'Engineering Science';
    if (logoSub) {
      logoSub.innerHTML = 'SCOTLAND'.split('').map(function(c){ return '<span>' + c + '</span>'; }).join('');
      logoSub.classList.add('logo-sub-spread');
      logoSub.setAttribute('aria-label', 'Scotland');
    }

    // Level tabs: each opens that level's landing page (Advanced Higher material coming soon)
    var onHigher = /\/higher\//.test(location.pathname);
    document.querySelectorAll('.level-tab').forEach(function (tab) {
      var href  = tab.getAttribute('href') || '';
      var level = tab.getAttribute('data-level') || '';
      if (level === 'n5' || /(^|\/)n5\//.test(href)) tab.setAttribute('href', ESS_ROOT + 'n5/index.html');
      if (level === 'higher' || /(^|\/)higher\//.test(href)) {
        tab.setAttribute('href', ESS_ROOT + 'higher/index.html');
        tab.classList.toggle('active', onHigher);
        return;
      }
      if (level === 'ah' || /(^|\/)ah\//.test(href)) {
        // Advanced Higher landing page (material coming soon)
        tab.setAttribute('href', ESS_ROOT + 'ah/index.html');
        tab.classList.remove('active', 'level-tab-disabled');
        tab.removeAttribute('aria-disabled');
        tab.removeAttribute('tabindex');
        tab.title = 'Advanced Higher (material coming soon)';
      }
    });

    // About ESS button, to the left of the Teacher area button
    var right = document.querySelector('.topbar .topbar-right');
    if (right && !document.getElementById('ess-about-btn')) {
      var about = document.createElement('button');
      about.type = 'button';
      about.className = 'teacher-btn';
      about.id = 'ess-about-btn';
      about.innerHTML = '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.2" stroke="currentColor" stroke-width="1.3"/><path d="M8 7.2v4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="8" cy="4.9" r="0.8" fill="currentColor"/></svg><span class="tb-label">About ESS</span>';
      about.addEventListener('click', openAboutPanel);
      right.insertBefore(about, right.firstChild);
      var guide = document.createElement('button');
      guide.type = 'button';
      guide.className = 'teacher-btn';
      guide.id = 'ess-guide-btn';
      guide.innerHTML = '<svg viewBox="0 0 16 16" fill="none"><path d="M3 2.5h7.5a2 2 0 012 2v9H5a2 2 0 01-2-2v-9z" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 5.5h4.5M5.5 8h4.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg><span class="tb-label">User Guide</span>';
      guide.addEventListener('click', openGuidePanel);
      right.insertBefore(guide, about);
      var sims = document.createElement('a');
      sims.className = 'teacher-btn';
      sims.id = 'ess-sims-btn';
      sims.href = ESS_ROOT + 'simulators.html';
      sims.innerHTML = '<svg viewBox="0 0 16 16" fill="none"><rect x="1.8" y="3" width="12.4" height="8.4" rx="1.4" stroke="currentColor" stroke-width="1.3"/><path d="M6.7 5.4v3.6l3-1.8-3-1.8z" fill="currentColor"/><path d="M5.5 13.6h5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg><span class="tb-label">Simulators</span>';
      right.insertBefore(sims, about);   // order: User Guide, Simulators, About ESS, Teacher area
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function(){ setTimeout(tidyTopbar, 0); });
  } else {
    setTimeout(tidyTopbar, 0);
  }

})();


/* ============================================================
   COURSE NOTES: answer tools (load answers from a PDF on another
   device; reveal model answers after the topic password).
   The topics it is switched on for are listed in js/answer-tools.js.
   ============================================================ */
(function () {
  if (!/\/course-notes\.html$/.test(location.pathname)) return;
  function load() {
    var s = document.createElement('script');
    s.src = ESS_ROOT + 'js/answer-tools.js';
    document.body.appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load); else load();
})();


/* ============================================================
   HIGHER: NOTES STILL TO BE CHECKED
   Every Higher topic's notes have now been checked except those
   listed in NOTES_TO_CHECK below. For each listed topic the site adds:
   - a "to be checked" tag beside it in the left-hand menu
   - a warning at the top of its topic, course notes and answers pages

   WHEN A TOPIC HAS BEEN CHECKED:
   1. Open js/site.js in Notepad
   2. Delete its line from NOTES_TO_CHECK below
   3. Save and push via GitHub Desktop
   ============================================================ */
var NOTES_TO_CHECK = {
};

(function () {
  var css = document.createElement('style');
  css.textContent =
    '.esschk-draft{color:#c2410c;font-size:9.5px;font-weight:600;margin-left:6px;text-transform:uppercase;letter-spacing:.04em;opacity:.85;}' +
    '.esschk-banner{border-radius:10px;padding:10px 14px;margin:0 0 18px;font-size:13px;line-height:1.55;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;}';
  document.head.appendChild(css);

  function keyFromPath(path) {
    var m = path.match(/higher\/[a-z-]+\/([a-z-]+)\/(index\.html|course-notes\.html|answers\.html)?$/);
    return m ? 'higher-' + m[1] : null;
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Left-hand menu: "to be checked" tag beside each listed topic
    var sb = document.getElementById('sidebar');
    if (sb) {
      sb.querySelectorAll('a.sb-subtopic').forEach(function (a) {
        var key = keyFromPath(a.getAttribute('href') || '');
        if (!key || !NOTES_TO_CHECK[key] || a.querySelector('.esschk-draft')) return;
        var span = document.createElement('span');
        span.className = 'esschk-draft'; span.textContent = 'to be checked';
        span.title = 'These notes have not yet been checked';
        a.appendChild(span);
      });
    }

    // Higher topic pages: explain when the printable notes will appear
    if (/\/higher\/[a-z-]+\/[a-z-]+\/index\.html$|\/higher\/[a-z-]+\/[a-z-]+\/$/.test(location.pathname)) {
      var pc = document.querySelector('.resource-type-card[data-doc="notes_pdf"]');
      var ps = pc && pc.querySelector('.rtc-sub');
      if (ps && pc.querySelector('.rtc-badge-unavailable')) ps.textContent = 'Printable notes will be made available when all of the sections are complete and checked.';
    }

    // 2. Warning at the top of the listed topic's pages
    var key = keyFromPath(location.pathname);
    if (!key || !NOTES_TO_CHECK[key] || document.querySelector('.esschk-banner')) return;
    var host = document.querySelector('.notes-wrap') || document.querySelector('.content');
    if (!host) return;
    var ban = document.createElement('div');
    ban.className = 'esschk-banner';
    ban.innerHTML = '&#x26A0;&#xFE0F; <strong>To be checked.</strong> These notes are complete and ready to use, but they have not yet been checked by a second Engineering Science teacher. Please use the Feedback button to tell us about anything that needs to be fixed or could be improved.';
    var after = host.querySelector('.back-link');
    if (after && after.nextSibling) host.insertBefore(ban, after.nextSibling); else host.insertBefore(ban, host.firstChild);
  });
})();

/* ============================================================
   TERMS OF USE
   A one-line notice added to the footer of every page (or to the
   bottom of pages without a footer). Change the wording here.
   ============================================================ */
var ESS_TERMS = 'All content on Engineering Science Scotland is free for educational use. It must not be used in any profit-making situation without written permission.';
document.addEventListener('DOMContentLoaded', function () {
  if (document.querySelector('.ess-terms')) return;
  var st = document.createElement('style');
  st.textContent = '.ess-terms{font-size:11.5px;line-height:1.5;color:#94a3b8;}' +
    '.footer .ess-terms{flex-basis:100%;order:3;margin-top:6px;}' +
    '.footer{flex-wrap:wrap;}' +
    'div.ess-terms-solo{text-align:center;padding:14px 20px 18px;border-top:1px solid #e2e8f0;background:#fff;}';
  document.head.appendChild(st);
  var t = document.createElement('div');
  t.className = 'ess-terms';
  t.innerHTML = '&#x1F4D8; ' + ESS_TERMS;
  var f = document.querySelector('footer.footer, .footer');
  if (f) f.appendChild(t);
  else { t.className += ' ess-terms-solo'; document.body.appendChild(t); }
});
