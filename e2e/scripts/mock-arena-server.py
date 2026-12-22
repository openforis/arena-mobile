#!/usr/bin/env python3
"""Minimal Arena server used to take the user manual screenshots that need one (see
take-manual-screenshots-android.sh): any credentials are accepted, data is kept in memory.

Usage: mock-arena-server.py [port (default: 9095)]

- surveys: copies of the demo survey with 3 cycles and only one key attribute;
- records sent by the app are listed in their cycle and, with other uuids, in the previous one (PREV_CYCLE);
- jobs end immediately: the app finds it out polling their status (there is no web socket);
- POST /mock/reset removes the records; POST /mock/publish publishes a new version of the surveys.
"""

import copy
import io
import json
import re
import sys
import uuid
import zipfile
from datetime import datetime, timedelta, timezone
from email.parser import BytesParser
from email.policy import HTTP
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

DEMO_SURVEY = Path(__file__).resolve().parents[2] / "src/service/survey/demoSurvey/demoSurvey.json"
CYCLES = ["0", "1", "2"]
CURRENT_CYCLE = "2"
PREV_CYCLE = "1"
KEY_NAME = "level_1_unit_no"
USER_UUID = "11111111-1111-4111-8111-111111111111"
USER = {
    "uuid": USER_UUID,
    "email": "user@example.org",
    "name": "Demo User",
    "status": "ACCEPTED",
    "authGroups": [{"uuid": "22222222-2222-4222-8222-222222222222", "name": "systemAdmin", "permissions": []}],
}
SURVEYS = [
    (101, "33333333-3333-4333-8333-333333333331", "arena_showcase", "Arena showcase"),
    (102, "33333333-3333-4333-8333-333333333332", "test_mobile", "Test survey"),
    (103, "33333333-3333-4333-8333-333333333333", "nfi_2026", "National forest inventory"),
]


def iso(date):
    return date.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")


def build_survey(base, survey_id, survey_uuid, name, label, date_published):
    survey = copy.deepcopy(base)
    survey.update(id=survey_id, uuid=survey_uuid, dateModified=date_published, datePublished=date_published)
    props = survey["props"]
    props.update(name=name, labels={"en": label}, defaultCycleKey=CURRENT_CYCLE)
    props["cycles"] = {cycle: {"dateStart": f"{2024 + int(cycle)}-01-01"} for cycle in CYCLES}
    root_uuid = next(d["uuid"] for d in survey["nodeDefs"].values() if not d.get("parentUuid"))
    for node_def in survey["nodeDefs"].values():
        def_props = node_def["props"]
        def_props["cycles"] = CYCLES
        layout = def_props.get("layout") or {}
        if "0" in layout:
            def_props["layout"] = {cycle: layout["0"] for cycle in CYCLES}
        if node_def.get("parentUuid") == root_uuid and node_def["type"] != "entity":
            def_props["key"] = def_props["name"] == KEY_NAME
    return survey


class State:
    def __init__(self):
        self.base = json.loads(DEMO_SURVEY.read_text(encoding="utf-8"))
        self.key_def_uuid = next(
            d["uuid"] for d in self.base["nodeDefs"].values() if d["props"].get("name") == KEY_NAME
        )
        self.date_published = iso(datetime.now(timezone.utc) - timedelta(days=30))
        self.reset()

    def reset(self):
        self.records = {}
        self.chunks = {}
        self.jobs = {}
        self.exports = {}

    def survey(self, survey_id):
        item = next((s for s in SURVEYS if s[0] == survey_id), None)
        return item and build_survey(self.base, *item, self.date_published)

    def survey_summaries(self):
        result = []
        for item in SURVEYS:
            survey = self.survey(item[0])
            summary = {k: survey[k] for k in ("id", "uuid", "props", "dateCreated", "dateModified", "datePublished")}
            result.append({**summary, "published": True, "draft": False, "defaultLabel": item[3]})
        return result

    def add_job(self, result):
        job = {"uuid": str(uuid.uuid4()), "status": "succeeded", "processed": 1, "total": 1, "result": result}
        self.jobs[job["uuid"]] = job
        return {**job, "status": "pending", "processed": 0, "result": None}

    def import_records(self, content):
        with zipfile.ZipFile(io.BytesIO(content)) as archive:
            for name in archive.namelist():
                if re.fullmatch(r"records/[0-9a-f-]{36}\.json", name):
                    self.add_record(json.loads(archive.read(name)))

    def add_record(self, record):
        self.records[record["uuid"]] = record
        text = json.dumps(record)
        # stable uuids: the same record sent again replaces its copy
        old_uuids = [record["uuid"], *(n["uuid"] for n in (record.get("nodes") or {}).values())]
        for old in old_uuids:
            text = text.replace(old, str(uuid.uuid5(uuid.NAMESPACE_OID, old)))
        previous = {**json.loads(text), "cycle": PREV_CYCLE}
        previous.pop("id", None)
        self.records[previous["uuid"]] = previous

    def record_summaries(self, cycle):
        return [self.record_summary(r) for r in self.records.values() if not cycle or r.get("cycle") == cycle]

    def record_summary(self, record):
        nodes = (record.get("nodes") or {}).values()
        key = next((n.get("value") for n in nodes if n.get("nodeDefUuid") == self.key_def_uuid), None)
        return {
            "uuid": record["uuid"],
            "cycle": record.get("cycle"),
            "step": "1",
            "dateCreated": record.get("dateCreated"),
            "dateModified": record.get("dateModified"),
            "ownerUuid": USER_UUID,
            "ownerName": USER["name"],
            "keysObj": {KEY_NAME: key},
            "summaryAttributesObj": {},
        }

    def export_records(self, record_uuids):
        records = [self.records[u] for u in record_uuids if u in self.records]
        output = io.BytesIO()
        with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED) as archive:
            summary = [{"uuid": r["uuid"], "cycle": r["cycle"]} for r in records]
            archive.writestr("records/records.json", json.dumps(summary))
            for record in records:
                archive.writestr(f"records/{record['uuid']}.json", json.dumps(record))
        name = f"{uuid.uuid4()}.zip"
        self.exports[name] = output.getvalue()
        return self.add_job({"outputFileName": name})


