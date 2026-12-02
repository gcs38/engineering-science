"""Build printable A4 PDFs of the Higher Engineering Contexts course notes.

Usage: python3 build.py <site_root_with_x> <out_dir> [topic ...]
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

SITE = sys.argv[1]
OUT = sys.argv[2]
ONLY = sys.argv[3:] or list(TOPICS)
HERE = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(HERE, "print.css")).read()
TRANSFORM = open(os.path.join(HERE, "transform.js")).read()
BASE_URL = "https://engineeringsciencescotland.co.uk/higher/{}/course-notes.html"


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
    box = im.convert("L").point(lambda v: 255 if v < 120 else 0).getbbox()
    if box:
        pad = 18
        im = im.crop((max(0, box[0] - pad), max(0, box[1] - pad), min(im.width, box[2] + pad), min(im.height, box[3] + pad)))
    out = io.BytesIO(); im.save(out, "PNG")
    return "data:image/png;base64," + base64.b64encode(out.getvalue()).decode()


def footer(title, version):
    return (
        '<div style="font-family:Arial,sans-serif;font-size:7px;color:#64748b;width:100%;'
        'padding:0 12mm;display:flex;justify-content:space-between;">'
        f'<span>Engineering Science Scotland &middot; Higher &middot; {html.escape(title)} &mdash; Course Notes &middot; Version: {html.escape(version)}</span>'
        '<span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>'
    )


with sync_playwright() as p:
    br = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for key in ONLY:
        t = TOPICS[key]
        path = os.path.join(SITE, "x", "higher", t["path"], "course-notes.html")
        pg = br.new_page(viewport={"width": 794, "height": 1123})
        pg.route(re.compile(r"^https?://"), lambda r: r.abort())
        pg.goto("file://" + path, wait_until="load")
        pg.wait_for_timeout(800)
        m = re.search(r"Last updated:\s*([0-9]{1,2} [A-Za-z]+ [0-9]{4})", pg.content())
        version = m.group(1) if m else ""
        sims = []
        for i in range(pg.locator("iframe.sim-iframe").count()):
            f = pg.locator("iframe.sim-iframe").nth(i)
            if "simulators/hae-" not in (f.get_attribute("src") or ""):
                sims.append(None); continue
            f.scroll_into_view_if_needed(); pg.wait_for_timeout(1200)
            sims.append(crop_b64(f.screenshot()))
        pg.add_style_tag(content=CSS)
        pg.evaluate(TRANSFORM, {
            "key": key, "title": t["title"], "version": version,
            "outcomes": t["outcomes"], "qr": qr_svg(BASE_URL.format(t["path"])),
            "path": t["path"], "area": t["area"], "sims": sims,
            "logo": "file://" + os.path.join(SITE, "images", "logo.png"),
        })
        pg.wait_for_timeout(400)
        pg.emulate_media(media="print")
        out = os.path.join(OUT, key + ".pdf")
        pg.pdf(path=out, format="A4", print_background=True, display_header_footer=True,
               header_template="<span></span>", footer_template=footer(t["title"], version),
               margin={"top": "11mm", "bottom": "13mm", "left": "12mm", "right": "12mm"})
        print("wrote", out, version)
        pg.close()
    br.close()
