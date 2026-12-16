"""Lay out the original Well Connected cover artwork without the old straplines.

The source illustration, brand lettering and author lettering are retained verbatim.
The promotional copy belongs in the preface and on the landing page.
"""
from pathlib import Path
import sys
from PIL import Image, ImageOps

out = Path(sys.argv[1])
pdf = Path(sys.argv[2])
source = Path(__file__).resolve().parent.parent / "external/images/well-connected-teacher-practice-cover.png"
original = Image.open(source).convert("RGB")
assert original.size == (1024, 1536), "Original cover dimensions changed; review crop layout"

# Place two original artwork panels in the new cover layout. Do not redraw
# the mark, typography, educational illustrations or author name.
title_panel = original.crop((0, 0, 1024, 502))
artwork_panel = original.crop((0, 687, 1024, 1536))
W, H = 1240, 1754
canvas = Image.new("RGB", (W, H), "#fdfbf8")
panel_width = 1150
def place(panel, y):
    resized = ImageOps.contain(panel, (panel_width, H), Image.Resampling.LANCZOS)
    canvas.paste(resized, ((W - resized.width) // 2, y))
    return resized.height

title_height = place(title_panel, 60)
artwork_height = place(artwork_panel, 60 + title_height + 55)
assert 60 + title_height + 55 + artwork_height < H

out.parent.mkdir(parents=True, exist_ok=True)
pdf.parent.mkdir(parents=True, exist_ok=True)
canvas.save(out)
canvas.save(pdf, "PDF", resolution=150)
