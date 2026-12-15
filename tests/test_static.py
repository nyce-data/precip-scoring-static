"""The download-only copy in docs/: the dashboard, "How this copy works", the three forms, the other R* pages and
the Metadata pages, with no server.

Run with:  bash .work/run-e2e.sh   (from this repo's top folder; it uses the main project's venv)
"""
import json
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlparse

import pytest
from jsonschema import Draft202012Validator, FormatChecker
from playwright.sync_api import Page, expect
from referencing import Registry, Resource

from conftest import DOCS, MAIN

SCHEMA_DIR = MAIN / "app" / "schema"
SCHEMAS = {p.name: json.loads(p.read_text()) for p in SCHEMA_DIR.glob("*.schema.json")}
REGISTRY = Registry().with_resources((n, Resource.from_contents(s)) for n, s in SCHEMAS.items())

# A dataset with categorized research, and a card-only one with none.
DATASETS = ["ghcn-daily", "aorc"]

FORMS = {
    # page, what shows the save area is drawn, the form's key in the record, its name in split's files
    "rstar": ("calculator.html", ".calc-save .save-actions", "rstar_calculator", "rstar-calculator"),
    "app": ("scores.html", ".save-section .save-actions", "rstar_scoring_page", "rstar-scoring-page"),
    "uredi": ("uredi/index.html", "#urediSave[data-ready='true']", "uredi_calculator", "uredi-calculator"),
}


class Watch:
    """What the page asked for and reported: requests, failed responses, console errors."""

    def __init__(self, page: Page):
        self.requests, self.failed, self.errors = [], [], []
        page.on("request", lambda r: self.requests.append(r.url))
        page.on("response", lambda r: r.status >= 400 and self.failed.append(f"{r.status} {r.url}"))
        page.on("console", lambda m: m.type == "error" and self.errors.append(m.text))
        page.on("pageerror", lambda e: self.errors.append(str(e)))


# The R* pages without a form of their own (step 3), and what shows each is drawn.
OTHER_PAGES = {
    "rstar-guide.html": "#guideTitle",
    "graph.html": ".g-svg",
    "data-risk.html": "#page-nav",
    "people-risk.html": "#page-nav",
    "repository-resilience.html": "#page-nav",
    "dependent-infrastructure.html": "#page-nav",
}
R_TABS = ["R* Guide", "R* Scoring Calculator", "R* Score Graph", "R* Scoring App", "Data Risk", "People Risk",
          "Repository Resilience", "Dependent Infrastructure Resilience"]


def press_download(page: Page):
    """Download score; the R* Scoring App page asks first when statements are NA (its dialog opens at once)."""
    page.get_by_role("button", name="Download score", exact=True).click()
    anyway = page.get_by_role("button", name="Download anyway")
    if anyway.is_visible():
        anyway.click()


def open_form(page: Page, form: str, dataset: str) -> Watch:
    watch = Watch(page)
    path, ready, *_ = FORMS[form]
    page.goto(f"{path}?dataset={dataset}")
    page.locator(ready).wait_for()
    return watch


# ------------------------------------------------------------------ How this copy works (the landing page until step 4)

def test_landing_lists_datasets_and_opens_both_forms(page: Page):
    page.goto("start.html")
    expect(page.locator("html[data-ready='true']")).to_have_count(1)
    choose = page.get_by_label("Dataset", exact=True)
    assert choose.locator("option").count() > 30

    page.get_by_role("button", name="Open the R* Scoring Calculator").click()
    expect(page.get_by_role("alert")).to_have_text("Choose a dataset first.")
    expect(choose).to_be_focused()

    choose.select_option("ghcn-daily")
    expect(page.get_by_role("alert")).to_be_hidden()
    page.get_by_role("button", name="Open the R* Scoring Calculator").click()
    expect(page).to_have_url(re.compile(r"/docs/calculator\.html\?dataset=ghcn-daily$"))

    page.goto("start.html?dataset=aorc")
    expect(page.locator("html[data-ready='true']")).to_have_count(1)
    expect(choose).to_have_value("aorc")
    page.get_by_role("button", name="Open the UReDI Calculator").click()
    expect(page).to_have_url(re.compile(r"/docs/uredi/index\.html\?dataset=aorc$"))


