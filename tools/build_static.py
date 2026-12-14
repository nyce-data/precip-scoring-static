#!/usr/bin/env python3
"""Build the download-only copy of the scoring forms in docs/, for GitHub Pages.

    python3 tools/build_static.py [--source <the main project's app/ folder>]

It copies the pages in PAGES from the main project's site (precipitation_rstar_scoring/app/, which it never
changes), with every script, stylesheet, font and data file they load, then:

- adds static/static-mode.js and static/static-mode.css to each page. They turn off what needs the server (Save
  score, "Download all my scores", View Scores, opening a save), hide links to pages that aren't in the copy, and
  ask for the Dataset experience box before "Download score";
- makes a few text changes in the copied files (PATCHES). Each must match exactly once, so if a page in app/ has
  changed, the build stops with an error instead of making a copy that is quietly wrong;
- writes the landing page (tools/index.template.html) as docs/index.html;
- adds ?v=<version> to every script and stylesheet the pages load, the version being a hash of everything built.
  GitHub Pages lets browsers keep a file for 10 minutes, so without it a page fetched just after an update could
  run new HTML with old scripts.

Nothing in docs/ is deleted. A file there that this build didn't write is listed at the end, so it can be put in
the Trash by hand.
"""
import argparse
import hashlib
import json
import re
import shutil
import subprocess
import sys
from datetime import date
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
OUT = REPO / "docs"
TOOLS = REPO / "tools"
DEFAULT_SOURCE = REPO.parent / "precipitation_rstar_scoring" / "app"

# The pages in the copy, relative to app/. Step 1: the two calculators.
PAGES = ["calculator.html", "uredi/index.html"]

# Files the pages load from their scripts rather than from a <script> or <link> tag.
EXTRA = [
    "assets/save-core.js",  # uredi/save.js adds it when the page hasn't loaded it
    "data/datasets.json",  # the dataset chooser; the landing page's list
    "data/uredi-prefill.json",  # the UReDI pre-fill
]

# Files in docs/ that aren't from app/: the landing page, the static layer and GitHub Pages' marker.
OWN = ["index.html", ".nojekyll", "static/static-mode.js", "static/static-mode.css"]


def patches(pages):
    """(file, old, new, regex?) text changes made in the copy. Each old must match exactly once."""
    out = []
    for page in pages:
        # The top bar: no Metadata (its pages need app/content/) and no View Scores (it reads the server).
        # "Datasets" leads to the landing page, so it reads "Home".
        out += [
            (page, r'\n\s*<li><a data-to="metadata"[^\n]*</li>', "", True),
            (page, r'\n\s*<li><a data-to="scores"[^\n]*</li>', "", True),
            (page, r'(<a data-to="dashboard"[^>]*>)Datasets(</a>)', r"\1Home\2", True),
        ]
    if "scores.html" not in pages:
        # The top bar's R* link opens the R* Scoring Calculator while the R* Scoring App page isn't in the copy.
        out.append((
            "assets/topnav.js",
            "rstar: `${base}scores.html?dataset=${enc}${tail}`",
            "rstar: `${base}calculator.html?dataset=${enc}${tail}`",
            False,
        ))
    # The UReDI Guide's last step says to save to the server.
    out.append((
        "uredi/index.html",
        r"press\s*<strong>Save score</strong>\. Your scorer ID is the same as on the R\* pages, and View Scores "
        r"shows your latest\s*save\.",
        "press <strong>Download score</strong>, then email the file to the workshop organizer.",
        True,
    ))
    return out


REF_RE = re.compile(r"""<(?:script|link)\b[^>]*?\b(?:src|href)=["']([^"'#?]+)""", re.I)
CSS_URL_RE = re.compile(r"""url\(\s*["']?([^"')#?]+)""")
# A local script or stylesheet in a <script> or <link> tag, for its ?v=.
ASSET_TAG_RE = re.compile(r"""(<(?:script|link)\b[^>]*?\b(?:src|href)=")((?![a-z]+:|//)[^"#?]+\.(?:js|css))(")""", re.I)


def local(ref):
    return not re.match(r"^(?:[a-z]+:|//)", ref, re.I)


def collect(source):
    """Every file the pages need, relative to app/: the pages, what their tags load, what their CSS loads, EXTRA."""
    need, todo = set(), list(PAGES) + EXTRA
    while todo:
        rel = todo.pop()
        if rel in need:
            continue
        path = source / rel
        if not path.is_file():
            sys.exit(f"Missing in app/: {rel}")
        need.add(rel)
        base = Path(rel).parent
        if rel.endswith(".html"):
            refs = REF_RE.findall(path.read_text(encoding="utf-8"))
        elif rel.endswith(".css"):
            refs = CSS_URL_RE.findall(path.read_text(encoding="utf-8"))
        else:
            continue
        for ref in refs:
            if local(ref):
                todo.append((base / ref).as_posix() if not ref.startswith("/") else ref.lstrip("/"))
    return {normalize(r) for r in need}


