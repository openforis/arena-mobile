#!/usr/bin/env python3
"""Fills the data of the app (not running) with the sample data of the store screenshots.

Usage: seed-store-screenshots.py <data dir> data
       seed-store-screenshots.py <data dir> page <page name>

<data dir>: container of the app in the iOS Simulator, or copy of the Android data folder (files, databases)
in android/build/store-screenshots.
"""

import json
import os
import shutil
import sqlite3
import sys
from pathlib import Path

FIXTURE = Path(__file__).parent.parent / "maestro/store-screenshots/fixture"
BUNDLE_ID = "org.openforis.arena-mobile"
SIMULATORS_DIR = os.path.realpath(os.path.expanduser("~/Library/Developer/CoreSimulator/Devices"))
ANDROID_DATA_DIR = os.path.realpath(Path(__file__).parents[2] / "android/build/store-screenshots")
ROOT = "d690e979-1895-4e5a-8614-798bd6700bd2"
SUBPLOT = "d77c2f7d-b48c-42e7-8da7-fec731b66e50"
TREE_DEF = "c2953af5-3ee7-43e8-a32b-3ecfdd4c8e62"
RECORD_ID = 6
# last edited page of the record: (parent entity, entity definition, entity)
PAGES = {
    "root": (None, "db99782b-5d68-4e51-a698-ab18574c4295", ROOT),
    "site": (ROOT, "b7e18814-7b5f-4e44-a9b9-b2d10cfd6d2b", "6c7218c2-2b75-4ae1-9fa9-b88e1c721b5a"),
    "subplot": (ROOT, "509c42c8-8fe9-4bb6-94b6-b4b57b1bba2e", SUBPLOT),
    "description": (SUBPLOT, "d1a04f35-0c3b-4692-96a7-280cb83e2aa5", "d2927f65-380c-4a8b-affd-fae1ee323c13"),
    "trees": (SUBPLOT, TREE_DEF, None),
    "tree": (SUBPLOT, TREE_DEF, "5a10fc67-e36f-4a23-af6d-f352b9688ed9"),
}
WHATS_NEW_IDS = [
    "itemImages", "googleSignIn", "geoTiffMaps", "mapLayers", "geoAttribute",
    "offlineMaps", "recordsMap", "autoSync", "externalGps",
]
SETTINGS = {"mapProvider": "freeLayers", "mapLayer": "esriWorldImagery", "showStatusBar": True}
OFFLINE_AREA = {
    "id": "0d5c8d53-2a52-4d0b-9d0c-6f0b3f3f7a11",
    "name": "East Ridge",
    "layerId": "esriWorldImagery",
    "coordinates": [
        {"latitude": lat, "longitude": lng}
        for lat, lng in [(3.9690, 42.1000), (3.9672, 42.1090), (3.9725, 42.1160), (3.9815, 42.1150), (3.9850, 42.1065), (3.9790, 42.0990)]
    ],
    "minZoom": 0,
    "maxZoom": 16,
    # missing tiles, downloaded by the flow
    "tilesCount": 1,
    "downloadedTilesCount": 0,
    "failedTilesCount": 1,
    "sizeBytes": 0,
    "dateCreated": "2026-12-20T16:20:00.000Z",
    "dateModified": "2026-12-20T16:20:00.000Z",
}


def patch(survey, changes):
    for change in changes:
        *parents, key = change["path"]
        target = survey
        for parent in parents:
            target = target[parent]
        if "value" in change:
            target[key] = change["value"]
        else:
            target.pop(key, None)


def seed_data(documents):
    db = sqlite3.connect(documents / "SQLite/arena_mobile.db")
    (survey_id,) = db.execute("SELECT id FROM survey").fetchone()

    survey_file = documents / f"survey_files/{survey_id}.json"
    survey = json.loads(survey_file.read_text())
    patch(survey, json.loads((FIXTURE / "survey-patch.json").read_text()))
    survey_file.write_text(json.dumps(survey))

    images_dir = documents / f"survey_files/{survey_id}/surveyfiles"
    images_dir.mkdir(parents=True, exist_ok=True)
    for image in (FIXTURE / "images").glob("*.jpg"):
        shutil.copyfile(image, images_dir / f"{image.stem}.bin")

    props = survey["props"]
    db.execute("UPDATE survey SET name = ?, label = ?", (props["name"], props["labels"]["en"]))
    db.execute("DELETE FROM record")
    for row in json.loads((FIXTURE / "records.json").read_text()):
        row["survey_id"] = survey_id
        row["content"]["surveyId"] = survey_id
        row["content"] = json.dumps(row["content"])
        db.execute(
            f"INSERT INTO record ({', '.join(row)}) VALUES ({', '.join('?' * len(row))})",
            list(row.values()),
        )
    db.commit()
    db.close()


def update_storage_ios(container, values):
    manifest = container / f"Library/Application Support/{BUNDLE_ID}/RCTAsyncLocalStorage_V1/manifest.json"
    manifest.parent.mkdir(parents=True, exist_ok=True)
    stored = json.loads(manifest.read_text()) if manifest.exists() else {}
    stored.update({key: json.dumps(value) for key, value in values.items()})
    manifest.write_text(json.dumps(stored))


def update_storage_android(data_dir, values):
    db = sqlite3.connect(data_dir / "databases/RKStorage")
    db.executemany(
        "INSERT OR REPLACE INTO catalystLocalStorage (key, value) VALUES (?, ?)",
        [(key, json.dumps(value)) for key, value in values.items()],
    )
    db.commit()
    db.close()


def get_preferences(survey_id, page):
    parent, entity_def, entity = PAGES[page]
    last_page = {"parentEntityUuid": parent, "entityDefUuid": entity_def, "entityUuid": entity, "locked": False}
    return {
        "currentSurveyId": survey_id,
        "whatsNewSeenIds": WHATS_NEW_IDS,
        "preferencesBySurveyId": {survey_id: {"lastEditedPageByRecordId": {RECORD_ID: last_page}}},
    }


def main():
    # only the data of an app in a simulator, or the copy of the data of an emulator, can be changed
    data_path = os.path.realpath(sys.argv[1])
    if data_path.startswith(SIMULATORS_DIR + os.sep):
        documents_dir, update_storage = "Documents", update_storage_ios
    elif data_path.startswith(ANDROID_DATA_DIR + os.sep):
        documents_dir, update_storage = "files", update_storage_android
    else:
        sys.exit(f"Not the data of a simulator or emulator: {data_path}")
    data_dir, command = Path(data_path), sys.argv[2]
    documents = data_dir / documents_dir
    if command == "data":
        seed_data(documents)
        update_storage(data_dir, {"@settings": SETTINGS, "@offlineMapAreas": [OFFLINE_AREA]})
    else:
        db = sqlite3.connect(documents / "SQLite/arena_mobile.db")
        (survey_id,) = db.execute("SELECT id FROM survey").fetchone()
        db.close()
        update_storage(data_dir, {"@preferences": get_preferences(survey_id, sys.argv[3])})


if __name__ == "__main__":
    main()