def test_datasets_link_opens_the_dataset_card(page: Page):
    """Step 4: the top bar's "Datasets" leads to the dashboard with the dataset's card open, as on the main site."""
    open_form(page, "rstar", "ghcn-daily")
    page.locator("#topNav").get_by_role("link", name="Datasets").click()
    # WebKit's address may lose the #dataset-… once the dashboard has scrolled to the card.
    expect(page).to_have_url(re.compile(r"/docs/index\.html\?open=ghcn-daily(#dataset-ghcn-daily)?$"))
    expect(page.locator("#static-dashboard-note")).to_be_visible()


# ------------------------------------------------------------------ both forms

def expect_no_footer(page: Page):
    """The build line ("Download-only copy … built … R* framework …") was removed at the user's request (2026-12-14)."""
    expect(page.locator("#static-footer")).to_have_count(0)
    expect(page.get_by_text("Download-only copy of the workshop's scoring site")).to_have_count(0)


@pytest.mark.parametrize("dataset", DATASETS)
@pytest.mark.parametrize("form", FORMS)
def test_form_has_no_server_parts(page: Page, form, dataset):
    watch = open_form(page, form, dataset)
    page.wait_for_load_state("networkidle")

    expect(page.get_by_role("button", name="Save score", exact=True)).to_have_count(0)
    expect(page.get_by_role("button", name="Download all my scores")).to_have_count(0)
    expect(page.get_by_role("button", name="Download score", exact=True)).to_be_visible()
    expect(page.get_by_text("can't save to the workshop's server")).to_be_visible()
    expect(page.locator(".save-last")).to_be_hidden()
    nav = page.locator("#topNav")
    expect(nav.get_by_role("link", name="View Scores")).to_have_count(0)
    expect(nav.get_by_role("link", name="Metadata")).to_be_visible()
    expect_no_footer(page)

    assert not [u for u in watch.requests if "/api/" in u], "a request reached for the server"
    assert watch.failed == []
    assert watch.errors == []


@pytest.mark.parametrize("form", FORMS)
def test_every_shown_link_is_in_the_copy(page: Page, form):
    open_form(page, form, "ghcn-daily")
    assert missing_links(page) == []


def missing_links(page: Page) -> list:
    """The links shown on the page that lead to a page of this site that isn't in the copy."""
    hrefs = page.eval_on_selector_all(
        "a[href]",
        "as => as.filter(a => a.getClientRects().length && getComputedStyle(a).visibility !== 'hidden')"
        ".map(a => a.href)",
    )
    base = urlparse(page.url)
    missing = []
    for href in hrefs:
        u = urlparse(href)
        if u.scheme not in ("http", "https") or u.netloc != base.netloc:
            continue
        rel = u.path.split("/docs/", 1)[1] or "index.html"
        if rel.endswith("/"):
            rel += "index.html"
        if not (DOCS / rel).is_file():
            missing.append(href)
    return missing


@pytest.mark.parametrize("form", FORMS)
def test_download_needs_dataset_experience(page: Page, form):
    open_form(page, form, "ghcn-daily")
    downloads = []
    page.on("download", lambda d: downloads.append(d))
    page.get_by_role("button", name="Download score", exact=True).click()
    expect(page.locator("#experience-error")).to_have_text(
        "Check at least one Dataset experience box before downloading."
    )
    expect(page.get_by_label("Expert", exact=True)).to_be_focused()
    page.wait_for_timeout(300)
    assert downloads == []

    page.get_by_label("Expert", exact=True).check()
    expect(page.locator("#experience-error")).to_be_hidden()


@pytest.mark.parametrize("dataset", DATASETS)
@pytest.mark.parametrize("form", FORMS)
def test_downloaded_file_is_a_valid_scoring_record(page: Page, form, dataset, tmp_path: Path):
    _, _, key, split_name = FORMS[form]
    open_form(page, form, dataset)
    page.get_by_label("Heavy user", exact=True).check()
    with page.expect_download() as info:
        press_download(page)
    file = tmp_path / info.value.suggested_filename
    info.value.save_as(file)

    record = json.loads(file.read_text())
    Draft202012Validator(SCHEMAS["scoring-record.schema.json"], registry=REGISTRY,
                         format_checker=FormatChecker()).validate(record)
    assert record["record"]["dataset_id"] == dataset
    assert list(record["forms"]) == [key]
    assert record["forms"][key]["supplement"]["scorer"]["experience"] == ["heavy_user"]
    if form in ("rstar", "app"):
        framework = page.evaluate("window.RSTAR_STATIC.framework")
        assert framework and record["forms"][key]["submission"]["framework_version"] == framework

    # The organizers' split command reads it back into the colleague's form.
    out = tmp_path / "split"
    done = subprocess.run([sys.executable, "-m", "rstar_api", "split", str(file), str(out)],
                          cwd=MAIN / "backend", capture_output=True, text=True)
    assert done.returncode == 0, done.stderr
    names = [p.name for p in out.iterdir()]
    assert any(f"_{dataset}_{split_name}_" in n and not n.endswith(".supplement.json") for n in names), names


