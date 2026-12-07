/* ============================================================
   ESS — exemplar aide-memoire viewer
   Used by the "Review and Reflect" final task at the end of each
   set of course notes. The thumbnail is blurred so pupils make
   their own aide-memoire first; clicking it opens the exemplar
   (no password needed).
   Markup (one per page):
     <button type="button" class="am-thumb" data-src="aide-memoire.html" data-title="Drive Systems">…</button>
   ============================================================ */
(function () {
  var css = ''
    + '.am-list{padding-left:22px;margin:8px 0 10px}'
    + '.am-list li{font-size:14px;color:var(--gray-600,#475569);line-height:1.7;margin-bottom:4px}'
    + '.am-cover{font-size:13px;color:var(--gray-600,#475569);line-height:1.7;margin:6px 0 4px}'
    + '.am-thumb{display:flex;align-items:center;gap:18px;width:100%;margin:12px 0 16px;padding:12px;background:#f8fafc;border:2px dashed var(--teal-400,#2dd4bf);border-radius:12px;cursor:pointer;text-align:left;font:inherit;color:inherit}'
    + '.am-thumb:hover,.am-thumb:focus-visible{background:var(--teal-50,#f0fdfa);border-style:solid;outline:none}'
    + '.am-thumb-frame{position:relative;flex:none;width:240px;height:170px;overflow:hidden;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.18);background:#fff;filter:blur(4px);transform:scale(1.02)}'
    + '.am-thumb-frame iframe{position:absolute;left:0;top:0;width:1587px;height:1123px;border:0;transform:scale(.1513);transform-origin:0 0;pointer-events:none}'
    + '.am-thumb-msg{font-size:14px;line-height:1.6;color:var(--gray-600,#475569)}'
    + '.am-thumb-msg strong{display:block;font-size:15px;color:var(--teal-800,#115e59);margin-bottom:2px}'
    + '.am-thumb-msg .am-go{display:inline-block;margin-top:8px;padding:6px 12px;border-radius:6px;background:var(--teal-600,#0d9488);color:#fff;font-weight:600;font-size:13px}'
    + '.am-modal{position:fixed;inset:0;z-index:2147483000;display:none;flex-direction:column;background:rgba(15,23,42,.88)}'
    + '.am-modal.open{display:flex}'
    + '.am-modal-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 16px;color:#fff;font:600 15px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif}'
    + '.am-modal-bar span{flex:1;min-width:180px}'
    + '.am-modal-bar a,.am-modal-bar button{background:#fff;color:#0f4c47;border:0;border-radius:6px;padding:7px 12px;font:600 13px system-ui,-apple-system,"Segoe UI",sans-serif;text-decoration:none;cursor:pointer}'
    + '.am-modal-bar .am-x{font-size:20px;line-height:1;padding:4px 11px}'
    + '.am-modal iframe{flex:1;width:100%;border:0;background:transparent}'
    + '@media (max-width:600px){.am-thumb{flex-direction:column;align-items:flex-start}.am-thumb-frame{width:100%;max-width:300px}}'
    + '@media print{.am-thumb,.am-modal{display:none!important}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var modal, frame, title, newTab, lastBtn;
  function build() {
    modal = document.createElement('div');
    modal.className = 'am-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Exemplar aide-memoire');
    modal.innerHTML = '<div class="am-modal-bar"><span class="am-title">Exemplar aide-memoire</span>'
      + '<a class="am-newtab" href="#" target="_blank" rel="noopener">Open full size &#x2197;</a>'
      + '<button type="button" class="am-print">&#x1F5A8;&#xFE0F; Print</button>'
      + '<button type="button" class="am-x" aria-label="Close">&times;</button></div>'
      + '<iframe title="Exemplar aide-memoire"></iframe>';
    document.body.appendChild(modal);
    frame = modal.querySelector('iframe');
    title = modal.querySelector('.am-title');
    newTab = modal.querySelector('.am-newtab');
    modal.querySelector('.am-x').addEventListener('click', close);
    modal.querySelector('.am-print').addEventListener('click', function () {
      try { frame.contentWindow.focus(); frame.contentWindow.print(); } catch (e) { window.open(newTab.href, '_blank'); }
    });
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
  }
  function open(btn) {
    if (!modal) build();
    lastBtn = btn;
    var src = btn.getAttribute('data-src') || 'aide-memoire.html';
    title.textContent = 'Exemplar aide-memoire' + (btn.getAttribute('data-title') ? ' — ' + btn.getAttribute('data-title') : '');
    newTab.href = src;
    frame.src = src + (src.indexOf('?') > -1 ? '&' : '?') + 'embed=1';
    modal.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
    modal.querySelector('.am-x').focus();
  }
  function close() {
    modal.classList.remove('open');
    frame.src = 'about:blank';
    document.documentElement.style.overflow = '';
    if (lastBtn) lastBtn.focus();
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.am-thumb');
    if (btn) { e.preventDefault(); open(btn); }
  });
})();
