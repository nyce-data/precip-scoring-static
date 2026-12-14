# Precipitation dataset scoring forms (static copy)

A temporary copy of the scoring forms (the R* Scoring Calculator, the R* Scoring App page with its four category
pages, the UReDI Calculator) and the R* and UReDI Guides and the R* Score Graph, for people whose computers can't open
the main scoring site. It runs on GitHub Pages with no server: fill in a form, press **Download score**, and email the
file to the workshop organizer.

Site: https://nyce-data.github.io/precip-scoring-static/

## How it's made

The pages in `docs/` are built from the main project's site by `tools/build_static.py`. Don't edit them by hand: the
next build replaces them.

```bash
python3 tools/build_static.py
```

`tools/static-mode.js` and `tools/static-mode.css` are added to every page. They turn off what needs the server and
ask for the Dataset experience box before a download. `tools/index.template.html` becomes the landing page.

Tests (Playwright, Firefox and WebKit) are in `tests/`; they serve this folder with a plain file server.