# ------------------------------------------------------------------ step 2: keeping and opening work

def download(page: Page, folder: Path) -> Path:
    page.get_by_label("Heavy user", exact=True).check()
    with page.expect_download() as info:
        press_download(page)
    file = folder / info.value.suggested_filename
    info.value.save_as(file)
    return file


def open_file(page: Page, file: Path):
    with page.expect_file_chooser() as chooser:
        page.get_by_role("button", name="Open a score file").click()
    chooser.value.set_files(str(file))


def uredi_urgency(page: Page, level: int, note: str):
    """Open the Urgency section, pick a level and write a Reasoning note, as a person would."""
    page.locator("#cardU .sec-head").click()
    page.locator("#qb-U .opt-row").nth(level - 1).click()
    page.locator("#why-U").fill(note)


def chosen_urgency(page: Page) -> int:
    return page.evaluate("[...document.querySelectorAll('#qb-U .opt-row')].findIndex(r => r.classList.contains('sel')) + 1")


def test_uredi_keeps_answers_between_visits(page: Page):
    open_form(page, "uredi", "ghcn-daily")
    expect(page.locator("html[data-saved]")).to_have_count(1)
    uredi_urgency(page, 2, "Kept by the test")
    page.wait_for_timeout(700)

    page.reload()
    expect(page.locator("html[data-saved='opened']")).to_have_count(1)
    notice = page.locator("#savedNotice")
    expect(notice).to_contain_text("Put back your answers from")
    expect(notice).to_contain_text("kept in this browser")
    expect(notice).not_to_contain_text("Save replaces it")
    expect(page.locator("#why-U")).to_have_value("Kept by the test")
    assert chosen_urgency(page) == 2

    # Another dataset has its own answers: nothing kept there yet.
    open_form(page, "uredi", "aorc")
    expect(page.locator("html[data-saved='none']")).to_have_count(1)
    expect(page.locator("#why-U")).not_to_have_value("Kept by the test")


def test_uredi_graph_tab_speaks_of_downloads(page: Page):
    page.goto("uredi/index.html?dataset=ghcn-daily&tab=graph")
    line = page.locator("#urediGraphState")
    expect(line).to_contain_text("Download score is on the UReDI Calculator tab")
    expect(line).not_to_contain_text("Save is on")


def test_uredi_file_opens_in_a_fresh_browser(page: Page, browser, base_url, tmp_path: Path):
    open_form(page, "uredi", "ghcn-daily")
    expect(page.locator("html[data-saved]")).to_have_count(1)
    uredi_urgency(page, 4, "Sent from my office")
    file = download(page, tmp_path)

    other = browser.new_context(base_url=base_url)
    try:
        fresh = other.new_page()
        fresh.goto("index.html")
        open_file(fresh, file)
        expect(fresh).to_have_url(re.compile(r"/docs/uredi/index\.html\?dataset=ghcn-daily$"))
        expect(fresh.locator("html[data-saved='opened']")).to_have_count(1)
        expect(fresh.locator("#savedNotice")).to_contain_text("Opened your score file from")
        expect(fresh.locator("#why-U")).to_have_value("Sent from my office")
        assert chosen_urgency(fresh) == 4
        expect(fresh.get_by_label("Heavy user", exact=True)).to_be_checked()
        # The browser takes on the file's scorer ID (the user, 2026-12-14).
        theirs = json.loads(file.read_text())["record"]["scorer_id"]
        expect(fresh.locator("#savedNotice")).to_contain_text(f"Your scorer ID in this browser is now {theirs}")
        expect(fresh.locator("#uredi-scorer-id")).to_have_value(theirs)

        # From then on this browser keeps them.
        fresh.reload()
        expect(fresh.locator("#savedNotice")).to_contain_text("Put back your answers from")
        expect(fresh.locator("#why-U")).to_have_value("Sent from my office")
    finally:
        other.close()


