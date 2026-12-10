"""Install the PreTeXt reader and the generated A4 book in the Pages output."""
from pathlib import Path
import argparse
import re
import shutil
import xml.etree.ElementTree as ET
from pypdf import PdfReader
import fitz

ROOT = Path(__file__).resolve().parent
XMLID = "{http://www.w3.org/XML/1998/namespace}id"
cli = argparse.ArgumentParser()
cli.add_argument("site_output", type=Path)
args = cli.parse_args()
out = args.site_output.resolve()
reader = ROOT / "output" / "web"
pdf = ROOT / "output" / "print" / "competencies.pdf"
assert (reader / "competencies-book.html").is_file(), "Missing PreTeXt book"
pages = PdfReader(pdf).pages
assert len(pages) >= 10, "Incomplete print book"
for page in pages:
    assert abs(float(page.mediabox.width)-595.28)<1.5 and abs(float(page.mediabox.height)-841.89)<1.5, "Expected A4 portrait throughout"
chapters = sorted((ROOT / "source" / "chapters").glob("*.ptx"))
for chapter in chapters:
    root = ET.parse(chapter).getroot()
    assert (reader / (root.get(XMLID) + ".html")).exists(), chapter
    for card in root.findall("section"):
        assert (reader / (card.get(XMLID) + ".html")).exists(), card.get(XMLID)
target = out / "competencies-book"
shutil.copytree(reader,target,dirs_exist_ok=True)
(out / "downloads").mkdir(exist_ok=True,parents=True)
# Keep the real cover, then begin with the reading guide. Omit only the
# boilerplate half-title, repeated title, and intentional verso before it.
with fitz.open(pdf) as book:
    start = next((i for i in range(1, min(7, len(book)))
                  if "One chapter per domain." in book[i].get_text()), None)
    if start is not None and start > 1:
        book.delete_pages(1, start-1)
    final_count = len(book)
    book.save(out/"downloads"/"competencies.pdf", garbage=3, deflate=True)
nav = ('<nav class="competencies-book-links" aria-label="Book formats">'
       '<a href="../index.html">Book cover</a>'
       '<a href="../downloads/competencies.pdf">Open printable PDF</a>'
       '<a href="../downloads/competencies.pdf" download>Download the whole book</a>'
       '<a href="https://ronandownes.github.io/competencies/">Live practice site</a></nav>')
for path in target.glob("*.html"):
    html=path.read_text(encoding="utf-8")
    if "</head>" not in html:
        continue
    html=html.replace("</head>",'<link rel="stylesheet" href="external/competencies.css"/>\n</head>',1)
    # PreTeXt emits a stable title masthead across chapters and sections.
    html,n = re.subn(r'(<main\b[^>]*>)', lambda m:m.group(0)+nav,html,count=1)
    if n==0 and path.name!="index.html":
        raise RuntimeError(f"No main element: {path.name}")
    path.write_text(html,encoding="utf-8")
assert (target/"external"/"competencies.css").exists()
print(f"Verified {len(chapters)} domain chapters and {final_count} A4 pages.")
