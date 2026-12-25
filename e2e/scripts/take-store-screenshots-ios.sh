#!/usr/bin/env bash
# Takes the App Store screenshots in the iOS Simulator (macOS with Xcode only). See e2e/README.md.
#
# Usage: take-store-screenshots-ios.sh build
#        take-store-screenshots-ios.sh capture [device set...]   (default: all)
#        take-store-screenshots-ios.sh                           (build and capture all)
# Environment:
#   OUT_DIR   where the screenshots are written (default: assets/store/apple/screenshots)
#   SHOTS     screenshots to take, separated by spaces (default: all), e.g. SHOTS="06-records-map"
set -euo pipefail

cd "$(dirname "$0")/../.."

BUNDLE_ID=org.openforis.arena-mobile
FLOWS_DIR=e2e/maestro/store-screenshots
BUILD_DIR=ios/build/store-screenshots
APP="$BUILD_DIR/Build/Products/Release-iphonesimulator/ArenaMobile.app"
OUT_DIR=${OUT_DIR:-assets/store/apple/screenshots}
SRGB_PROFILE="/System/Library/ColorSync/Profiles/sRGB Profile.icc"

# name|page of the record|seconds to wait before the capture|appearance
ALL_SHOTS=(
  "01-home|root|3|light"
  "02-form|root|3|light"
  "03-navigate|site|5|light"
  "04-code-images|description|4|light"
  "05-species-images|tree|4|light"
  "06-records-map|root|40|light"
  "07-geo-polygon|subplot|20|light"
  "08-offline-map|root|12|light"
  "09-table|trees|3|light"
  "10-dark-mode|tree|4|dark"
)

udid=""
cleanup() {
  if [[ -n "$udid" ]]; then
    xcrun simctl shutdown "$udid" 2>/dev/null || true
    xcrun simctl delete "$udid" || true
    udid=""
  fi
}
trap cleanup EXIT

build() {
  yarn expo prebuild --platform ios
  xcodebuild -workspace ios/*.xcworkspace -scheme ArenaMobile -configuration Release \
    -sdk iphonesimulator -destination "generic/platform=iOS Simulator" \
    -derivedDataPath "$BUILD_DIR" ARCHS="$(uname -m)" ONLY_ACTIVE_ARCH=NO \
    COMPILER_INDEX_STORE_ENABLE=NO -quiet build
  [[ -d "$APP" ]]
}

wait_for_first_start() {
  local documents=$1
  for _ in $(seq 60); do
    # the survey file is written after the database row
    if compgen -G "$documents/survey_files/*.json" > /dev/null; then
      sleep 5
      return
    fi
    sleep 2
  done
  echo "The app has not imported the demo survey" >&2
  return 1
}

capture_set() {
  local set_name=$1 device size container failed=0
  case "$set_name" in
    iphone-large) device="iPhone 17 Pro Max"; size="1320x2868" ;;
    iphone-medium) device="iPhone 17 Pro"; size="1206x2622" ;;
    ipad-13-inch) device="iPad Pro 13-inch (M5)"; size="2064x2752" ;;
    *) echo "Unknown device set: $set_name" >&2; return 1 ;;
  esac
  local out="$OUT_DIR/$set_name" logs="$BUILD_DIR/logs/$set_name"
  mkdir -p "$out" "$logs"

  echo "== $set_name ($device)"
  udid=$(xcrun simctl create "arena-store-$set_name" "$device")
  xcrun simctl bootstatus "$udid" -b > /dev/null
  if [[ "$set_name" == ipad* ]]; then
    # full screen apps: no window resize handle in the corner
    xcrun simctl spawn "$udid" defaults write com.apple.springboard SBChamoisWindowingEnabled -bool false || true
    xcrun simctl shutdown "$udid"
    xcrun simctl bootstatus "$udid" -b > /dev/null
  fi
  xcrun simctl install "$udid" "$APP"
  xcrun simctl location "$udid" set 3.97502,42.10721
  xcrun simctl status_bar "$udid" override --time 9:41 --dataNetwork wifi --wifiMode active --wifiBars 3 \
    --cellularMode active --cellularBars 4 --operatorName "" --batteryState discharging --batteryLevel 100

  # the first start creates the database and imports the demo survey
  xcrun simctl launch "$udid" "$BUNDLE_ID"
  container=$(xcrun simctl get_app_container "$udid" "$BUNDLE_ID" data)
  wait_for_first_start "$container/Documents"
  xcrun simctl terminate "$udid" "$BUNDLE_ID"

  local shot name page wait appearance png actual
  for shot in "${ALL_SHOTS[@]}"; do
    IFS='|' read -r name page wait appearance <<< "$shot"
    if [[ -n "${SHOTS:-}" ]] && [[ " $SHOTS " != *" $name "* ]]; then continue; fi

    xcrun simctl terminate "$udid" "$BUNDLE_ID" 2>/dev/null || true
    python3 e2e/scripts/seed-store-screenshots.py "$set_name" "$page"
    xcrun simctl ui "$udid" appearance "$appearance"
    png="$logs/$name.png"
    if ! maestro --device "$udid" test -e APP_ID="$BUNDLE_ID" --debug-output "$logs/maestro-$name" "$FLOWS_DIR/$name.yaml"; then
      echo "FAILED: $set_name/$name" >&2
      failed=1
      xcrun simctl io "$udid" screenshot "$logs/FAILED-$name.png" || true
      continue
    fi
    sleep "$wait"
    xcrun simctl io "$udid" screenshot "$png"
    actual=$(sips -g pixelWidth -g pixelHeight "$png" | awk '/pixel/ {print $2}' | paste -sd x -)
    if [[ "$actual" != "$size" ]]; then
      echo "FAILED: $set_name/$name is $actual, expected $size" >&2
      failed=1
      continue
    fi
    # JPEG has no alpha channel, not accepted by App Store Connect
    sips -s format jpeg -s formatOptions 92 --matchTo "$SRGB_PROFILE" "$png" --out "$out/$name.jpg" > /dev/null
    echo "OK: $out/$name.jpg"
  done

  cleanup
  return "$failed"
}

capture() {
  [[ -d "$APP" ]] || { echo "App not built: run '$0 build' first" >&2; exit 1; }
  local sets=("$@") set_name result=0
  if [[ ${#sets[@]} -eq 0 ]]; then sets=(iphone-large iphone-medium ipad-13-inch); fi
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
