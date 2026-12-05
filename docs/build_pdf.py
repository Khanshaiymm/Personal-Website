"""Build docs/01_Report.pdf and docs/03_AI_Evidence.pdf from the Markdown sources.

Usage (from the project root):  python docs/build_pdf.py
Needs: Python package `markdown`, Microsoft Edge or Google Chrome (headless print to PDF).
Diagrams: every line `{{mermaid:<file>.mmd}}` in a Markdown file is replaced by the diagram
from docs/diagrams/ and rendered by Mermaid (loaded from the jsDelivr CDN while printing).
"""
import html
import os
import pathlib
import re
import shutil
import subprocess
import sys

import markdown

DOCS = os.path.dirname(os.path.abspath(__file__))
BUILD = os.path.join(DOCS, "build")
BROWSERS = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    shutil.which("msedge") or "",
    shutil.which("google-chrome") or "",
    shutil.which("chromium") or "",
]

CSS = """
@page { size: A4; margin: 16mm 14mm 18mm; }
body { font-family: "Segoe UI", Arial, sans-serif; font-size: 10pt; line-height: 1.45; color: #1d1414; }
h1 { font-size: 19pt; color: #7a1f24; border-bottom: 2px solid #7a1f24; padding-bottom: 4px; }
h2 { font-size: 14pt; color: #7a1f24; margin-top: 22px; break-after: avoid; }
h3 { font-size: 11.5pt; margin-top: 16px; break-after: avoid; }
table { border-collapse: collapse; width: 100%; margin: 8px 0 12px; font-size: 8.6pt; }
th, td { border: 1px solid #cdbba6; padding: 4px 6px; vertical-align: top; text-align: left; }
th { background: #f1e1da; }
tr { break-inside: avoid; }
code { font-family: Consolas, monospace; font-size: 8.8pt; background: #f5efe7; padding: 0 2px; }
pre { background: #f7f1e8; border: 1px solid #e3d5c4; padding: 8px; font-size: 8pt; white-space: pre-wrap; word-break: break-word; }
pre code { background: none; padding: 0; }
blockquote { border-left: 3px solid #7a1f24; margin: 8px 0; padding: 2px 10px; color: #5a4743; }
img { max-width: 100%; border: 1px solid #e3d5c4; margin: 6px 0; break-inside: avoid; }
p:has(> img) { text-align: center; }
img[alt*="mobile"] { max-width: 45%; }
.diagram { border: 1px solid #e3d5c4; padding: 8px; margin: 6px 0 14px; text-align: center; break-inside: avoid; }
.diagram pre.mermaid { background: none; border: 0; white-space: pre; }
.diagram svg { max-width: 100%; height: auto; max-height: 235mm; }
hr { border: 0; border-top: 1px solid #e3d5c4; margin: 18px 0; }
"""

MERMAID = """
<script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script>
<script>
  mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "strict",
    flowchart: { htmlLabels: true, useMaxWidth: true }, sequence: { useMaxWidth: true } });
  mermaid.run({ querySelector: "pre.mermaid" }).then(function () { document.title += " "; });
</script>
"""


def diagram(match):
    name = match.group(1)
    with open(os.path.join(DOCS, "diagrams", name), encoding="utf-8") as f:
        src = f.read()
    return '\n<div class="diagram"><pre class="mermaid">' + html.escape(src) + "</pre></div>\n"


def build(md_name, pdf_name, title):
    with open(os.path.join(DOCS, md_name), encoding="utf-8") as f:
        text = f.read()
    text = re.sub(r"^\{\{mermaid:([\w.-]+\.mmd)\}\}\s*$", diagram, text, flags=re.M)
    body = markdown.markdown(text, extensions=["tables", "fenced_code", "sane_lists"])
    has_diagrams = "class=\"mermaid\"" in body
    page = (
        '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>' + html.escape(title) +
        "</title><style>" + CSS + "</style></head><body>" + body +
        (MERMAID if has_diagrams else "") + "</body></html>"
    )
    os.makedirs(BUILD, exist_ok=True)
    html_path = os.path.join(BUILD, md_name.replace(".md", ".html"))
    with open(html_path, "w", encoding="utf-8") as f:
        f.write(page)
    # Images are referenced relative to docs/, so copy the screenshots next to the HTML.
    shots = os.path.join(DOCS, "screenshots")
    if os.path.isdir(shots):
        shutil.copytree(shots, os.path.join(BUILD, "screenshots"), dirs_exist_ok=True)

    browser = next((b for b in BROWSERS if b and os.path.exists(b)), None)
    if not browser:
        sys.exit("Edge or Chrome not found; open " + html_path + " and print it to PDF manually.")
    pdf_path = os.path.join(DOCS, pdf_name)
    subprocess.run([
        browser, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
        "--user-data-dir=" + os.path.join(BUILD, ".profile"),
        "--virtual-time-budget=20000", "--run-all-compositor-stages-before-draw",
        "--print-to-pdf=" + pdf_path, pathlib.Path(html_path).as_uri(),
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if not os.path.exists(pdf_path):
        sys.exit("PDF was not written: " + pdf_path)
    print("written", pdf_path)


if __name__ == "__main__":
    build("01_Report.md", "01_Report.pdf", "01 Report — TSIS #01 — Kaldybay Khanshaiym")
    build("03_AI_Evidence.md", "03_AI_Evidence.pdf", "03 AI Evidence — TSIS #01 — Kaldybay Khanshaiym")
