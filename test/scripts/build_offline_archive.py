"""Package the paper catalogue, public replies and community contributions.

Community contributions are small Markdown files that arrive as pull requests:
  data/comments/PAPER_ID/COMMENT_ID.md           a comment
  data/thanks/PAPER_ID/COMMENT_ID/USERNAME.md    a thanks for a comment
  data/people/USERNAME.md                        an optional profile
This script checks them and writes the files the page reads:
  data/comments/PAPER_ID.json    each paper's comments
  data/community.json            profiles, badges, recent comments and the goal
  data/paper-archive-offline.js  everything, for opening papers.html from disk
"""

import argparse
from datetime import date as Date
import json
from pathlib import Path
import re
import sys
import tempfile


ROOT = Path(__file__).resolve().parents[1]
BUNDLE_NAME = "paper-archive-offline.js"
SLUG = re.compile(r"[a-zA-Z0-9_-]+")
GITHUB_USER = re.compile(r"[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}")
DATE = re.compile(r"\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])")
TIME = re.compile(r"(?:[01]\d|2[0-3]):[0-5]\d")
COMMENT_KEYS = {"name", "github", "date", "time", "reply_to", "featured", "sample"}
THANKS_KEYS = {"github", "date", "sample"}
PROFILE_KEYS = {"name", "homepage", "sample"}
RECENT_COUNT = 6
WIDE_READER_PAPERS = 3
APPRECIATED_THANKS = 3


def dump_json(value):
    return json.dumps(value, ensure_ascii=False, indent=2, allow_nan=False)


def parse_file(path, keys):
    """Read a header of `key: value` lines between --- markers, then the text."""
    text = path.read_text(encoding="utf-8").replace("\r\n", "\n")
    match = re.fullmatch(r"---\n(.*?)\n---\n?(.*)", text, re.DOTALL)
    if not match:
        raise ValueError(f"{path}: start with a header between two --- lines")
    header = {}
    for line in match[1].split("\n"):
        if not line.strip():
            continue
        key, sep, value = line.partition(":")
        key = key.strip()
        if not sep or key not in keys:
            raise ValueError(f"{path}: unknown header line {line!r}")
        header[key] = value.strip()
    if "github" in keys and not GITHUB_USER.fullmatch(header.get("github", "")):
        raise ValueError(f"{path}: github must be a GitHub username")
    if "date" in keys and not DATE.fullmatch(header.get("date", "")):
        raise ValueError(f"{path}: date must be YYYY-MM-DD")
    return header, match[2].strip("\n").rstrip()


def comment_order(comment):
    """Oldest first. The time, in UTC, is optional, so comments without one come first that day."""
    return comment["date"], comment.get("time", ""), comment["id"]


def is_sample(header):
    return header.get("sample", "").lower() == "true"


def parse_comment(path):
    header, body = parse_file(path, COMMENT_KEYS)
    if not body.strip():
        raise ValueError(f"{path}: the comment text is empty")
    github = header["github"]
    comment = {"id": path.stem, "name": header.get("name") or github, "github": github,
               "date": header["date"], "body": body}
    if header.get("time"):
        if not TIME.fullmatch(header["time"]):
            raise ValueError(f"{path}: time must be HH:MM, in UTC")
        comment["time"] = header["time"]
    if header.get("reply_to"):
        comment["replyTo"] = header["reply_to"]
    # Organizers add `featured: why it stands out` when they feature a comment.
    if header.get("featured"):
        comment["featured"] = header["featured"]
    if is_sample(header):
        comment["sample"] = True
    return comment


def md_files(directory, pattern_hint):
    for path in sorted(directory.iterdir()):
        if path.name.startswith("."):
            continue
        if path.suffix != ".md" or not SLUG.fullmatch(path.stem):
            raise ValueError(f"{path}: files here are named like {pattern_hint}")
        yield path


def load_comments(directory):
    comments = [parse_comment(path) for path in md_files(directory, "2026-12-28-username.md")]
    ids = {comment["id"] for comment in comments}
    for comment in comments:
        if comment.get("replyTo") and comment["replyTo"] not in ids:
            raise ValueError(f"{directory / (comment['id'] + '.md')}: reply_to names no comment on this paper")
    comments.sort(key=comment_order)
    return comments