def test_rstar_file_opens_on_the_calculator_from_any_page(page: Page, browser, base_url, tmp_path: Path):
    open_form(page, "rstar", "ghcn-daily")
    file = download(page, tmp_path)

    other = browser.new_context(base_url=base_url)
    try:
        fresh = other.new_page()
        # Opened from the UReDI page's button: the file says which form it is from.
        open_form(fresh, "uredi", "aorc")
        open_file(fresh, file)
        expect(fresh).to_have_url(re.compile(r"/docs/calculator\.html\?dataset=ghcn-daily$"))
        expect(fresh.locator("html[data-saved='opened']")).to_have_count(1)
        notice = fresh.locator("#savedNotice")
        expect(notice).to_contain_text("Opened your score file from")
        expect(notice).not_to_contain_text("Save replaces it")
        expect(fresh.get_by_label("Heavy user", exact=True)).to_be_checked()

        # The browser takes on the file's scorer ID, and the next download carries it (the user, 2026-12-14).
        theirs = json.loads(file.read_text())["record"]["scorer_id"]
        expect(notice).to_contain_text(f"Your scorer ID in this browser is now {theirs}, the file's")
        expect(fresh.locator("#scorer-id")).to_have_value(theirs)
        (tmp_path / "again").mkdir()
        again = download(fresh, tmp_path / "again")
        assert json.loads(again.read_text())["record"]["scorer_id"] == theirs

        # Opening it again in the same browser: the ID is already the file's, so the note doesn't say it again.
        fresh.goto("index.html")
        open_file(fresh, file)
        expect(fresh.locator("html[data-saved]")).to_have_count(1)
        expect(fresh.locator("#savedNotice")).not_to_contain_text("is now")
    finally:
        other.close()


@pytest.mark.parametrize("content, message", [
    ("not json at all", "This file isn't a score file"),
    ('{"hello": 1}', "This isn't a score file from Download score."),
    ('{"record": {"format": "precip-scoring-record"}, "forms": {"rstar_scoring_page": {}}}',
     "wasn't made for a dataset"),
    ('{"record": {"format": "precip-scoring-record", "dataset_id": "asos"}, "forms": {"another_form": {}}}',
     "has no form that this copy of the site can open"),
])
def test_open_refuses_other_files(page: Page, tmp_path: Path, content, message):
    file = tmp_path / "other.json"
    file.write_text(content)
    page.goto("index.html")
    open_file(page, file)
    expect(page.locator(".static-open-error")).to_contain_text(message)
    expect(page).to_have_url(re.compile(r"/docs/index\.html$"))


# ------------------------------------------------------------------ updates load as one set

def test_scripts_and_styles_carry_the_build_version(page: Page):
    """GitHub Pages lets browsers keep files for 10 minutes: each page asks for this build's scripts and styles."""
    paths = ["index.html", "start.html", "uredi/index.html?dataset=ghcn-daily", "metadata.html?id=ghcn-daily",
             "archive.html?id=noaa-ncei"]
    paths += [f"{p}?dataset=ghcn-daily" for p in ["calculator.html", "scores.html", *OTHER_PAGES]]
    for path in paths:
        page.goto(path)
        version = page.evaluate("window.RSTAR_STATIC.version")
        assert version
        refs = page.eval_on_selector_all(
            "script[src], link[rel='stylesheet'][href]", "els => els.map(e => e.getAttribute('src') || e.getAttribute('href'))"
        )
        local = [r for r in refs if not re.match(r"^(?:[a-z]+:|//)", r)]
        assert local and all(r.endswith(f"?v={version}") for r in local), local


# ------------------------------------------------------------------ step 3: the rest of the R* pages

@pytest.mark.parametrize("path", OTHER_PAGES)
def test_other_rstar_pages_work_with_no_server(page: Page, path):
    watch = Watch(page)
    page.goto(f"{path}?dataset=ghcn-daily")
    page.locator(OTHER_PAGES[path]).first.wait_for()
    page.wait_for_load_state("networkidle")

    # Every R* tab is in the copy now, and shown.
    tabs = page.locator("#page-nav a")
    expect(tabs).to_have_text(R_TABS)
    nav = page.locator("#topNav")
    expect(nav.get_by_role("link", name="View Scores")).to_have_count(0)
    expect(nav.get_by_role("link", name="Metadata")).to_be_visible()
    expect(nav.get_by_role("link", name="Datasets")).to_be_visible()
    expect_no_footer(page)
    assert missing_links(page) == []

    assert not [u for u in watch.requests if "/api/" in u], "a request reached for the server"
    assert watch.failed == []
    assert watch.errors == []


