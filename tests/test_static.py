"""The download-only copy in docs/: the landing page, and both forms with no server.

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


def open_form(page: Page, form: str, dataset: str) -> Watch:
    watch = Watch(page)
    path, ready, *_ = FORMS[form]
    page.goto(f"{path}?dataset={dataset}")
    page.locator(ready).wait_for()
    return watch


# ------------------------------------------------------------------ landing page

def test_landing_lists_datasets_and_opens_both_forms(page: Page):
    page.goto("index.html")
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

    page.goto("index.html?dataset=aorc")
    expect(page.locator("html[data-ready='true']")).to_have_count(1)
    expect(choose).to_have_value("aorc")
    page.get_by_role("button", name="Open the UReDI Calculator").click()
    expect(page).to_have_url(re.compile(r"/docs/uredi/index\.html\?dataset=aorc$"))


def test_home_link_brings_the_dataset_back(page: Page):
    open_form(page, "rstar", "ghcn-daily")
    page.locator("#topNav").get_by_role("link", name="Home").click()
    expect(page.locator("html[data-ready='true']")).to_have_count(1)
    expect(page.get_by_label("Dataset", exact=True)).to_have_value("ghcn-daily")


# ------------------------------------------------------------------ both forms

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
    expect(nav.get_by_role("link", name="Metadata")).to_have_count(0)
    expect(page.locator("#static-footer")).to_contain_text("framework")

    assert not [u for u in watch.requests if "/api/" in u], "a request reached for the server"
    assert watch.failed == []
    assert watch.errors == []


@pytest.mark.parametrize("form", FORMS)
def test_every_shown_link_is_in_the_copy(page: Page, form):
    open_form(page, form, "ghcn-daily")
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
    assert missing == []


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
        page.get_by_role("button", name="Download score", exact=True).click()
    file = tmp_path / info.value.suggested_filename
    info.value.save_as(file)

    record = json.loads(file.read_text())
    Draft202012Validator(SCHEMAS["scoring-record.schema.json"], registry=REGISTRY,
                         format_checker=FormatChecker()).validate(record)
    assert record["record"]["dataset_id"] == dataset
    assert list(record["forms"]) == [key]
    assert record["forms"][key]["supplement"]["scorer"]["experience"] == ["heavy_user"]
    if form == "rstar":
        framework = page.evaluate("window.RSTAR_STATIC.framework")
        assert framework and record["forms"][key]["submission"]["framework_version"] == framework

    # The organizers' split command reads it back into the colleague's form.
    out = tmp_path / "split"
    done = subprocess.run([sys.executable, "-m", "rstar_api", "split", str(file), str(out)],
                          cwd=MAIN / "backend", capture_output=True, text=True)
    assert done.returncode == 0, done.stderr
    names = [p.name for p in out.iterdir()]
    assert any(f"_{dataset}_{split_name}_" in n and not n.endswith(".supplement.json") for n in names), names