def load_thanks(data, comments):
    """Attach each thanks to its comment. A file's name is the thanker's username."""
    root = data / "thanks"
    if not root.is_dir():
        return
    by_id = {(paper, comment["id"]): comment for paper, items in comments.items() for comment in items}
    for paper_dir in sorted(p for p in root.iterdir() if not p.name.startswith(".")):
        for comment_dir in sorted(p for p in paper_dir.iterdir() if not p.name.startswith(".")):
            if not any(comment_dir.glob("*.md")):
                continue  # Git does not keep empty folders, so they mean nothing.
            comment = by_id.get((paper_dir.name, comment_dir.name))
            if not comment:
                raise ValueError(f"{comment_dir}: no comment with this ID on {paper_dir.name}")
            for path in md_files(comment_dir, "username.md"):
                header, _ = parse_file(path, THANKS_KEYS)
                github = header["github"]
                if path.stem != github.lower():
                    raise ValueError(f"{path}: name the file after the github username, in lowercase")
                if github.lower() == comment["github"].lower():
                    raise ValueError(f"{path}: people cannot thank their own comments")
                comment.setdefault("thanks", []).append({"github": github, "date": header["date"]})
    for comment in by_id.values():
        comment.get("thanks", []).sort(key=lambda thanks: (thanks["date"], thanks["github"].lower()))


def load_profiles(data):
    root = data / "people"
    profiles = {}
    if not root.is_dir():
        return profiles
    for path in md_files(root, "username.md"):
        header, about = parse_file(path, PROFILE_KEYS)
        homepage = header.get("homepage", "")
        if homepage and not homepage.startswith("https://"):
            raise ValueError(f"{path}: homepage must start with https://")
        profile = {"name": header.get("name", ""), "homepage": homepage, "about": about}
        if is_sample(header):
            profile["sample"] = True
        profiles[path.stem.lower()] = profile
    return profiles


def build_community(papers, comments, profiles, goal):
    """Derive profiles, statistics and badges from the comment files alone."""
    people = {}

    def person(github):
        key = github.lower()
        if key not in people:
            people[key] = {"github": github, "comments": [], "thanksGiven": 0, "badges": {}}
        return people[key]

    everything = sorted(((paper, comment) for paper, items in comments.items() for comment in items),
                        key=lambda pair: comment_order(pair[1]))
    first_comment = {}
    for paper, comment in everything:
        first_comment.setdefault(comment["github"].lower(), (paper, comment["id"]))

    for paper, items in comments.items():
        by_id = {comment["id"]: comment for comment in items}
        top_level = [comment for comment in items if not comment.get("replyTo")]
        for comment in items:
            author = person(comment["github"])
            parent = by_id.get(comment.get("replyTo"))
            entry = {"paper": paper, **{k: v for k, v in comment.items() if k != "github"}}
            if parent:
                entry["replyToName"] = parent["name"]
            author["comments"].append(entry)
            for thanks in comment.get("thanks", []):
                person(thanks["github"])["thanksGiven"] += 1
            if parent and parent["github"].lower() != comment["github"].lower():
                # Replies to someone else count toward the person replied to.
                parent_author = person(parent["github"])
                parent_author["badges"]["conversation"] = parent_author["badges"].get("conversation", 0) + 1
                if first_comment[parent["github"].lower()] == (paper, parent["id"]):
                    author["badges"]["welcome"] = author["badges"].get("welcome", 0) + 1
            if comment.get("featured"):
                author["badges"]["featured"] = author["badges"].get("featured", 0) + 1
        if top_level:
            opener = person(top_level[0]["github"])
            opener["badges"]["opened"] = opener["badges"].get("opened", 0) + 1

    for key, profile in people.items():
        own = profile["comments"]
        own.sort(key=comment_order, reverse=True)
        thanked_by = {t["github"].lower() for entry in own for t in entry.get("thanks", [])}
        papers_discussed = {entry["paper"] for entry in own}
        if len(papers_discussed) >= WIDE_READER_PAPERS:
            profile["badges"]["wide-reader"] = 1
        if len(thanked_by) >= APPRECIATED_THANKS:
            profile["badges"]["appreciated"] = 1
        extra = profiles.get(key, {})
        # A profile's name wins; otherwise use the name on the person's latest comment.
        profile["name"] = extra.get("name") or (own[0]["name"] if own else profile["github"])
        profile["homepage"] = extra.get("homepage", "")
        profile["about"] = extra.get("about", "")
        profile["hasProfile"] = key in profiles
        profile["sample"] = bool(own) and all(entry.get("sample") for entry in own) or bool(extra.get("sample"))
        profile["firstActive"] = own[-1]["date"] if own else None
        profile["lastActive"] = own[0]["date"] if own else None
        profile["stats"] = {
            "comments": len(own),
            "replies": sum(1 for entry in own if entry.get("replyTo")),
            "papers": len(papers_discussed),
            "thanksReceived": sum(len(entry.get("thanks", [])) for entry in own),
            "thanksGiven": profile.pop("thanksGiven"),
        }
        profile["badges"] = [{"id": badge, "count": count} for badge, count in sorted(profile["badges"].items())]
    for key, extra in profiles.items():
        if key not in people:
            raise ValueError(f"data/people/{key}.md: profiles appear after a first comment is merged")

    for paper, items in comments.items():
        for comment in items:
            for thanks in comment.get("thanks", []):
                thanks["name"] = people[thanks["github"].lower()]["name"]

    recent = [{"paper": paper, "id": comment["id"], "github": comment["github"],
               "name": people[comment["github"].lower()]["name"], "date": comment["date"]}
              for paper, comment in reversed(everything[-RECENT_COUNT:])]
    counts = {paper["id"]: len(comments.get(paper["id"], [])) for paper in papers}
    if goal:
        # Only comments from the start date on count toward the goal.
        start = goal.get("start", "")
        goal = {**goal, "current": sum(1 for _, comment in everything if comment["date"] >= start)}
    return {"goal": goal, "papers": counts, "recent": recent, "people": people}


