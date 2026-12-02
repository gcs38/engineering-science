# Higher printable course notes — build scripts

Builds A4 printable PDFs of the Higher Engineering Contexts course notes
(Systems Approach, Energy and Efficiency, Engineering Roles and Impacts)
directly from the live course-notes.html pages, in headless Chrome.

- `outcomes.py`  – cover-page titles and "I can…" learning outcomes per topic
- `transform.js` – strips answer boxes, buttons and interactive widgets; turns
  widgets into printable versions (graph snapshots, tick tables); floats photos
  beside text; adds the cover page (name/class, outcomes, QR code)
- `print.css`    – compact print layout
- `build.py`     – runs it all: `python3 build.py <site_root> <out_dir> [topic ...]`
  (site_root must contain css/, js/, images/ and x/higher/... so the pages'
  ../../../../ links resolve)

To add more topics, add an entry to `outcomes.py` and any topic-specific
widget handling to `transform.js`.
