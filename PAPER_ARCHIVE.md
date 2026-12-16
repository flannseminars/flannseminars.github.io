# Maintaining the paper archive

Any public OpenReview forum can be suggested and added after organizer review. A forum ID is enough to identify the discussion, independently of any third-party dataset. The archive reads its approved papers from `data/papers.json`. Visitors can suggest an OpenReview, arXiv, or alphaXiv link from `papers.html?suggest=1`. A known link opens its paper page. For a new link, the visitor can open a prefilled GitHub issue, edit it and submit it for review.

## Reviewing suggestions

1. Review the suggestions when convenient. Open each source page and check the paper’s title, authors and public discussion. [Repository issues](https://github.com/flannseminars/flannseminars.github.io/issues)
2. Search the archive by title and check both the OpenReview forum ID and the arXiv ID. An OpenReview submission and its arXiv preprint can have unrelated identifiers. If you find the paper, add any missing source ID to its existing record. Keep the existing archive ID so shared links continue to work.
3. To accept a new paper, add one record to `data/papers.json`. Copy the structure of an existing entry and follow the field definitions below.
4. For an OpenReview paper, refresh its public discussion with `python3 scripts/refresh_discussion.py PAPER_ID` from the repository root. Use the record’s archive ID as `PAPER_ID`. The command saves the snapshot in `data/discussions/PAPER_ID.json` and rebuilds the offline data. Refresh again to pick up later replies.
5. After editing the catalogue or a snapshot by hand, run `python3 scripts/build_offline_archive.py` from the repository root. This regenerates `data/paper-archive-offline.js` for opening the page directly from disk. Use `python3 scripts/build_offline_archive.py --check` to verify it matches the JSON files.
6. Double-click `papers.html` to preview the archive. Find the paper under its publication month and check its PDF and discussion. Run `node --test tests/paper-archive.test.mjs` to check the catalogue and suggestion links.

With Python Playwright and Chromium installed, `python3 tests/check_file_archive.py` opens the HTML file with network access disabled and checks search, reloads, duplicate links, and saved replies.

## Public discussion snapshots

The refresh command queries OpenReview by forum ID. It copies public posts, including reviews, author responses, decisions and nested replies. A paper with no saved thread still links to the original forum. Readers can use that link to see new posts or reply where the venue permits it. [OpenReview forum queries](https://docs.openreview.net/how-to-guides/data-retrieval-and-modification/how-to-get-all-notes-for-submissions-reviews-rebuttals-etc)

For an existing anonymous OpenReview export, run `python3 scripts/refresh_discussion.py PAPER_ID --from-json public-notes.json`. Use a full `/notes?forum=FORUM_ID&count=true` response containing the root, all pages of notes and their total count. A root response from `/notes?id=FORUM_ID&details=replies,replyCount` also works and can verify an empty thread. Incomplete responses leave the previous snapshot in place.

The four initial threads come from dated copies of the raw OpenReview records. Each paper page links to its source revision and each post links to the original note. Text is displayed verbatim, including Markdown and mathematical notation. [Raw archive description](https://huggingface.co/datasets/latkes/ai-research-index-iclr-openreview) · [OpenReview comment terms](https://openreview.net/legal/terms)

## Catalogue fields

| Field | What to enter |
| --- | --- |
| `id` | A unique, stable slug used in `papers.html?paper=ID` and the snapshot filename. |
| `title`, `authors` | The published title and an array of author names in paper order. |
| `published` | The OpenReview publication date (`pdate`) or arXiv v1 submission date in `YYYY-MM-DD` format. If the journal gives only a publication month, `YYYY-MM` also works. This determines the archive year and month. |
| `dateSource` | Set to `"arxiv"` if a paper has both identifiers and its archive date comes from arXiv. |
| `summary` | Optional text used by keyword search. |
| `venue` | The venue name, if available. |
| `openreview` | The case-sensitive forum ID from `openreview.net/forum?id=…`. |
| `arxiv` | The arXiv ID without a version suffix, such as `1706.03762` or `hep-th/9901001`. alphaXiv uses the same ID. |

Include at least one source ID. Include both when available so links to either source lead to the same discussion. The submission form also recognizes PDF links, arXiv versions, and OpenReview forum links to individual replies.

For *The Transformer Cookbook*, the journal record and camera-ready paper give only the publication month. Its archive entry uses the arXiv v1 date, October 1, 2025. [Submission history](https://arxiv.org/abs/2510.00368)

For an OpenReview-only paper without a publication date, use the date its forum first became public (`odate`). [OpenReview date definitions](https://docs.openreview.net/getting-started/frequently-asked-questions/how-do-i-locate-the-date-a-submission-is-made-public)
