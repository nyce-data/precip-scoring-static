# Precipitation dataset scoring forms (static copy)

A temporary copy of the workshop's site for people whose computers can't open the main one: the Datasets dashboard,
each dataset's Metadata pages and web research, the scoring forms (the R* Scoring Calculator, the R* Scoring App page
with its four category pages, the UReDI Calculator), the R* and UReDI Guides and the R* Score Graph. View Scores and
the organizers' pages aren't in it: they read the server's saves. It runs on GitHub Pages with no server: fill in a form, press **Download score**, and email the
file to the workshop organizer.

Site: https://nyce-data.github.io/precip-scoring-static/

## How it's made

The pages in `docs/` are built from the main project's site by `tools/build_static.py`. Don't edit them by hand: the
next build replaces them.

```bash
python3 tools/build_static.py
```

`tools/static-mode.js` and `tools/static-mode.css` are added to every page. They turn off what needs the server and
ask for the Dataset experience box before a download. `tools/start.template.html` becomes `start.html`, "How this copy works"; the dashboard is `index.html`, as on the
main site, with a note about the copy at its top.

Tests (Playwright, Firefox and WebKit) are in `tests/`; they serve this folder with a plain file server.
