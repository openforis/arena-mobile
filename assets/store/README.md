# Store listing images

Images to upload to Google Play Console and App Store Connect. Not used by the app and not included in its builds.

| Folder / file | Where to upload it | Size (px) |
| --- | --- | --- |
| `android/icon-512x512.png` | Play: App icon | 512 x 512 |
| `android/feature-graphic-1024x500.png` | Play: Feature graphic | 1024 x 500 |
| `android/screenshots/phone/` | Play: Phone screenshots | 1080 x 1920 |
| `android/screenshots/tablet-7-inch/` | Play: 7-inch tablet screenshots | 1440 x 2560 |
| `android/screenshots/tablet-10-inch/` | Play: 10-inch tablet screenshots | 2560 x 1440 |
| `apple/screenshots/iphone-large/` | App Store: iPhone, large display | 1320 x 2868 |
| `apple/screenshots/iphone-medium/` | App Store: iPhone, medium display | 1206 x 2622 |
| `apple/screenshots/ipad-13-inch/` | App Store: iPad 13" | 2064 x 2752 |
| `apple/product-page-header-3840x1646.png` | App Store: product page header (optional) | 3840 x 1646 |
| `apple/search-results-3840x2560.jpg` | App Store: search results (optional) | 3840 x 2560 |
| `apple/universal-asset-5244x2950.png` | App Store: header and search, instead of the two above (optional) | 5244 x 2950 |

The screenshots show version 3.1.4 with sample data based on the demo survey.

- Google Play: captures of the Android emulator on a branded background with a title, taken by `yarn store:screenshots:android` (see `e2e/README.md`).
- App Store: web build of the app, full screen at the size and safe areas of the device, without frames or titles. The iOS status bar and home indicator are added to the capture: replace these files with captures from a device or the iOS Simulator when available.

## Photos

The photos of the land cover classes and species come from the import template examples of [Arena](https://github.com/openforis/arena/blob/master/server/modules/survey/manager/itemImagesTemplateExamples/SOURCES.md) (Wikimedia Commons, public domain or CC0).

## Maps

The satellite images in the map screenshots are Esri World Imagery: keep the credit shown at the bottom of the map visible.