def normalize(rel):
    parts = []
    for p in rel.split("/"):
        if p == "..":
            parts.pop()
        elif p not in ("", "."):
            parts.append(p)
    return "/".join(parts)


def framework_version(source):
    m = re.search(r'"frameworkVersion":\s*"([^"]*)"', (source / "data/rstar-data.js").read_text(encoding="utf-8"))
    return m.group(1) if m else ""


def source_commit(source):
    try:
        out = subprocess.run(["git", "-C", str(source), "log", "-1", "--format=%h"], capture_output=True, text=True)
        dirty = subprocess.run(["git", "-C", str(source), "status", "--porcelain", "--", "."],
                               capture_output=True, text=True)
        return out.stdout.strip() + ("+changes" if dirty.stdout.strip() else "")
    except OSError:
        return ""


def head_tags(page):
    """The static layer's tags, put first in <head> so its fetch() runs before any page script."""
    up = "../" * page.count("/")
    return (f'\n<link rel="stylesheet" href="{up}static/static-mode.css">'
            f'\n<script src="{up}static/static-mode.js"></script>')


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--source", type=Path, default=DEFAULT_SOURCE, help="the main project's app/ folder")
    args = ap.parse_args()
    source = args.source.resolve()
    if not (source / "calculator.html").is_file():
        sys.exit(f"Not the site's app/ folder: {source}")

    files = collect(source)
    texts = {}
    for rel in sorted(files):
        if rel.endswith((".html", ".js", ".css", ".json")):
            texts[rel] = (source / rel).read_text(encoding="utf-8")

    for rel, old, new, is_re in patches(PAGES):
        if rel not in texts:
            sys.exit(f"Patch for {rel}, which isn't in the copy")
        found = len(re.findall(old, texts[rel])) if is_re else texts[rel].count(old)
        if found != 1:
            sys.exit(f"{rel}: expected 1 match, found {found}, for:\n  {old}\napp/ has changed: update PATCHES.")
        texts[rel] = re.sub(old, new, texts[rel]) if is_re else texts[rel].replace(old, new)

    for page in PAGES:
        texts[page], n = re.subn(r"(<meta charset=[^>]*>)", lambda m: m.group(1) + head_tags(page), texts[page],
                                 count=1, flags=re.I)
        if not n:
            sys.exit(f"{page}: no <meta charset> to put the static layer after")

    js_src = (TOOLS / "static-mode.js").read_text(encoding="utf-8")
    css_src = (TOOLS / "static-mode.css").read_text(encoding="utf-8")
    landing = (TOOLS / "index.template.html").read_text(encoding="utf-8")

    # The version: a hash of everything the copy is made of, so it changes only when a file does.
    digest = hashlib.sha1()
    for rel in sorted(files):
        digest.update(rel.encode())
        digest.update(texts[rel].encode() if rel in texts else (source / rel).read_bytes())
    for part in (js_src, css_src, landing):
        digest.update(part.encode())
    version = digest.hexdigest()[:10]

    def versioned(text):
        return ASSET_TAG_RE.sub(lambda m: f"{m.group(1)}{m.group(2)}?v={version}{m.group(3)}", text)

    for page in PAGES:
        texts[page] = versioned(texts[page])
    landing = versioned(landing)
    # uredi/save.js adds save-core.js itself.
    old = 'core.src = "../assets/save-core.js";'
    if texts.get("uredi/save.js", "").count(old) != 1:
        sys.exit("uredi/save.js: expected 1 match for its save-core.js line; app/ has changed: update the build.")
    texts["uredi/save.js"] = texts["uredi/save.js"].replace(old, f'core.src = "../assets/save-core.js?v={version}";')

    built = date.today().isoformat()
    info = {
        "built": built,
        "commit": source_commit(source),
        "framework": framework_version(source),
        "version": version,
        "pages": PAGES + ["index.html"],
    }

    written = set()

    def write(rel, data):
        dest = OUT / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        if isinstance(data, str):
            dest.write_text(data, encoding="utf-8")
        else:
            shutil.copyfile(data, dest)
        written.add(rel)

    for rel in sorted(files):
        write(rel, texts[rel] if rel in texts else source / rel)

    write("static/static-mode.js", js_src.replace("/*BUILD_INFO*/null", json.dumps(info)))
    write("static/static-mode.css", css_src)
    write("index.html", landing)
    write(".nojekyll", "")

    stale = sorted(p.relative_to(OUT).as_posix() for p in OUT.rglob("*")
                   if p.is_file() and p.relative_to(OUT).as_posix() not in written)
    print(f"Built {len(written)} files in {OUT} (from {source}, commit {info['commit'] or '?'}, "
          f"framework {info['framework'] or '?'}, version {version}).")
    if stale:
        print("Not from this build (put them in the Trash if they're no longer needed):")
        for rel in stale:
            print("  docs/" + rel)


if __name__ == "__main__":
    main()
