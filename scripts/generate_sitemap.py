#!/usr/bin/env python3
"""Generate sitemap.xml from every published index.html page."""
from datetime import datetime, timezone
from pathlib import Path
import xml.etree.ElementTree as ET

BASE_URL = "https://scrap-market-uae.github.io/Scrap-Market-UAE/"
ROOT = Path(__file__).resolve().parents[1]
SKIP = {".git", ".github", "node_modules", "vendor"}
urlset = ET.Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
today = datetime.now(timezone.utc).date().isoformat()

pages = []
for page in ROOT.rglob("index.html"):
    relative = page.parent.relative_to(ROOT)
    if any(part in SKIP or part.startswith(".") for part in relative.parts):
        continue
    if relative == Path("."):
        loc = BASE_URL
        priority = "1.0"
        changefreq = "weekly"
    else:
        loc = BASE_URL + relative.as_posix().strip("/") + "/"
        priority = "0.8"
        changefreq = "monthly"
    pages.append((loc, priority, changefreq))

for filename in ("privacy-policy.html", "terms.html", "account-deletion.html"):
    if (ROOT / filename).is_file():
        pages.append((BASE_URL + filename, "0.4", "yearly"))

for loc, priority, changefreq in sorted(pages, key=lambda item: (item[0] != BASE_URL, item[0])):
    url = ET.SubElement(urlset, "url")
    ET.SubElement(url, "loc").text = loc
    ET.SubElement(url, "lastmod").text = today
    ET.SubElement(url, "changefreq").text = changefreq
    ET.SubElement(url, "priority").text = priority

ET.indent(urlset, space="  ")
tree = ET.ElementTree(urlset)
tree.write(ROOT / "sitemap.xml", encoding="UTF-8", xml_declaration=True)
print(f"Generated sitemap.xml with {len(pages)} page(s).")
