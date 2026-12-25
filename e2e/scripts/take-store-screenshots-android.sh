#!/usr/bin/env bash
# Takes the Google Play screenshots on a running Android emulator (Linux, macOS). See e2e/README.md.
# The emulator image must be without Google Play (e.g. "Google APIs"): root access is needed to load the sample data.
#
# Usage: take-store-screenshots-android.sh build
#        take-store-screenshots-android.sh capture [phone|tablet-7-inch|tablet-10-inch...]   (default: all)
#        take-store-screenshots-android.sh                                                  (build and capture all)
# Environment:
#   GOOGLE_MAPS_API_KEY_ANDROID   (build) needed to show the maps; it can be in the .env file
#   OUT_DIR   where the screenshots are written (default: assets/store/android/screenshots)
#   SHOTS     screenshots to take, separated by spaces (default: the 8 accepted by Google Play)
#   ANDROID_SERIAL   emulator to use, when more than one is running
set -euo pipefail

cd "$(dirname "$0")/../.."

APP_ID=org.openforis.arena_mobile
FLOWS_DIR=e2e/maestro/store-screenshots
APK=android/app/build/outputs/apk/release/app-release.apk
WORK_DIR=android/build/store-screenshots
OUT_DIR=${OUT_DIR:-assets/store/android/screenshots}
REMOTE_DIR=/data/data/$APP_ID

# name|page of the record|seconds to wait before the capture|night mode
ALL_SHOTS=(
  "01-home|root|3|no"
  "02-form|root|3|no"
  "03-navigate|site|6|no"
  "04-code-images|description|4|no"
  "05-species-images|tree|4|no"
  "06-records-map|root|40|no"
  "07-geo-polygon|subplot|20|no"
  "08-offline-map|root|12|no"
  "09-table|trees|3|no"
  "10-dark-mode|tree|4|yes"
)
SHOTS=${SHOTS:-01-home 02-form 03-navigate 04-code-images 05-species-images 06-records-map 07-geo-polygon 08-offline-map}

device_changed=false
cleanup() {
  if [[ "$device_changed" == true ]]; then
    adb shell am broadcast -a com.android.systemui.demo -e command exit > /dev/null || true
    adb shell cmd uimode night no > /dev/null || true
    adb shell wm size reset || true
    adb shell wm density reset || true
    adb uninstall "$APP_ID" > /dev/null || true
    device_changed=false
  fi
}
trap cleanup EXIT

build() {
  # needed also by the free map layers; with an empty key the app crashes when a map is shown
  if [[ -z "${GOOGLE_MAPS_API_KEY_ANDROID:-}" ]] && ! grep -qs "^GOOGLE_MAPS_API_KEY_ANDROID=." .env; then
    echo "WARNING: GOOGLE_MAPS_API_KEY_ANDROID is not set: the maps will be blank" >&2
    export GOOGLE_MAPS_API_KEY_ANDROID=screenshots-no-key
  fi
  yarn expo prebuild --platform android
  (cd android && ./gradlew assembleRelease --build-cache --parallel -PreactNativeArchitectures="${ANDROID_ABI:-x86_64}")
}

check_device() {
  python3 -c "import PIL" 2> /dev/null || { echo "Pillow is needed (Ubuntu: sudo apt install python3-pil)" >&2; return 1; }
  if [[ -z "${ANDROID_SERIAL:-}" ]]; then
    # phones connected are ignored
    ANDROID_SERIAL=$(adb devices | awk '/^emulator-.*device$/ {print $1; exit}')
    [[ -n "$ANDROID_SERIAL" ]] || { echo "No emulator running" >&2; return 1; }
  fi
  export ANDROID_SERIAL
  # Maestro finds no devices when one of those connected is not authorized
  if adb devices | grep -q "unauthorized"; then
    echo "Device without USB debugging authorization connected: authorize or unplug it" >&2
    return 1
  fi
  adb wait-for-device
  if [[ "$(adb shell getprop ro.kernel.qemu | tr -d '\r')" != "1" && "$(adb shell getprop ro.boot.qemu | tr -d '\r')" != "1" ]]; then
    echo "Not an emulator: the screenshots are taken only on emulators" >&2
    return 1
  fi
  if adb shell pm list packages "$APP_ID" | grep -q "$APP_ID"; then
    echo "Arena Mobile is already installed in the emulator: its data would be lost. Uninstall it first." >&2
    return 1
  fi
  adb root
  adb wait-for-device
  if [[ "$(adb shell id -u | tr -d '\r')" != "0" ]]; then
    echo "No root access: use an emulator image without Google Play (e.g. Google APIs)" >&2
    return 1
  fi
}

