"""Package the approved paper catalogue and public replies for direct file opening."""

import argparse
import json
from pathlib import Path
import re
import sys
import tempfile


ROOT = Path(__file__).resolve().parents[1]
BUNDLE_NAME = "paper-archive-offline.js"


def render_bundle(data):
    papers = json.loads((data / "papers.json").read_text(encoding="utf-8"))
    discussions = {}
    for paper in papers:
        if not paper.get("openreview"):
            continue
        slug = paper["id"]
        if not re.fullmatch(r"[a-zA-Z0-9_-]+", slug):
            raise ValueError(f"Invalid archive ID {slug!r} in papers.json")
        path = data / "discussions" / (slug + ".json")
        if path.is_file():
            snapshot = json.loads(path.read_text(encoding="utf-8"))
            if snapshot.get("forum") != paper["openreview"]:
                raise ValueError(f"OpenReview forum in {path.name} differs from papers.json")
            if snapshot.get("complete") is not True or snapshot.get("sample"):
                raise ValueError(f"{path.name} must contain a complete public discussion.")
            discussions[slug] = snapshot

    content = json.dumps({"papers": papers, "discussions": discussions},
                         ensure_ascii=False, indent=2, allow_nan=False)
    return ("// Generated from data/papers.json and data/discussions/ by scripts/build_offline_archive.py.\n"
            f"const offlinePaperArchive = {content};\n").encode("utf-8")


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
    destination = data / BUNDLE_NAME
    expected = render_bundle(data)
    while not destination.is_file() or destination.read_bytes() != expected:
        if check:
            raise ValueError("Offline data is missing or stale. Run python3 scripts/build_offline_archive.py")
        write_atomic(destination, expected)
        # A concurrent refresh can update a different paper while this bundle is being written.
        expected = render_bundle(data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Report stale offline data without writing it")
    args = parser.parse_args()
    try:
        build(ROOT, check=args.check)
    except (OSError, ValueError, TypeError, KeyError) as error:
        print(error, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
