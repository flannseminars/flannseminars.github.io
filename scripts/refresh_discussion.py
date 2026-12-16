"""Refresh the readable public replies for one curated OpenReview forum."""

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import sys
from urllib.error import URLError
from urllib.parse import urlencode
from urllib.request import urlopen

if __package__:
    from .build_offline_archive import build, write_atomic
else:
    from build_offline_archive import build, write_atomic


ROOT = Path(__file__).resolve().parents[1]


def public(item):
    """Only copy material explicitly readable by everyone."""
    readers = item.get("readers")
    return isinstance(readers, list) and "everyone" in readers and not item.get("nonreaders")


def public_content(note):
    """Keep verbatim public field values, in the order OpenReview returned them."""
    result = {}
    for key, field in note["content"].items():
        if isinstance(field, dict) and not note.get("invitation"):
            if field.get("nonreaders") or ("readers" in field and not public(field)):
                continue
            # API 2 wraps each field; API 1 stores values directly, including objects.
            field = field["value"]
        result[key] = field
    return result


def pack_reply(note):
    content = public_content(note)
    invitations = note.get("invitations") or ([note["invitation"]] if note.get("invitation") else [])
    title = content.get("title")
    if isinstance(title, str) and title:
        del content["title"]
    else:
        title = invitations[0].rsplit("/", 1)[-1].replace("_", " ") if invitations else "Reply"
    signatures = note.get("signatures", [])
    created = note.get("cdate")
    if created is None:
        created = note.get("tcdate")
    posted = datetime.fromtimestamp(created / 1000, tz=timezone.utc).date().isoformat() if created is not None else None
    return {
        "id": note["id"],
        "replyTo": note["replyto"],
        "title": title,
        "signatures": signatures,
        "invitations": invitations,
        "author": ", ".join(signatures),
        "posted": posted,
        **{key: note[key] for key in ("cdate", "tcdate", "mdate", "tmdate", "license") if key in note},
        "fields": [{"label": key, "value": value} for key, value in content.items()],
    }


def extract_replies(payload, forum_id):
    notes = payload["notes"]
    root = next((note for note in notes if note.get("id") == forum_id), None)
    if not root or root.get("ddate") or not public(root):
        raise ValueError("The response must include the publicly readable forum note.")

    details = root.get("details", {})
    if len(notes) == 1 and "replies" in details:
        replies = details["replies"]
        if not isinstance(replies, list) or details.get("replyCount") != len(replies):
            raise ValueError("Request details=replies,replyCount and include every reply in the export.")
    else:
        if payload.get("count") != len(notes):
            raise ValueError("Incomplete forum response. Include all pages and the original note count.")
        replies = [note for note in notes if note is not root]

    result = []
    seen = {forum_id}
    for note in replies:
        if not public(note) or note.get("ddate"):
            continue
        if note["forum"] != forum_id or note["id"] in seen:
            raise ValueError("The response contains a foreign or duplicate note.")
        seen.add(note["id"])
        result.append(pack_reply(note))
    return result


def fetch_forum(host, forum_id):
    # Anonymous reads apply OpenReview's own note- and field-level permissions.
    base = f"https://{host}/notes?"
    params = {"forum": forum_id, "limit": 1000, "count": "true"}
    with urlopen(base + urlencode(params), timeout=20) as response:
        payload = json.load(response)
    notes = payload["notes"]
    count = payload["count"]
    while len(notes) < count:
        params["offset"] = len(notes)
        with urlopen(base + urlencode(params), timeout=20) as response:
            page = json.load(response)
        reported_count = page.get("count")
        if not page["notes"] or (reported_count is not None and reported_count != count):
            raise ValueError("The forum changed during pagination, or its response was truncated.")
        notes.extend(page["notes"])
    return extract_replies(payload, forum_id)


def fetch_replies(forum_id):
    errors = []
    for host in ("api2.openreview.net", "api.openreview.net"):
        try:
            return fetch_forum(host, forum_id)
        except (URLError, TimeoutError, ValueError, KeyError) as error:
            errors.append(f"{host}: {error}")
    raise ValueError("Could not retrieve all public replies. " + " / ".join(errors) +
                     ". Use --from-json with a complete anonymous OpenReview notes export.")


def refresh(paper_id, source):
    papers = json.loads((ROOT / "data" / "papers.json").read_text(encoding="utf-8"))
    paper = next((p for p in papers if p["id"] == paper_id), None)
    if not paper or not paper.get("openreview"):
        raise ValueError("Choose a paper id in data/papers.json that has an OpenReview forum.")
    if not re.fullmatch(r"[a-zA-Z0-9_-]+", paper_id):
        raise ValueError("The paper id must be a filename-safe catalogue slug.")
    forum = paper["openreview"]
    if source:
        payload = json.loads(source.read_text(encoding="utf-8"))
        if len(payload["notes"]) == 1 and "replies" not in payload["notes"][0].get("details", {}):
            raise ValueError("A root note alone cannot verify an empty thread. Request details=replies,replyCount.")
        replies = extract_replies(payload, forum)
    else:
        replies = fetch_replies(forum)

    record = {
        "forum": forum,
        # A local export can be older than today's import.
        ("importedOn" if source else "asOf"): datetime.now(timezone.utc).date().isoformat(),
        "complete": True,
        "source": {"label": "OpenReview", "url": "https://openreview.net/forum?" + urlencode({"id": forum})},
        "replies": replies,
    }
    directory = ROOT / "data" / "discussions"
    directory.mkdir(exist_ok=True)
    destination = directory / (paper_id + ".json")
    # Keep the previous readable snapshot if retrieval or writing fails.
    content = json.dumps(record, ensure_ascii=False, indent=2) + "\n"
    write_atomic(destination, content.encode("utf-8"))
    try:
        build(ROOT)
    except (OSError, ValueError, TypeError, KeyError) as error:
        raise ValueError(f"Saved {destination.name}, but the offline archive could not be rebuilt. "
                         f"Run python3 scripts/build_offline_archive.py after fixing the error: {error}") from error
    print(f"Saved {len(replies)} public replies to {destination.relative_to(ROOT)}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("paper_id", help="Local id in data/papers.json")
    parser.add_argument("--from-json", type=Path, help="Complete anonymous /notes?forum= export or /notes?id=...&details=replies,replyCount response")
    args = parser.parse_args()
    try:
        refresh(args.paper_id, args.from_json)
    except (OSError, ValueError, TypeError, KeyError) as error:
        print(error, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