def test_top_bar_rstar_link_opens_the_scoring_app(page: Page):
    """With the R* Scoring App page in the copy, the top bar's R* link leads there, as on the main site."""
    open_form(page, "uredi", "ghcn-daily")
    page.locator("#topNav").get_by_role("link", name=re.compile(r"^R\*? ?Vulnerability Scoring")).click()
    expect(page).to_have_url(re.compile(r"/docs/scores\.html\?dataset=ghcn-daily"))


def test_rstar_guide_speaks_of_downloads(page: Page):
    page.goto("rstar-guide.html?dataset=ghcn-daily")
    main = page.locator("main")
    expect(main).to_contain_text("press Download score, then email the file to the workshop organizer")
    expect(main).to_contain_text("Open a score file")
    expect(main).not_to_contain_text("View Scores")
    expect(main).not_to_contain_text("Save score")
    expect(main).to_contain_text("Datasets page")
    # Its links to the other R* pages and the UReDI Guide are links in the copy.
    pages = main.locator(".guide-pages-table")
    expect(pages.get_by_role("link", name="R* Scoring App")).to_have_attribute("href", re.compile(r"^scores\.html"))
    expect(pages.get_by_role("link", name="Data Risk")).to_have_attribute("href", re.compile(r"^data-risk\.html"))
    expect(main.get_by_role("link", name="UReDI Guide").first).to_have_attribute(
        "href", re.compile(r"^uredi/index\.html\?dataset=ghcn-daily&tab=guide$"))


def test_category_menu_speaks_of_downloads(page: Page):
    """The category pages' bottom menu (the main site's notes/category-pager-plan.md), its words patched for the copy."""
    page.goto("people-risk.html?dataset=ghcn-daily")
    nav = page.get_by_role("navigation", name="Category pages")
    expect(nav.get_by_role("link", name="R* Scoring App", exact=True)).to_have_attribute("href", re.compile(r"^scores\.html"))

    page.goto("dependent-infrastructure.html?dataset=ghcn-daily")
    nav = page.get_by_role("navigation", name="Category pages")
    expect(nav.locator(".cat-pager-summary")).to_contain_text(
        "To send your scores, press Download score on the R* Scoring App page, then email the file to the workshop "
        "organizer.")
    expect(nav).not_to_contain_text("Save score")
    finish = nav.get_by_role("link", name="Finish scoring: Go to Download score on the R* Scoring App page")
    expect(finish).to_contain_text("Go to Download score")
    finish.click()
    expect(page).to_have_url(re.compile(r"/docs/scores\.html\?dataset=ghcn-daily#save-title$"))
    expect(page.get_by_role("heading", name="Save your scores")).to_be_focused()
    expect(page.get_by_role("button", name="Download score")).to_be_visible()


def test_uredi_guide_links_the_rstar_guide(page: Page):
    page.goto("uredi/index.html?dataset=ghcn-daily&tab=guide")
    link = page.locator("#urediGuidePanel").get_by_role("link", name="R* Guide").first
    expect(link).to_be_visible()
    link.click()
    expect(page).to_have_url(re.compile(r"/docs/rstar-guide\.html"))


def test_landing_links_the_guides_and_the_scoring_app(page: Page):
    page.goto("start.html")
    expect(page.locator("html[data-ready='true']")).to_have_count(1)
    expect(page.get_by_role("link", name="R* Guide")).to_have_attribute("href", "rstar-guide.html?dataset=asos")
    page.get_by_label("Dataset", exact=True).select_option("ghcn-daily")
    expect(page.get_by_role("link", name="R* Guide")).to_have_attribute("href", "rstar-guide.html?dataset=ghcn-daily")
    expect(page.get_by_role("link", name="UReDI Guide")).to_have_attribute(
        "href", "uredi/index.html?dataset=ghcn-daily&tab=guide")
    page.get_by_role("button", name="Open the R* Scoring App").click()
    expect(page).to_have_url(re.compile(r"/docs/scores\.html\?dataset=ghcn-daily$"))