# the app must not be running
pull_data() {
  rm -rf "$WORK_DIR/data"
  mkdir -p "$WORK_DIR/data"
  adb shell "cd $REMOTE_DIR && tar -cf /data/local/tmp/store-data.tar files/SQLite files/survey_files databases"
  adb pull /data/local/tmp/store-data.tar "$WORK_DIR/data.tar" > /dev/null
  tar -xf "$WORK_DIR/data.tar" -C "$WORK_DIR/data"
}

push_data() {
  local owner
  tar -cf "$WORK_DIR/data.tar" -C "$WORK_DIR/data" files databases
  adb push "$WORK_DIR/data.tar" /data/local/tmp/store-data.tar > /dev/null
  owner=$(adb shell stat -c %u "$REMOTE_DIR" | tr -d '\r')
  # the write-ahead logs left would be applied to the new databases
  adb shell "cd $REMOTE_DIR && rm -rf files/SQLite databases && tar -xf /data/local/tmp/store-data.tar \
    && chown -R $owner:$owner files databases && restorecon -RF files databases"
}

prepare_app() {
  adb install -t -g "$APK"
  # the first start creates the database and imports the demo survey
  adb shell monkey -p "$APP_ID" -c android.intent.category.LAUNCHER 1 > /dev/null 2>&1
  for _ in $(seq 60); do
    if adb shell "ls $REMOTE_DIR/files/survey_files/*.json" > /dev/null 2>&1; then break; fi
    sleep 2
  done
  sleep 5
}

set_status_bar() {
  adb shell settings put global sysui_demo_allowed 1
  local command
  # exit first: the icons would be added again
  for command in "exit" "enter" "clock -e hhmm 0941" "battery -e level 100 -e plugged false" \
    "network -e wifi show -e level 4 -e fully true" "network -e mobile hide" \
    "notifications -e visible false"; do
    adb shell "am broadcast -a com.android.systemui.demo -e command $command" > /dev/null
  done
}

capture_set() {
  local set_name=$1 size density failed=0
  case "$set_name" in
    phone) size=1080x1800; density=400 ;;
    tablet-7-inch) size=1200x1920; density=300 ;;
    tablet-10-inch) size=2560x1320; density=340 ;;
    *) echo "Unknown device set: $set_name" >&2; return 1 ;;
  esac
  local raw="$WORK_DIR/raw/$set_name"
  mkdir -p "$raw"
  echo "== $set_name ($size)"
  adb shell am broadcast -a com.android.systemui.demo -e command exit > /dev/null
  adb shell wm size "$size"
  adb shell wm density "$density"
  sleep 5

  local shot name page wait night
  for shot in "${ALL_SHOTS[@]}"; do
    IFS='|' read -r name page wait night <<< "$shot"
    if [[ " $SHOTS " != *" $name "* ]]; then continue; fi

    adb shell am force-stop "$APP_ID"
    pull_data
    python3 e2e/scripts/seed-store-screenshots.py android "$page"
    push_data
    adb shell cmd uimode night "$night" > /dev/null
    adb emu geo fix 42.10721 3.97502 214 > /dev/null
    set_status_bar
    if ! maestro --device "$ANDROID_SERIAL" test -e APP_ID="$APP_ID" --debug-output "$WORK_DIR/logs/$set_name-$name" "$FLOWS_DIR/$name.yaml" < /dev/null; then
      echo "FAILED: $set_name/$name" >&2
      failed=1
      adb exec-out screencap -p > "$WORK_DIR/logs/FAILED-$set_name-$name.png" || true
      continue
    fi
    adb emu geo fix 42.10721 3.97502 214 > /dev/null
    sleep "$wait"
    adb exec-out screencap -p > "$raw/$name.png"
    python3 e2e/scripts/frame-store-screenshot.py "$set_name" "$name" "$raw/$name.png" "$OUT_DIR/$set_name/$name.jpg" || failed=1
  done
  return "$failed"
}

capture() {
  [[ -f "$APK" ]] || { echo "App not built: run '$0 build' first" >&2; exit 1; }
  local sets=("$@") set_name result=0
  if [[ ${#sets[@]} -eq 0 ]]; then sets=(phone tablet-7-inch tablet-10-inch); fi
  check_device
  mkdir -p "$WORK_DIR/logs"
  device_changed=true
  prepare_app
  for set_name in "${sets[@]}"; do
    capture_set "$set_name" || result=1
  done
  return "$result"
}

case "${1:-all}" in
  build) build ;;
  capture) shift; capture "$@" ;;
  all) build; capture ;;
  *) echo "Unknown command: $1" >&2; exit 1 ;;
esac
