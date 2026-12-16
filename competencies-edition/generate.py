"""Generate the printable book from the public Competencies question cards."""
from pathlib import Path
import argparse
import re
import unicodedata
import xml.etree.ElementTree as ET
import yaml

HERE = Path(__file__).resolve().parent
XI = "http://www.w3.org/2001/XInclude"
XMLID = "{http://www.w3.org/XML/1998/namespace}id"
ET.register_namespace("xi", XI)
def add(parent, tag, value=None, **kw):
    elm = ET.SubElement(parent, tag, kw)
    if value is not None:
        elm.text = str(value)
    return elm
def key(s):
    return "".join(c for c in unicodedata.normalize("NFD", s.strip()) if not unicodedata.combining(c)).casefold()
def slug(s):
    return re.sub("[^a-z0-9]+", "-", key(s)).strip("-")
def save(node, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    ET.indent(node, space="  ")
    ET.ElementTree(node).write(path, encoding="utf-8", xml_declaration=True)
def marked(parent, text, phrases):
    useful = sorted({v for v in phrases if isinstance(v, str) and v}, key=lambda v: (-len(v), v))
    if not useful:
        parent.text = text
        return
    matches = re.compile("|".join(re.escape(v) for v in useful), flags=re.IGNORECASE)
    cursor = 0
    last = None
    for hit in matches.finditer(text):
        if last is None:
            parent.text = text[:hit.start()]
        else:
            last.tail = text[cursor:hit.start()]
        last = add(parent, "strong", hit.group())
        cursor = hit.end()
    if last is None:
        parent.text = text
    else:
        last.tail = text[cursor:]
def show_line(parent, line, phrases):
    if isinstance(line, dict):
        p = add(parent, "p")
        label = add(p, "strong", line.get("lead", ""))
        label.tail = " " + str(line.get("text", ""))
    else:
        marked(add(parent, "p"), str(line), phrases)
def build(base, ref):
    src = HERE / "source"
    nav = (base / "catalogue.js").read_text()
    nav_map = nav.split("const domainNames = new Map([", 1)[1].split("]);", 1)[0]
    domains = dict(re.findall(r'\["([^"]+)",\s*"([^"]+)"\]', nav_map))
    if not domains:
        raise ValueError("No domains found in Competencies.")
    groups = {name: [] for name in domains}
    for path in sorted((base / "_data" / "cards").glob("*.yml")):
        card = yaml.safe_load(path.read_text())
        if not isinstance(card, dict) or not card.get("question"):
            raise ValueError(f"Unrecognised question card: {path.name}")
        domain = card["domain"]
        groups.setdefault(domain, []).append((path.stem, card))
        domains.setdefault(domain, domain)
    doc = ET.Element("pretext")
    add(add(doc, "docinfo"), "directories", external="../assets")
    book = add(doc, "book", **{XMLID: "competencies-book"})
    add(book, "title", "Teaching Practice")
    add(book, "subtitle", "A practical guide to Irish post-primary education")
    front = add(book, "frontmatter")
    bibinfo = add(front, "bibinfo")
    add(add(bibinfo, "author"), "personname", "Ronan Downes")
    add(add(front, "titlepage"), "titlepage-items")
    front.append(ET.parse(HERE / "preface.ptx").getroot())
    pref = add(front, "preface", **{XMLID: "how-to-use"})
    add(pref, "title", "How to use this book")
    p = add(pref, "p", "One chapter per domain. Use the signposts and answers to explore professional practice, reflect on your own experience or rehearse for interviews. Domains without questions have been left blank. This living edition draws on ")
    link = add(p, "url", "Competencies", href="https://ronandownes.github.io/competencies/")
    link.tail = "."
    if ref:
        add(pref, "p", f"Source edition: {ref[:12]}.")
    for domain, short in domains.items():
        chapter_id = "domain-" + slug(short)
        filename = "chapters/" + chapter_id + ".ptx"
        chapter = ET.Element("chapter", {XMLID: chapter_id})
        add(chapter, "title", domain)
        entries = groups[domain]
        entries.sort(key=lambda t:(key(t[1]["cue"]),key(t[1]["question"])))
        if any(isinstance(c.get("practice_order"),(int,float)) for _,c in entries):
            entries.sort(key=lambda t:t[1].get("practice_order") if isinstance(t[1].get("practice_order"),(int,float)) else float("inf"))
        for cid, card in entries:
            section = add(chapter, "section", **{XMLID: cid})
            add(section, "title", card.get("cardTitle") or card["cue"])
            add(add(section, "p", **{XMLID: cid+"-prompt"}), "strong", card["question"])
            heads = [x["heading"] for x in card.get("headings",[]) if x.get("heading")]
            if heads:
                sign = add(section, "paragraphs", **{XMLID: cid+"-signposts"})
                add(sign, "title", "Signposts")
                add(sign, "p", "  ·  ".join(heads))
            blocks = card.get("answer") or []
            if blocks:
                answer = add(section, "paragraphs", **{XMLID: cid+"-spoken"})
                add(answer, "title", "Answer")
                phrases = card.get("highlightPhrases") or card.get("phraseWall") or []
                for block in blocks:
                    if isinstance(block, dict):
                        if block.get("heading"):
                            add(add(answer, "p"),"strong",block["heading"])
                        for line in block.get("points",block.get("paragraphs",[])):
                            show_line(answer,line,phrases)
                    else:
                        show_line(answer,block,phrases)
        if not entries:
            # Empty paragraph satisfies PreTeXt, without inventing question content.
            add(chapter,"p")
        save(chapter,src / filename)
        add(book, f"{{{XI}}}include",href=filename)
    save(doc,src / "main.ptx")
    print(f"{len(domains)} domain chapters; {sum(map(len, groups.values()))} questions; {sum(not g for g in groups.values())} blank domains.")

if __name__ == "__main__":
    cli = argparse.ArgumentParser()
    cli.add_argument("competencies_checkout",type=Path)
    cli.add_argument("--ref",default="")
    args=cli.parse_args()
    build(args.competencies_checkout,args.ref)
