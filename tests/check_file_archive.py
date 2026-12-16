"""Check the direct-file archive with Python Playwright and its Chromium browser."""

import json
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]


def check_thread(page, snapshot):
    expect(page.locator("details.discussion-note")).to_have_count(len(snapshot["replies"]))
    expect(page.locator("details.discussion-note[open]")).to_have_count(0)
    expect(page.locator(".paper-section > .discussion-status:last-child")).to_contain_text("Discussion snapshot")
    posts = page.locator(".discussion-note").evaluate_all("""notes => notes.map(note => ({
        id: note.id.slice(5),
        parent: note.parentElement.closest('.discussion-note')?.id.slice(5),
        title: note.querySelector(':scope > summary .note-title').textContent,
        url: note.querySelector(':scope > .note-attribution .note-source').href,
        labels: [...note.querySelectorAll(':scope > .note-fields dt')].map(e => e.dataset.field),
        values: [...note.querySelectorAll(':scope > .note-fields dd')].map(e => e.textContent)
    }))""")
    by_id = {post["id"]: post for post in posts}
    for parent in {reply["replyTo"] for reply in snapshot["replies"]}:
        expected = [r["id"] for r in snapshot["replies"] if r["replyTo"] == parent]
        assert [p["id"] for p in posts if (p.get("parent") or snapshot["forum"]) == parent] == expected
    for reply in snapshot["replies"]:
        post = by_id[reply["id"]]
        assert (post.get("parent") or snapshot["forum"]) == reply["replyTo"]
        assert post["title"] == reply["title"]
        assert parse_qs(urlparse(post["url"]).query) == {"id": [snapshot["forum"]], "noteId": [reply["id"]]}
        assert post["labels"] == [field["label"] for field in reply["fields"]]
        assert len(post["values"]) == len(reply["fields"])
        for text, field in zip(post["values"], reply["fields"]):
            actual = text if isinstance(field["value"], str) else json.loads(text)
            assert actual == field["value"], (post["id"], field["label"])

    # Open a top-level review and a response by keyboard, then close the parent.
    thread = page.locator(".discussion-list > details:has(> .discussion-children)").first
    if thread.count():
        parent = thread.locator(":scope > summary")
        child = thread.locator(":scope > .discussion-children > details").first
        expect(child.locator(":scope > summary")).to_be_hidden()
        parent.focus()
        parent.press("Enter")
        expect(child.locator(":scope > summary")).to_be_visible()
        child.locator(":scope > summary").press("Space")
        expect(child.locator(":scope > .note-attribution")).to_be_visible()
        parent.click()
        expect(child.locator(":scope > .note-attribution")).to_be_hidden()


def main():
    papers = json.loads((ROOT / "data/papers.json").read_text(encoding="utf-8"))
    paper = next(entry for entry in papers if entry.get("openreview"))

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            ignore_default_args=["--allow-file-access-from-files", "--disable-web-security"]
        )
        page = browser.new_page(offline=True)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto((ROOT / "papers.html").as_uri())
        expect(page.locator(".paper-row")).to_have_count(len(papers))

        search = page.get_by_role("searchbox")
        search.fill(paper["openreview"])
        expect(page.locator(".paper-title")).to_have_text([paper["title"]])
        page.reload()
        expect(search).to_have_value(paper["openreview"])
        expect(page.locator(".paper-title")).to_have_text([paper["title"]])

        page.get_by_role("link", name="Suggest a paper").click()
        page.get_by_role("textbox").fill("https://openreview.net/pdf?id=" + paper["openreview"])
        page.get_by_role("button", name="Check paper").click()
        expect(page.get_by_role("heading", level=1)).to_have_text(paper["title"])
        for entry in papers:
            page.goto((ROOT / "papers.html").as_uri() + "?paper=" + entry["id"])
            expect(page.get_by_role("heading", level=1)).to_have_text(entry["title"])
            expect(page.get_by_role("link", name="PDF", exact=True)).to_have_count(1)
            expect(page.locator("object, iframe, .paper-reader, .paper-text")).to_have_count(0)
            path = ROOT / "data/discussions" / (entry["id"] + ".json")
            if entry.get("openreview") and path.is_file():
                check_thread(page, json.loads(path.read_text(encoding="utf-8")))
            else:
                expect(page.locator(".discussion-actions a").first).to_be_visible()
        assert not errors, errors
        browser.close()

    print("Direct-file catalogue, search, reload, duplicate redirect and discussion passed.")


if __name__ == "__main__":
    main()