def test_scoring_app_file_opens_in_a_fresh_browser(page: Page, browser, base_url, tmp_path: Path):
    # A score changed on a category page goes in the R* Scoring App page's file.
    page.goto("data-risk.html?dataset=ghcn-daily")
    group = page.get_by_role("group", name="Your score for D-1")
    group.get_by_role("radio", name="0", exact=True).check()
    open_form(page, "app", "ghcn-daily")
    expect(page.get_by_text("Your name and email are optional; tick at least one Dataset experience box")).to_be_visible()
    file = download(page, tmp_path)
    assert list(json.loads(file.read_text())["forms"]) == ["rstar_scoring_page"]

    other = browser.new_context(base_url=base_url)
    try:
        fresh = other.new_page()
        fresh.goto("index.html")
        open_file(fresh, file)
        expect(fresh).to_have_url(re.compile(r"/docs/scores\.html\?dataset=ghcn-daily$"))
        expect(fresh.locator("html[data-saved='opened']")).to_have_count(1)
        notice = fresh.locator("#savedNotice")
        expect(notice).to_contain_text("Opened your score file from")
        expect(notice).not_to_contain_text("Save replaces it")
        theirs = json.loads(file.read_text())["record"]["scorer_id"]
        expect(notice).to_contain_text(f"Your scorer ID in this browser is now {theirs}")
        expect(fresh.get_by_label("Heavy user", exact=True)).to_be_checked()

        fresh.goto("data-risk.html?dataset=ghcn-daily")
        group = fresh.get_by_role("group", name="Your score for D-1")
        expect(group.get_by_role("radio", name="0", exact=True)).to_be_checked()
    finally:
        other.close()


# ------------------------------------------------------------------ step 4: the dashboard and Metadata pages

METADATA_TABS = ["overview", "details", "graph", "dataset-graph", "research", "archives"]


def check_page(page: Page, watch: Watch):
    """No server parts, no request for the server, no failed response or error, every shown link in the copy."""
    page.wait_for_load_state("networkidle")
    nav = page.locator("#topNav")
    expect(nav.get_by_role("link", name="View Scores")).to_have_count(0)
    expect_no_footer(page)
    assert missing_links(page) == []
    assert not [u for u in watch.requests if "/api/" in u], "a request reached for the server"
    assert watch.failed == []
    assert watch.errors == []


def test_dashboard_is_the_front_page(page: Page):
    watch = Watch(page)
    page.goto("")
    expect(page.locator("#datasetList .dataset-card").first).to_be_visible()
    note = page.locator("#static-dashboard-note")
    expect(note).to_contain_text("can't open the main site")
    expect(note.get_by_role("button", name="Open a score file")).to_be_visible()
    expect(note.get_by_role("link", name="How this copy works")).to_have_attribute("href", "start.html")
    expect(page.locator("#topNav").get_by_role("link", name="Datasets")).to_have_attribute("aria-current", "page")
    check_page(page, watch)


@pytest.mark.parametrize("dataset", DATASETS)
@pytest.mark.parametrize("tab", METADATA_TABS)
def test_metadata_tabs_work_with_no_server(page: Page, dataset, tab):
    watch = Watch(page)
    page.goto(f"metadata.html?id={dataset}&tab={tab}")
    page.locator("main").first.wait_for()
    expect(page.locator("#topNav").get_by_role("link", name="Metadata")).to_have_attribute("aria-current", "page")
    check_page(page, watch)


def test_archive_page_works_with_no_server(page: Page):
    watch = Watch(page)
    page.goto("archive.html?id=noaa-ncei")
    page.locator("main").first.wait_for()
    check_page(page, watch)


def test_old_dataset_page_forwards_to_metadata(page: Page):
    page.goto("dataset.html?id=ghcn-daily")
    expect(page).to_have_url(re.compile(r"/docs/metadata\.html\?id=ghcn-daily"))


def test_how_this_copy_works_links_back_to_the_datasets(page: Page):
    watch = Watch(page)
    page.goto("start.html")
    nav = page.locator("#topNav")
    expect(nav.get_by_role("link", name="How this copy works")).to_have_attribute("aria-current", "page")
    nav.get_by_role("link", name="Datasets").click()
    expect(page.locator("#static-dashboard-note")).to_be_visible()
    assert watch.errors == []
