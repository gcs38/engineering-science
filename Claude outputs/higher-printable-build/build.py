"""Build printable A4 PDFs of the Higher Engineering Contexts course notes.

Usage: python3 build.py <repo_folder> <out_dir> [topic ...]
(pages are served to Chrome from the repo folder as http://ess.local/...)
Renders each live course-notes.html in headless Chrome, strips the interactive
parts, adds a cover page (title, name/class, learning outcomes, QR code) and a
compact print layout, then prints to PDF.
"""
import sys, os, re, html, io
from playwright.sync_api import sync_playwright
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from reportlab.graphics import renderSVG

sys.path.insert(0, os.path.dirname(__file__))
from outcomes import TOPICS
if os.environ.get('PC_LEVEL') == 'n5':
    from outcomes_n5 import TOPICS
else:
    from outcomes_higher import TOPICS

SITE = sys.argv[1]
OUT = sys.argv[2]
ONLY = sys.argv[3:] or list(TOPICS)
HERE = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(HERE, "print.css")).read()
TRANSFORM = open(os.path.join(HERE, "transform.js")).read()
MODEJS = open(os.path.join(HERE, "mode.js")).read()
MODE = os.environ.get("PC_MODE", "condensed")
EXTRA = open(os.path.join(HERE, "print-" + MODE + ".css")).read() if os.path.exists(os.path.join(HERE, "print-" + MODE + ".css")) else ""
LEVEL = os.environ.get("PC_LEVEL", "higher")
LEVEL_LABEL = {"higher": "Higher", "n5": "National 5"}[LEVEL]
BASE_URL = "https://engineeringsciencescotland.co.uk/" + LEVEL + "/{}/course-notes.html"


def qr_svg(url):
    w = QrCodeWidget(url)
    b = w.getBounds()
    d = Drawing(b[2] - b[0], b[3] - b[1])
    d.add(w)
    s = renderSVG.drawToString(d)
    s = s[s.find("<svg"):]
    return s


def crop_b64(png):
    from PIL import Image, ImageChops
    import base64
    im = Image.open(io.BytesIO(png)).convert("RGB")
    mask = im.convert("L").point(lambda v: 255 if v < 120 else 0)
    box = mask.getbbox()
    if not box or sum(mask.histogram()[255:]) < 400:   # blank or nearly blank: the simulator did not draw
        return None
    if box:
        pad = 18
        im = im.crop((max(0, box[0] - pad), max(0, box[1] - pad), min(im.width, box[2] + pad), min(im.height, box[3] + pad)))
    out = io.BytesIO(); im.save(out, "PNG")
    return "data:image/png;base64," + base64.b64encode(out.getvalue()).decode()


def footer(title, version):
    return (
        '<div style="font-family:Arial,sans-serif;font-size:7px;color:#64748b;width:100%;'
        'padding:0 12mm;display:flex;justify-content:space-between;">'
        f'<span>Engineering Science Scotland &middot; {LEVEL_LABEL} &middot; {html.escape(title)} &mdash; ' + ('Tasks only' if MODE == 'tasks' else 'Course Notes') + f' &middot; Version: {html.escape(version)}</span>'
        '<span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>'
    )


HOST = "http://ess.local"
# offline copy of the Tailwind Play CDN script used by the simulators
TAILWIND = "/opt/npm-tools/node_modules/@zenuml/core/dist/vendor/tailwindcss/tailwindcss.js"
import mimetypes, urllib.parse


def serve(route):
    u = urllib.parse.urlparse(route.request.url)
    if u.netloc == "cdn.tailwindcss.com" and os.path.isfile(TAILWIND):
        return route.fulfill(status=200, body=open(TAILWIND, "rb").read(), headers={"Content-Type": "application/javascript"})
    if u.netloc != "ess.local":
        return route.abort()
    fp = os.path.normpath(os.path.join(SITE, urllib.parse.unquote(u.path).lstrip("/")))
    if not fp.startswith(os.path.normpath(SITE)) or not os.path.isfile(fp):
        return route.fulfill(status=404, body="")
    ct = mimetypes.guess_type(fp)[0] or "application/octet-stream"
    route.fulfill(status=200, body=open(fp, "rb").read(), headers={"Content-Type": ct})


with sync_playwright() as p:
    br = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for key in ONLY:
        t = TOPICS[key]
        path = HOST + "/" + LEVEL + "/" + t["path"] + "/course-notes.html"
        pg = br.new_page(viewport={"width": 794, "height": 1123})
        pg.route(re.compile(r"^https?://"), serve)
        pg.goto(path, wait_until="load")
        pg.wait_for_timeout(1500)
        m = re.search(r"Last updated:\s*([0-9]{1,2} [A-Za-z]+ [0-9]{4})", pg.content())
        version = m.group(1) if m else ""
        sims = []
        qrs = []
        pg.evaluate("""() => document.querySelectorAll('body *').forEach(e => { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') e.style.visibility = 'hidden'; })""")
        BLANK = re.compile(r"/(digital|control|pneumatics|electronics|drive-systems|structures|nodearama|hds-mechanisms-3d|ds-belt-drive-sim|ds-chain-drive-sim|ds-rack-pinion-sim|worm-wheel-sim)\.html")
        fr = pg.locator(".notes-wrap iframe, .notes-wrap video")
        for i in range(fr.count()):
            f = fr.nth(i)
            src = f.evaluate("e => e.src || ''")
            live = re.sub(r"^https?://[^/]+/", "https://engineeringsciencescotland.co.uk/", src)
            qrs.append(qr_svg(live) if src and "aide-memoire" not in src and f.evaluate("e => e.tagName") == "IFRAME" else None)
            if BLANK.search(src) or MODE == 'tasks':
                sims.append(None); continue
            try:
                f.scroll_into_view_if_needed(); pg.wait_for_timeout(2000)
                sims.append(crop_b64(f.screenshot()))
            except Exception as ex:
                print("  snapshot failed", src, ex); sims.append(None)
        pg.add_style_tag(content=CSS + EXTRA)
        pg.evaluate(TRANSFORM, {
            "key": key, "title": t["title"], "version": version,
            "outcomes": t["outcomes"], "qr": qr_svg(BASE_URL.format(t["path"])),
            "path": t["path"], "area": t["area"], "sims": sims, "qrs": qrs,
            "level": LEVEL, "levelLabel": LEVEL_LABEL,
            "logo": HOST + "/images/logo.png",
        })
        pg.evaluate(MODEJS, {"mode": MODE, "qr": qr_svg(BASE_URL.format(t["path"]))})
        pg.wait_for_timeout(400)
        pg.emulate_media(media="print")
        out = os.path.join(OUT, key + "-" + MODE + ".pdf")
        pg.pdf(path=out, format="A4", print_background=True, display_header_footer=True,
               header_template="<span></span>", footer_template=footer(t["title"], version),
               margin={"top": "11mm", "bottom": "13mm", "left": "12mm", "right": "12mm"})
        print("wrote", out, version)
        pg.close()
    br.close()
