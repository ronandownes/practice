"""Generate the living Teaching Practice edition cover for web and A4 print."""
from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageFont

out = Path(sys.argv[1])
pdf = Path(sys.argv[2])
W, H = 1240, 1754
im = Image.new("RGB", (W, H), "#faf9f5")
d = ImageDraw.Draw(im)
ink = "#10334b"
fontdir = Path("/usr/share/fonts/truetype/dejavu")
def write(x, y, value, size, face="Sans", bold=False, colour=ink):
    font = ImageFont.truetype(str(fontdir / ("DejaVu" + face + ("-Bold" if bold else "") + ".ttf")), size)
    assert d.textbbox((x,y), value, font=font)[2] <= W-90, value
    d.text((x,y), value, font=font, fill=colour)

# Well Connected mark: vertical links and grey diagonals.
cx, cy = 1040, 150
for x in (cx-60, cx+60):
    for y in (cy-60, cy+60):
        d.line((x,y,cx,cy), fill="#a2a3a5", width=5)
for x,col in ((cx-60,"#d9292d"),(cx+60,"#39a64b")):
    d.line((x,cy-60,x,cy+60),fill=col,width=5)
for x,y,c in ((cx-60,cy-60,"#d9292d"),(cx+60,cy-60,"#39a64b"),(cx-60,cy+60,"#2586ca"),(cx+60,cy+60,"#202020"),(cx,cy,"#858585")):
    d.ellipse((x-18,y-18,x+18,y+18),fill=c)
write(90, 110, "Well Connected", 52, bold=True)
write(90, 285, "Teaching", 134, "Serif", True)
write(90, 435, "Practice", 134, "Serif", True)
write(95, 625, "A practical guide to Irish", 48)
write(95, 686, "post-primary education", 48)
d.line((95, 795, 1145, 795), fill="#b9c3c6", width=3)
for i, line in enumerate(("Save time.", "Gain clarity.", "Improve your practice.")):
    write(95, 855 + 92*i, line, 61, bold=True)
write(95, 1200, "A living professional reference", 42, bold=True)
write(95, 1260, "Continually developed and updated", 37)
d.line((95, 1400, 1145, 1400), fill="#b9c3c6", width=3)
write(95, 1455, "The book I wish I had", 42, "Serif")
write(95, 1510, "when I started teaching.", 42, "Serif")
write(95, 1630, "Ronan Downes", 46, bold=True)
out.parent.mkdir(parents=True, exist_ok=True)
pdf.parent.mkdir(parents=True, exist_ok=True)
im.save(out)
# 150 dpi gives an A4 portrait page within the existing print tolerance.
im.save(pdf, "PDF", resolution=150)