def load_goal(data):
    path = data / "community-goal.json"
    if not path.is_file():
        return None
    goal = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(goal.get("target"), int) or goal["target"] < 1:
        raise ValueError(f"{path}: target must be a positive whole number of comments")
    if not DATE.fullmatch(goal.get("deadline", "")):
        raise ValueError(f"{path}: deadline must be YYYY-MM-DD")
    Date.fromisoformat(goal["deadline"])
    if "start" in goal:
        if not DATE.fullmatch(goal["start"]) or goal["start"] > goal["deadline"]:
            raise ValueError(f"{path}: start must be YYYY-MM-DD, no later than the deadline")
        Date.fromisoformat(goal["start"])
    if not goal.get("title") or not goal.get("text"):
        raise ValueError(f"{path}: give a title and a text")
    return goal


def render_outputs(data):
    """Return every generated file as {path: bytes}."""
    papers = json.loads((data / "papers.json").read_text(encoding="utf-8"))
    paper_ids = set()
    discussions = {}
    for paper in papers:
        slug = paper["id"]
        if not SLUG.fullmatch(slug):
            raise ValueError(f"Invalid archive ID {slug!r} in papers.json")
        paper_ids.add(slug)
        if not paper.get("openreview"):
            continue
        path = data / "discussions" / (slug + ".json")
        if path.is_file():
            snapshot = json.loads(path.read_text(encoding="utf-8"))
            if snapshot.get("forum") != paper["openreview"]:
                raise ValueError(f"OpenReview forum in {path.name} differs from papers.json")
            if snapshot.get("complete") is not True or snapshot.get("sample"):
                raise ValueError(f"{path.name} must contain a complete public discussion.")
            discussions[slug] = snapshot

    comments = {}
    comment_root = data / "comments"
    if comment_root.is_dir():
        for directory in sorted(comment_root.iterdir()):
            if not directory.is_dir():
                continue
            if directory.name not in paper_ids:
                raise ValueError(f"{directory}: no paper in papers.json has this ID")
            paper_comments = load_comments(directory)
            if paper_comments:
                comments[directory.name] = paper_comments
    load_thanks(data, comments)
    community = build_community(papers, comments, load_profiles(data), load_goal(data))

    outputs = {}
    for paper, paper_comments in comments.items():
        outputs[comment_root / (paper + ".json")] = (
            dump_json({"paper": paper, "comments": paper_comments}) + "\n").encode("utf-8")
    outputs[data / "community.json"] = (dump_json(community) + "\n").encode("utf-8")
    content = dump_json({"papers": papers, "discussions": discussions, "comments": comments,
                         "community": community})
    outputs[data / BUNDLE_NAME] = (
        "// Generated from data/papers.json, data/discussions/ and the community files "
        "by scripts/build_offline_archive.py.\n"
        f"const offlinePaperArchive = {content};\n").encode("utf-8")
    return outputs


def write_atomic(path, content):
    temp = tempfile.NamedTemporaryFile(dir=path.parent, delete=False)
    tmp = Path(temp.name)
    try:
        with temp:
            temp.write(content)
        tmp.replace(path)
    finally:
        tmp.unlink(missing_ok=True)


def build(root, check=False):
    data = root / "data"
    outputs = render_outputs(data)
    comment_root = data / "comments"
    # A compiled comment file whose folder was removed is stale too.
    stale_compiled = [path for path in comment_root.glob("*.json") if path not in outputs] \
        if comment_root.is_dir() else []
    changed = [path for path, content in outputs.items()
               if not path.is_file() or path.read_bytes() != content]
    if check:
        if changed or stale_compiled:
            names = ", ".join(str(path.relative_to(root)) for path in changed + stale_compiled)
            raise ValueError(f"Generated data is missing or stale ({names}). "
                             "Run python3 scripts/build_offline_archive.py")
        return
    for path in changed:
        write_atomic(path, outputs[path])
    for path in stale_compiled:
        path.unlink()


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="Report stale generated data without writing it")
    args = parser.parse_args()
    try:
        build(ROOT, check=args.check)
    except (OSError, ValueError, TypeError, KeyError) as error:
        print(error, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