STATE = State()


def parse_multipart(content_type, body):
    message = BytesParser(policy=HTTP).parsebytes(b"Content-Type: " + content_type.encode() + b"\r\n\r\n" + body)
    return {p.get_param("name", header="content-disposition"): p.get_payload(decode=True) for p in message.iter_parts()}


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def send(self, data, status=200, content_type="application/json", headers=()):
        body = data if isinstance(data, bytes) else json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        for name, value in headers:
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def send_tokens(self, data):
        cookie = ("Set-Cookie", "refreshToken=mock-refresh-token; Path=/; HttpOnly")
        self.send({**data, "authToken": "mock-auth-token"}, headers=[cookie])

    def not_found(self):
        self.send({"message": "not found"}, 404)

    def do_GET(self):
        url = urlparse(self.path)
        path = url.path.rstrip("/")
        query = {k: v[0] for k, v in parse_qs(url.query).items()}
        if path == "/auth/user":
            self.send({"user": USER})
        elif path == "/auth/providers":
            self.send([])
        elif path in ("", "/healthcheck", "/api/version"):
            self.send({"version": "mock"})
        elif path == "/api/surveys":
            self.send({"list": STATE.survey_summaries()})
        elif match := re.fullmatch(r"/api/mobile/survey/(\d+)", path):
            survey = STATE.survey(int(match[1]))
            self.send({"survey": survey}) if survey else self.not_found()
        elif re.fullmatch(r"/api/survey/\d+/current-user-group", path):
            self.send({"userGroup": None})
        elif re.fullmatch(r"/api/survey/\d+/records/summary", path):
            self.send({"list": STATE.record_summaries(query.get("cycle"))})
        elif re.fullmatch(r"/api/survey/\d+/records/export/download", path):
            content = STATE.exports.get(query.get("fileName"))
            self.send(content, content_type="application/zip") if content else self.not_found()
        elif match := re.fullmatch(r"/api/jobs/([0-9a-f-]+)", path):
            self.send(STATE.jobs.get(match[1]))
        else:
            self.not_found()

    def do_POST(self):
        path = urlparse(self.path).path.rstrip("/")
        body = self.rfile.read(int(self.headers.get("Content-Length") or 0))
        content_type = self.headers.get("Content-Type") or ""
        if path in ("/auth/login", "/auth/token/refresh"):
            self.send_tokens({"user": USER})
        elif path == "/mock/reset":
            STATE.reset()
            self.send({})
        elif path == "/mock/publish":
            STATE.date_published = iso(datetime.now(timezone.utc))
            self.send({})
        elif re.fullmatch(r"/api/survey/\d+/records/export", path):
            self.send({"job": STATE.export_records(json.loads(body).get("recordUuids") or [])})
        elif re.fullmatch(r"/api/mobile/survey/\d+/records/file-uuids", path):
            self.send({"fileUuidsByRecordUuid": {}})
        elif re.fullmatch(r"/api/mobile/survey/\d+", path) and content_type.startswith("multipart/"):
            self.receive_records(parse_multipart(content_type, body))
        else:
            self.not_found()

    def receive_records(self, form):
        chunks = STATE.chunks.setdefault(form["fileId"], {})
        chunks[int(form["chunk"])] = form["file"]
        total = int(form["totalChunks"])
        if len(chunks) < total:
            self.send({})
            return
        STATE.import_records(b"".join(chunks[i] for i in range(1, total + 1)))
        self.send({"job": STATE.add_job({"missingFiles": 0})})

    def do_DELETE(self):
        self.send({})


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 9095
    # only the loopback interface: the Android emulator reaches it at 10.0.2.2
    # plain HTTP accepted: test server with sample data, not reachable from other machines
    ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()  # NOSONAR
