# E2E tests (Maestro)

This project uses [Maestro](https://maestro.mobile.dev/) for end-to-end tests.

## Prerequisites

- Android Studio emulator running
- App installed on emulator (`npx expo run:android --variant debug`)
- Maestro CLI installed:

```bash
curl -fsSL "https://get.maestro.mobile.dev" | bash
maestro --version
```

## Run tests

```bash
# Full Android suite (prepares debug build, then runs all flows)
yarn e2e:maestro:android

# Run Maestro directly (all flows in e2e/maestro)
yarn e2e:maestro

# Run only the flows using the demo survey bundled with the app (no server credentials needed)
yarn e2e:maestro:demo -e APP_ID=org.openforis.arena_mobile
```

## Required environment variables

Set these before running flows:

- `ARENA_SERVER_URL` (for login flow)
- `ARENA_SERVER_USERNAME` (for login flow)
- `ARENA_SERVER_PASSWORD` (for login flow)

Example:

```bash
export ARENA_SERVER_URL=https://www.openforis-arena.org
export ARENA_SERVER_USERNAME="you@example.com"
export ARENA_SERVER_PASSWORD="your-password"

yarn e2e:maestro:android
```

## Current suite

- `e2e/maestro/001.startup.yaml`: app launch smoke test
- `e2e/maestro/002.login.yaml`: login against Arena server
- `e2e/maestro/003.download-demo-survey.yaml`: import demo survey from cloud
- `e2e/maestro/004.create-new-record.yaml`: create a new record
- `e2e/maestro/005.demo-survey-site-details.yaml`: bundled demo survey – hierarchical codes, GPS coordinate, calculated attributes, multiple attribute, enumerated entity
- `e2e/maestro/006.demo-survey-regeneration.yaml`: bundled demo survey – multiple entity form, taxon, conditional attributes, nested table
- `e2e/maestro/007.demo-survey-media.yaml`: bundled demo survey – file attributes (image picked from the gallery, video, audio, other)

- `e2e/maestro/008.demo-survey-navigate-to-target.yaml`: bundled demo survey – "Navigate to target" compass dialog (coordinate with a `distance()` validation)
- `e2e/maestro/009.demo-survey-clear-not-applicable-values.yaml`: bundled demo survey – value cleared when its attribute becomes not applicable after deleting an entity (relevance with `count()`)

Flows 005-009 start from a clean app state (`launchApp: clearState: true`) and don't need a server login;
`e2e/maestro/demoSurveyTests.yaml` runs only them (plus the startup check).
Shared steps are in `e2e/maestro/common/`; `e2e/maestro/assets/` contains the files added to the device gallery.

## Notes

- Maestro runs against an already installed app build.
- `yarn start` starts Expo Go and is not suitable for launching the native app package in Maestro.
- Current suite is Android-oriented; there is no dedicated iOS Maestro script in `package.json`.
- `APP_ID` is injected by `yarn e2e:maestro:android`.
- In debug builds, React Native LogBox notifications can cover the bottom of the screen: flows close them with `common/dismiss-dev-notifications.yaml`.

## Google Play screenshots (Android emulator)

`e2e/scripts/take-store-screenshots-android.sh` builds the app, fills it with sample data (`maestro/store-screenshots/fixture`), opens each screen with the flows in `maestro/store-screenshots`, captures it and puts it on the background used in Google Play, with a title (`e2e/scripts/frame-store-screenshot.py`). One emulator is enough: the script changes its screen size for phone and tablets.

On Linux or macOS:

1. Install Android Studio (Android SDK, with `adb` in the `PATH` and `ANDROID_HOME` set), JDK 17 or 21, Maestro and Pillow (Ubuntu: `sudo apt install python3-pil`).
2. In the Device Manager create an emulator with a **Google APIs** image (not **Google Play**: root access is needed to load the sample data) and start it. Arena Mobile must not be installed in it.
3. From the root of the repository, after `yarn install`:

```bash
# needed to show the maps (the satellite layer too), if it is not in the .env file
export GOOGLE_MAPS_API_KEY_ANDROID="your_android_google_maps_api_key"

# build the app and take all the screenshots, replacing the ones in assets/store/android/screenshots
yarn store:screenshots:android

# only some screenshots or devices, with the app already built
SHOTS="06-records-map 07-geo-polygon" yarn store:screenshots:android capture phone
```

At the end the script uninstalls the app and restores the screen size of the emulator. The maps need an internet connection. Google Play accepts up to 8 screenshots per device type: `09-table` and `10-dark-mode` are taken only when listed in `SHOTS`.

On GitHub: add the label `store-screenshots-android` to a pull request (or start the Google Play screenshots workflow manually), then download the artifact of the run.

## App Store screenshots (iOS Simulator)

`e2e/scripts/take-store-screenshots-ios.sh` builds the app, fills it with sample data (`maestro/store-screenshots/fixture`), opens each screen with the flows in `maestro/store-screenshots` and captures it at the sizes required by App Store Connect.

On a Mac (with Xcode and its iOS Simulator runtime, CocoaPods, Java 17+ and Maestro), from the root of the repository, after `yarn install`:

```bash
# build the app and take all the screenshots, replacing the ones in assets/store/apple/screenshots
yarn store:screenshots:ios

# only some screenshots or devices, with the app already built
SHOTS="06-records-map 07-geo-polygon" yarn store:screenshots:ios capture iphone-large
```

It creates temporary simulators and deletes them at the end; the existing ones are not touched. The maps need an internet connection.

On GitHub: add the label `store-screenshots` to a pull request (or start the App Store screenshots workflow manually), then download the artifacts of the run.

## Troubleshooting Android

If you still get `Unable to launch app`:

```bash
adb devices
adb shell pm list packages | grep org.openforis
```

If no package is listed, run:

```bash
npx expo run:android --variant debug
```
