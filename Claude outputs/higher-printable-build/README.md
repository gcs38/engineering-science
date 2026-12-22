# Higher printable course notes — build scripts

Builds A4 printable PDFs of the Higher Engineering Contexts course notes
Electronics and Control, and Mechanisms and Structures
directly from the live course-notes.html pages, in headless Chrome.

- `outcomes.py`  – cover-page titles and "I can…" learning outcomes per topic
- `transform.js` – strips answer boxes, buttons and interactive widgets; turns
  widgets into printable versions (graph snapshots, tick tables); floats photos
  beside text; adds the cover page (name/class, outcomes, QR code)
- `print.css`    – compact print layout
- `build.py`     – runs it all: `python3 build.py <repo_folder> <out_dir> [topic ...]`
  (the repo folder is served to Chrome as http://ess.local/; simulators are
  snapshotted, using an offline copy of the Tailwind CDN script)

To add more topics, add an entry to `outcomes.py` and any topic-specific
widget handling to `transform.js`.

Versions (set PC_MODE; PC_LEVEL=n5 or higher):
- condensed -> course-notes.pdf, full -> course-notes-full.pdf, facts -> course-notes-no-tasks.pdf
- tasks -> course-notes-tasks.pdf (Tasks only: cover + tasks; no investigations, design/engineering challenges or projects;
  each task kept on one page unless it is longer than a page). Output files are named <key>-<mode>.pdf.
Example: PC_LEVEL=n5 PC_MODE=tasks python3 build.py <repo_folder> <out_dir> n5-analogue
