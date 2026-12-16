import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

const suggestionFile = new URL("../js/paper-suggestion.js", import.meta.url);
const suggestionScript = await readFile(suggestionFile, "utf8");
const { parsePaperLink, resolveSuggestion } = runInNewContext(suggestionScript + "\npaperSuggestion", { URL });

test("alternate sources, versions and reply links open the existing discussion", () => {
    const papers = [{ id: "transformer", openreview: "Forum_a-B", arxiv: "1706.03762" }];
    for (const link of [
        "https://openreview.net/forum?id=Forum_a-B&noteId=Reply",
        "openreview.net/pdf?id=Forum_a-B",
        "https://export.arxiv.org/pdf/1706.03762v7.pdf#page=2",
        "https://arxiv.org/html/1706.03762v2",
        "https://www.alphaxiv.org/ko/overview/1706.03762v3",
    ]) {
        assert.equal(resolveSuggestion(papers, link)?.paperUrl, "?paper=transformer", link);
    }
    const older = [{ id: "legacy", arxiv: "math/0309136" }];
    assert.equal(resolveSuggestion(older, "arxiv.org/abs/math.GT/0309136v2")?.paperUrl, "?paper=legacy");
});

test("a new paper offers a prefilled issue draft using the canonical link", () => {
    const papers = [{ id: "another", openreview: "CaseSensitive" }];
    const result = resolveSuggestion(papers, "https://openreview.net/pdf?id=casesensitive");
    const draft = new URL(result.issueUrl);
    assert.equal(draft.origin + draft.pathname, "https://github.com/flannseminars/flannseminars.github.io/issues/new");
    assert.match(draft.searchParams.get("title"), /casesensitive/);
    assert.ok(draft.searchParams.get("body").includes("https://openreview.net/forum?id=casesensitive"));
    assert.equal(papers.length, 1);
});

test("unsupported hosts and non-paper links cannot create an issue draft", () => {
    for (const value of ["", "openreview.net/forum", "arxiv.org/list/cs.CL/new",
        "https://arxiv.org.evil.example/abs/1706.03762", "ftp://arxiv.org/abs/1706.03762"]) {
        assert.equal(resolveSuggestion([], value), null, value);
    }
});

test("catalogue records have valid metadata and unique paper and source IDs", async () => {
    const file = new URL("../data/papers.json", import.meta.url);
    const papers = JSON.parse(await readFile(file, "utf8"));
    assert.ok(Array.isArray(papers));
    const used = new Set();
    for (const paper of papers) {
        for (const key of ["id", "title"]) {
            assert.ok(typeof paper[key] === "string" && paper[key].trim(), `Missing ${key} on ${paper.id}`);
        }
        assert.match(paper.id, /^[\w-]+$/);
        assert.ok(Array.isArray(paper.authors) && paper.authors.length, `Missing authors on ${paper.id}`);
        for (const author of paper.authors) assert.ok(typeof author === "string" && author.trim(), paper.id);
        assert.match(paper.published, /^\d{4}-\d{2}(?:-\d{2})?$/);
        const calendarDate = paper.published.length === 7 ? paper.published + "-01" : paper.published;
        const published = new Date(calendarDate + "T00:00:00Z");
        assert.ok(Number.isFinite(published.getTime()), `Invalid date on ${paper.id}`);
        assert.equal(published.toISOString().slice(0, 10), calendarDate, paper.id);
        assert.ok(paper.openreview || paper.arxiv, `Missing source on ${paper.id}`);

        const ids = ["paper/" + paper.id];
        if (paper.openreview) {
            assert.match(paper.openreview, /^[\w-]+$/);
            ids.push("openreview/" + paper.openreview);
        }
        if (paper.arxiv) {
            assert.equal(parsePaperLink("https://arxiv.org/abs/" + paper.arxiv)?.id, paper.arxiv, paper.id);
            ids.push("arxiv/" + paper.arxiv);
        }
        for (const id of ids) {
            assert.ok(!used.has(id), `Duplicate catalogue identifier ${id}`);
            used.add(id);
        }
    }
});
