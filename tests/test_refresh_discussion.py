from io import BytesIO
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from scripts import build_offline_archive, refresh_discussion


def public_note(note_id, **kwargs):
    return {"id": note_id, "forum": "Forum", "replyto": "Forum", "readers": ["everyone"], **kwargs}


def response(*replies):
    return {"notes": [public_note("Forum", details={"replyCount": len(replies), "replies": list(replies)})]}


class RefreshDiscussionTests(unittest.TestCase):
    def test_checked_in_offline_archive_matches_public_data(self):
        build_offline_archive.build(build_offline_archive.ROOT, check=True)

    def test_api_versions_and_thread_relationships(self):
        comment = public_note("Review", invitation="venue/-/Official_Review",
                              content={"review": "The original review."}, cdate=1000)
        reply = public_note("Reply", invitations=["venue/-/Response"], replyto="Review",
                            content={"comment": {"value": "A later response."}}, cdate=2000)
        review, response_note = refresh_discussion.extract_replies(response(comment, reply), "Forum")
        self.assertEqual(review["title"], "Official Review")
        self.assertEqual(review["fields"][0]["value"], "The original review.")
        self.assertEqual(response_note["replyTo"], review["id"])
        self.assertEqual(response_note["fields"][0]["value"], "A later response.")

    def test_public_and_private_material_in_same_export(self):
        mixed = public_note("Visible", content={
            "comment": {"value": "<b>visible as text</b>"},
            "private": {"value": "secret", "readers": ["Chairs"]},
            "excluded": {"value": "secret", "readers": ["everyone"], "nonreaders": ["Authors"]},
        })
        hidden = [
            public_note("Private", readers=["Chairs"]),
            public_note("Removed", ddate=12345),
            public_note("Restricted", nonreaders=["Authors"]),
            public_note("Malformed", readers="not-everyone"),
            {"id": "NoAudience"},
        ]
        result = refresh_discussion.extract_replies(response(*hidden, mixed), "Forum")
        self.assertEqual([note["id"] for note in result], ["Visible"])
        self.assertEqual(result[0]["fields"], [{"label": "comment", "value": "<b>visible as text</b>"}])

    def test_verbatim_fields_and_attribution(self):
        values = {
            "strengths_and_weaknesses": "  Line one.\n\n- Item  \n",
            "rating": 0,
            "verified": False,
            "extra": [{"numbers": [1, 2]}, None],
            "blank": "",
        }
        note = public_note("Review", invitations=["Venue/-/Review"],
                           signatures=["Venue/Submission24/Reviewer_AbC"], cdate=123456, license="CC BY 4.0",
                           content={"title": {"value": " Original title "},
                                    **{k: {"value": v} for k, v in values.items()}})
        [reply] = refresh_discussion.extract_replies(response(note), "Forum")
        self.assertEqual(reply["title"], " Original title ")
        self.assertEqual(reply["author"], "Venue/Submission24/Reviewer_AbC")
        self.assertEqual(reply["cdate"], 123456)
        self.assertEqual(reply["license"], "CC BY 4.0")
        self.assertEqual(reply["fields"], [{"label": k, "value": v} for k, v in values.items()])
        # A legacy field whose actual JSON value contains a "value" key is not a v2 envelope.
        note = public_note("Old", invitation="Venue/-/Review", content={"obj": {"value": 2, "units": "x"}})
        [reply] = refresh_discussion.extract_replies(response(note), "Forum")
        self.assertEqual(reply["fields"][0]["value"], {"value": 2, "units": "x"})

    def test_paged_forum_checks_count_and_duplicate_ids(self):
        def wire(obj):
            return BytesIO(json.dumps(obj).encode())

        root = public_note("Forum")
        first = public_note("First", content={"comment": "1"})
        second = public_note("Second", replyto="First", content={"comment": "2"})
        initial = {"count": 3, "notes": [root, first]}
        with patch.object(refresh_discussion, "urlopen", side_effect=[
                wire(initial), wire({"notes": [second], "count": None})]) as get:
            result = refresh_discussion.fetch_forum("api2.openreview.net", "Forum")
            self.assertIn("offset=2", get.call_args_list[1].args[0])
            self.assertEqual([r["id"] for r in result], ["First", "Second"])
            self.assertEqual(result[1]["replyTo"], "First")
        for bad in [{"count": 2, "notes": [second]}, {"notes": []}, {"notes": [first]}]:
            with patch.object(refresh_discussion, "urlopen", side_effect=[wire(initial), wire(bad)]):
                with self.assertRaises(ValueError):
                    refresh_discussion.fetch_forum("api2.openreview.net", "Forum")

    def test_partial_export_fails(self):
        root = public_note("Forum")
        for bad in [
            {"count": 3, "notes": [root, public_note("first")]},
            {"notes": [public_note("Forum", details={"replyCount": 1, "replies": []})]},
            {"notes": [public_note("Forum", details={"replies": []})]},
            response(public_note("Wrong", forum="Other", content={})),
        ]:
            with self.assertRaises(ValueError):
                refresh_discussion.extract_replies(bad, "Forum")

    def test_incomplete_or_private_forum_does_not_replace_snapshot(self):
        with tempfile.TemporaryDirectory() as temp_dir, patch.object(refresh_discussion, "ROOT", Path(temp_dir)):
            data = Path(temp_dir, "data")
            directory = data / "discussions"
            directory.mkdir(parents=True)
            (data / "papers.json").write_text(json.dumps([{"id": "sample", "openreview": "Forum"}]))
            (directory / "unlisted.json").write_text(json.dumps({"forum": "Unlisted"}))
            export = Path(temp_dir, "export.json")
            export.write_text(json.dumps(response(public_note("First", content={"comment": "Public."}))))
            refresh_discussion.refresh("sample", export)
            saved = (directory / "sample.json").read_text()
            snapshot = json.loads(saved)
            self.assertEqual(snapshot["replies"][0]["id"], "First")
            self.assertIs(snapshot["complete"], True)
            self.assertIn("importedOn", snapshot)
            self.assertNotIn("asOf", snapshot)
            offline = data / build_offline_archive.BUNDLE_NAME
            bundle = offline.read_text()
            payload = json.loads(bundle.split("const offlinePaperArchive = ", 1)[1].removesuffix(";\n"))
            self.assertEqual(payload["discussions"], {"sample": snapshot})
            self.assertEqual(payload["papers"], json.loads((data / "papers.json").read_text()))
            for record in [public_note("Forum"), public_note("Forum", readers=["Chairs"], details={"replies": []})]:
                export.write_text(json.dumps({"notes": [record]}))
                with self.assertRaises(ValueError):
                    refresh_discussion.refresh("sample", export)
                self.assertEqual((directory / "sample.json").read_text(), saved)
                self.assertEqual(offline.read_text(), bundle)

            (directory / "sample.json").write_text(json.dumps({"forum": "Forum", "sample": True, "replies": []}))
            with self.assertRaisesRegex(ValueError, "complete public discussion"):
                build_offline_archive.build(Path(temp_dir))
            self.assertEqual(offline.read_text(), bundle)
            (directory / "sample.json").unlink()
            with self.assertRaisesRegex(ValueError, "missing or stale"):
                build_offline_archive.build(Path(temp_dir), check=True)
            self.assertEqual(offline.read_text(), bundle)
            build_offline_archive.build(Path(temp_dir))
            build_offline_archive.build(Path(temp_dir), check=True)


if __name__ == "__main__":
    unittest.main()
