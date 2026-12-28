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

## Community comments, thanks and profiles

Anyone with a GitHub account can comment on a paper, thank someone for a comment, and describe themselves on a profile. Each of these is one small file that arrives as a pull request. The page opens GitHub with the file already written and placed, and GitHub forks the repository for the contributor and offers to open the pull request. Nothing appears on the site until an organizer merges it and rebuilds the data.

| File | What it is |
| --- | --- |
| `data/comments/PAPER_ID/COMMENT_ID.md` | A comment. The file name, without `.md`, is its ID and its link anchor: `papers.html?paper=PAPER_ID#comment-COMMENT_ID`. |
| `data/thanks/PAPER_ID/COMMENT_ID/USERNAME.md` | A thanks. The file is named after the thanker's username in lowercase, so nobody can thank a comment twice. |
| `data/people/USERNAME.md` | An optional profile: a display name, an `https://` homepage and a short description below the header. |
| `data/community-goal.json` | The group goal shown in the sidebar until its deadline: a title, a text, a target number of comments and a deadline. An optional `start` date counts only comments from that day on. Delete the file to hide the goal. |

A comment looks like this:

```
---
name: Ada Lovelace
github: adalovelace
date: 2026-12-28
time: 17:38
reply_to: 2026-12-14-mokafor
---

The comment text, kept verbatim. Line breaks are preserved.
```

`name` is optional and defaults to the username. `time` is optional, in UTC as `HH:MM`. The form fills it in, and readers see it in their own time zone. Comments are ordered by date, then time. `reply_to` is optional and names another comment on the same paper. Every reply, however indirect, is listed once under the comment that started the thread. A reply to a reply shows whom it answers. A thanks has only `github` and `date`.

In the text, web addresses become links, `**text**` is shown in bold, and `@username` links to the profile of someone who has commented on the same paper. Posts longer than about 16 lines start folded behind "Show more".

### Reviewing a pull request

1. Check that the `github` field matches the pull request's author. This is what ties a comment, thanks or profile to a GitHub account, so do not merge anything posted on someone else's behalf.
2. Check that a comment is on topic and follows the community's norms. You can suggest edits in the review, or edit the file before merging.
3. Contributors must not add `featured` or `sample` lines. Only organizers add those.
4. Merge, then run `python3 scripts/build_offline_archive.py` from the repository root and commit the result. This checks every file and rebuilds `data/comments/PAPER_ID.json`, `data/community.json` and `data/paper-archive-offline.js`. The `--check` option reports any malformed file or stale data.

To remove a comment, delete its file and its thanks folder, then rebuild. Its replies then show as top-level comments. Merged files stay in the repository's history, and the comment form tells contributors so.

### Featuring a comment

Add a line `featured: why it stands out` to the comment's header and rebuild. The reason is shown under the comment and on the commenter's profile. Feature good critiques and patient answers to newcomers, not only praise: it shows that disagreement is welcome whoever it comes from.

### Profiles and badges

Each person who has commented gets a profile at `papers.html?user=USERNAME`. It shows their comments, featured comments, counts of comments, replies, papers discussed and thanks received, and any badges. Counts appear only on profiles, never next to comments, and profiles have no fields for affiliation or position. The build computes everything from the files above:

| Badge | Earned by |
| --- | --- |
| Opened a discussion | Writing the first comment on a paper |
| Sparked a conversation | Writing a comment someone else replied to |
| Welcomed a newcomer | Replying to someone's first comment |
| Wide reader | Commenting on three or more papers |
| Featured | Writing a comment the organizers featured |
| Appreciated | Being thanked by three or more people |

The People page, `papers.html?people=recent`, lists everyone who has commented with the same counts. It sorts by recent activity, by newest member or by name, and never by a count, and it shows no rank numbers. Ranked leaderboards tend to motivate the people at the top and discourage the rest.

The sidebar shows the group goal and the six most recent comments. It is hidden on narrow phone screens. The archive lists each paper's comment count and invites a first comment on papers that have none.

### Sample data

The sample comments, thanks and profile have `sample: true`. The page labels them and does not link their made-up usernames to GitHub profiles or load their avatars. Delete them before announcing the feature: run `grep -rl '^sample: true' data/comments data/thanks data/people | xargs rm` from the repository root, then rebuild. The form sends pull requests to the branch named at the top of `js/paper-comments.js`. Change it there when the page moves to another branch.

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
