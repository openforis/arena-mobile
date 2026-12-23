# Change Log

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.1.4] - 2026-12-23

### Changed

- New look of the app, with the Open Foris colors (light and dark themes): home page, record form, records and surveys lists, tables and settings;
- Records list: records shown as cards by default, instead of a table;
- Coordinate attribute: buttons with text (Show on map, Navigate to target, Target location) below the values;
- Images viewer: swipe to move between the images, also in full screen;
- Privacy policy rewritten, with details on the data collected and the device features used;
- Updated dependencies (Expo SDK 58 patch updates, @openforis/arena-core 3.4.0);

### Fixed

- Code and taxon attributes: images of the selected item visible also when the record is locked or the attribute is not editable;
- Records created by another user: applicability, editability and default values depending on the user (e.g. `userProp`) are evaluated again when the record is opened;
- Record open in the editor: the values depending on the user are evaluated again also when the record is updated by the automatic synchronization or when the logged in user changes;
- Logged in user properties refreshed when a survey is selected and when records are downloaded from the server;

## [3.1.3] - 2026-12-15

### Changed

- Updated dependencies (Expo SDK 58 patch updates, React Native 0.88.2, @openforis/arena-core 3.3.1);
- Records: the ancestors of the current entity are found going up the parent nodes; the node hierarchy is still added to the exported records, for the Arena servers not updated yet;

## [3.1.2] - 2026-12-10

### Changed

- Images viewer: no title (the item label is shown as header); tap the image to see it in full screen, with pinch or double tap to zoom and drag to pan;
- Code attributes: the image of the selected item is shown inside the dropdown button, and inside each selected item chip for multiple codes;
- Taxon attributes (multiple): the search is available only in the last value, the others can only be deleted; the delete button stays visible with long taxon names;

### Fixed

- Multiple attributes: error updating a value just added;

## [3.1.1] - 2026-12-09

### Changed

- Code attributes (multiple): in the dropdown preview, the image of each selected item is shown next to it;

## [3.1.0] - 2026-12-09

### Added

- Code and taxon attributes: images of the category items and taxa (added in Arena), shown as thumbnails or tiles next to the choices, in the dropdowns and in the taxon search results;
- Images viewer: tap an image to enlarge it and browse the other images of the item, with picture type, caption and credit;
- Taxon attribute: the selected taxon with images is shown as a card with a larger image, the scientific and vernacular names and the code;
- Settings: "Show item images" option, to hide the images of the items;

### Changed

- Code attributes: choices laid out with radio button (or checkbox), image and label, as a list or as tiles, following the "Item images" option of the attribute in Arena;

## [3.0.3] - 2026-12-03

### Added

- Records list: "Continue last record" card, to open the record modified most recently on its last edited page;
- Records list: filter chips (To send, With errors, Modified today) and an icon with the upload state of each record (not sent yet, modified after sending, sent);

### Changed

- Surveys: local and server surveys in a single screen, with "In device" and "On server" tabs; the updates of the local surveys are checked automatically (no more "Check updates" button);

- Error messages: errors in survey expressions (e.g. default values) show the attribute, the expression and the cause, instead of a code like "record.updateSelfAndDependentsDefaultValues";

### Fixed

- New record: "record.updateSelfAndDependentsDefaultValues" error with surveys whose default values reference other attributes with `this.` (e.g. `this.region`): these expressions work again as in the previous versions;

## [3.0.2] - 2026-11-28

### Changed

- Connection to server: "Request access" replaced by "Create an account", new users can now create their Arena account directly;
- Send data: large amounts of data (e.g. many photos) are sent in smaller parts, one after the other ("Part X of N");
- Send data: a clear message is shown when there is not enough free disk space to prepare the data;
- Translations: Indonesian labels improved;
- Libraries updated and unused ones removed;

### Fixed

- Send data: "unable to zip" error when sending a large amount of data on iOS;
- General improvements and bug fixing;

## [3.0.1] - 2026-11-27

### Added

- Expressions: new functions `appId()`, `appIdLabel()` ("Arena" or "Arena Mobile"), `appVersion()`, `appPlatform()` (evaluated again when a record is edited with another app, platform or app version), `nodeDateCreated(node)` and `nodeDateModified(node)` (e.g. `nodeDateModified(parent(this))`);
- Local surveys list: survey description shown, like in the remote surveys list;
- Remote surveys list: "updated" status shown when a newer version of a local survey is published;
- Coordinate attribute: warning shown when the GPS location cannot be converted to the selected SRS;

### Changed

- Web preview: app platform reported as "web" instead of "ios";

### Fixed

- Coordinate attribute: crash when the GPS location cannot be converted to the selected SRS;
- Location averaging: invalid values when altitude, altitude accuracy or speed are missing;
- Slider: value not set correctly on Android 8.1 and earlier;
- General improvements and bug fixing;

## [3.0.0] - 2026-11-19

### Added

- Connection to server: sign in with Google, Microsoft or the sign-in of your organization, if supported by the Arena server (registered users only);
- Connection to server: "Request access" banner for new users;

### Changed

- New app logo;
- Connection to server: two-step verification after a sign-in with Google or Microsoft, showing the email of the Arena account;
- Translations: missing labels completed in all languages;
- Android: the app can be installed on devices without portrait screen or Wi-Fi (e.g. some tablets and rugged devices);

### Fixed

- Logout: session not closed on the server;
- General improvements and bug fixing;

## [2.11.4] - 2026-11-18

### Added

- Amharic and Swedish languages;
- External GPS: support for Juniper Systems Geode receivers (Android);
- Offline maps: import of GeoTIFF maps (e.g. orthophotos, scanned map sheets); the "PDF maps" tab is now "Imported maps";

### Changed

- Faster app startup and data entry;
- Records list: table view split into pages;

### Fixed

- Value typed in a field sometimes lost when moving quickly to another entity;
- Data export (CSV): cancel not working;
- Send data to server: records with errors not detected when the survey doesn't allow sending them;
- General improvements and bug fixing;

## [2.11.2] - 2026-11-11

### Fixed

- Records map: with PDF maps, the button to choose the layers to show (records, areas of interest, map layers) was covered by the PDF maps button;
- Position tracking: tracking not stopped when leaving the record editor without the "go to list of records" confirmation (e.g. iOS swipe back);
- General improvements and bug fixing;

## [2.11.1] - 2026-11-11

### Added

- About screen: link to the user manual of the installed version, in the language of the app (English if not available);

### Changed

- Connection to server: two-step verification (2FA) with a 6-digit code input and the option to use a backup code;
- Survey guest role: new records and clones not allowed, records shown as read-only;

### Fixed

- Read-only hyperlink text attributes: link not pointing to the attribute value;
- General improvements and bug fixing;

### Security

- Data export with files: file names of file attributes cannot point outside the export folder;
- Survey field manual link: opened only if it is an http(s) link;

## [2.11.0] - 2026-11-07

### Added

- Records map: areas of interest and map layers (KML or GeoJSON) defined in the survey;

### Changed

- Records map: layers grouped by type in the layers panel;

### Fixed

- Android: misplaced autofill highlight in text inputs;
- General improvements and bug fixing;

## [2.10.9] - 2026-11-05

### Fixed

- Date and time default values (e.g. now()) shown in UTC instead of the device local time;

## [2.10.8] - 2026-11-03

### Changed

- Connection to server: when logged in, show the current user and a logout button; restyled login form;

### Fixed

- More reliable data saving (database, settings, record edits made in quick succession);
- General improvements and bug fixing;

## [2.10.7] - 2026-11-03

### Fixed

- Error when attaching a picture from the gallery to a file attribute (nodes index not initialized);
- General improvements and bug fixing;

## [2.10.6] - 2026-10-30

### Added

- Surveys are downloaded together with their files (e.g. areas of interest);
- Records of other user groups can be viewed as read-only;
- Entity list: choose which columns to show;

### Changed

- Records and surveys lists: new cards view;

### Fixed

- General improvements and bug fixing;

## [2.10.5] - 2026-10-26

### Changed

- Layout adjustments;

## [2.10.4] - 2026-10-25

### Added

- "What's new" dialog: carousel of the new features (geospatial attribute, offline maps, records on the map, auto-sync, external GPS devices), shown on startup and in the About screen;

## [2.10.3] - 2026-10-22

### Fixed

- General improvements and bug fixing;

## [2.10.2] - 2026-10-21

### Added

- Warn when the app version is not supported by the server;
- Map app chooser: "Other app" choice; MAPS.ME / Organic Maps support (Android);

### Changed

- Offline map area editor: step-by-step guide, more space for the map;
- Dialogs: single close button in the title bar;

## [2.10.1] - 2026-10-21

### Fixed

- General improvements and bug fixing;

## [2.10.0] - 2026-10-20

### Fixed

- General improvements and bug fixing;
- Settings: GPS source dropdown shows the selected value;

## [2.9.1] - 2026-10-16

### Added

- Support conditional "required" attributes;

## [2.9.0] - 2026-10-16

### Added

- Records list: map view;
- Alternative maps and Offline map area download;
- Offline maps: support georeferenced PDF files;
- Manually moving a sample point on the map;

## [2.8.3] - 2026-10-09

### Fixed

- Clear values that become non-applicable when deleting or adding nodes;
- BadElf external GPS device: support old protocols (iOS);

## [2.8.2] - 2026-10-06

### Fixed

- Clear values that become non-applicable when deleting or adding nodes;
- BadElf external GPS device: support old protocols (iOS);

## [2.8.1] - 2026-10-02

### Fixed

- Conflicting records auto-sync improvements;

## [2.8.0] - 2026-10-02

### Added

- Data auto-sync option;
- Record list: allow re-validating records;
- Offline maps;

## [2.7.5] - 2026-08-28

### Added

- Allow merging records with same internal identifier (modified both client and server side);

## [2.7.4] - 2026-08-23

### Added

- Support min count items auto-creation;

## [2.7.3] - 2026-08-14

### Fixed

- Record completion progress bar: added option to show/hide it in Settings;

## [2.7.2] - 2026-08-10

### Added

- Record completion progress bar;

## [2.7.1] - 2026-08-06

### Added

- Support audio file type;

## [2.7.0] - 2026-07-29

### Added

- Support user grouping;

## [2.6.5] - 2026-07-22

### Added

- Support external GPS devices;

## [2.6.4] - 2026-07-09

### Fixed

- Bug fixing: dependencies update;

## [2.6.3] - 2026-06-23

### Fixed

- Navigate to location: support "distance" and "geoDistance" functions;

## [2.6.2] - 2026-06-12

### Fixed

- Navigate to location: added radar view;

## [2.6.1] - 2026-06-10

### Fixed

- Navigate to location: improved layout;

### Added

## [2.6.0] - 2026-06-08

### Added

- Support "editable if" and "visible if"
- Left side drawer: layout improvements;

## [2.5.9] - 2026-05-23

### Fixed

- Read-only attributes appearing as editable;

## [2.5.8] - 2026-05-20

### Fixed

- Navigate to location: improved layout;

## [2.5.7] - 2026-05-19

### Fixed

- Entity list: do not show "hidden" attributes;

## [2.5.6] - 2026-05-16

### Fixed

- Record list / options menu: layout adjustments;

## [2.5.5] - 2026-05-12

### Fixed

- Fixed error opening validation report with survey having key attributes inside single entities;
- Hide key attribute locking for read-only attributes;

## [2.5.4] - 2026-05-10

### Fixed

- Do not show "Update survey" dialog after unexpected errors;

## [2.5.3] - 2026-05-08

### Fixed

- Bug fixes (handle record creation errors);

## [2.5.2] - 2026-04-27

### Fixed

- Bug fixes (key attribute locked when editing new records);

## [2.5.1] - 2026-04-25

### Added

- Confirm clearing attributes and entities becoming not relevant;
- Key attributes edit locking;

## [2.5.0] - 2026-04-07

### Added

- Japanese translation;

## [2.4.1] - 2026-04-02

### Fixed

- Fixed error uploading data;

## [2.4.0] - 2026-03-30

### Added

- Auto fetch, update and select survey when there is only one available;

## [2.3.11] - 2026-03-14

### Fixed

- Enumerated entities: do not allow deleting items;

## [2.3.10] - 2026-03-01

### Added

- Taxon attribute: support "Vernacular name always included if only one" option;

## [2.3.9] - 2026-02-23

### Fixed

- CSV data export: fixed error exporting missing files;

## [2.3.8] - 2026-02-24

### Fixed

- Image preview not showing in iOS;

## [2.3.7] - 2026-02-17

### Added

- Image file attribute: allow image rotation;

## [2.3.6] - 2026-02-13

### Added

- Support for 2FA;

## [2.3.5] - 2026-02-11

### Fixed

- Data upload error in iOS;

## [2.3.4] - 2026-02-07

### Fixed

- Improved data upload;

## [2.3.3] - 2026-01-28

### Fixed

- Data list: allow deletion;

## [2.3.2] - 2026-01-23

### Fixed

- Bug fixes;

## [2.3.1] - 2026-01-22

### Added

- Login using QR code generated from Arena;

## [2.3.0] - 2026-01-19

### Added

- Support new Arena authentication system (JWT);

## [2.2.6] - 2026-01-12

### Fixed

- Location navigator rotation when screen orientation changes;

## [2.2.5] - 2026-01-10

### Added

- CSV data export: allow exporting attached files;

## [2.2.4] - 2026-01-09

### Added

- CSV data export;

### Fixed

- Compass layout issue (landscape display mode);

## [2.2.3] - 2025-12-11

### Added

- Location readings average (added settings option);
- Settings: logs export;

## [2.2.2] - 2025-11-28

### Added

- Entity summary table: allow sorting;
- Updated logo;

## [2.2.1] - 2025-11-16

### Fixed

- Selected code attribute value not showing properly;

## [2.2.0] - 2025-11-15

### Fixed

- Layout adjustments (record edit drawer);
- Settings screen: error in Android previous to 8;
- Settings screen: dropdown selector disabling after selecting an already selected value;
- Record list: fixed sorting by summary attributes;

## [2.1.7] - 2025-10-16

### Fixed

- Updated translations;
- Updated dependencies;
- Fixed error selecting images from gallery in Android 8;

## [2.1.6] - 2025-10-13

### Fixed

- Access to media library: fixed permissions request;

## [2.1.5] - 2025-10-10

### Added

- Records list: include summary attributes in single entities;

### Fixed

## [2.1.4] - 2025-10-03

### Fixed

- File attribute (image): keep media location when selecting image from gallery;
- Data upload (big files): upload data in chunks to allow retrying;

## [2.1.3] - 2025-09-24

### Added

- Records list: include column with errors;
- Prevent uploading records with errors (optional);

## [2.1.2] - 2025-08-11

### Fixed

- Bottom navigation bar: show only entities in own pages;

### Added

- Code attribute: show it in different color if item is selected;

## [2.1.1] - 2025-07-30

### Added

- Data export - upload to server: show progress bar;

## [2.1.0] - 2025-07-24

### Added

- Image file attribute: store location information; show location on map;

## [2.0.17] - 2025-07-18

### Fixed

- Previous cycle linkage;

## [2.0.16] - 2025-07-14

### Fixed

- Multiple entities: do not allow adding new enities if max count is reached;

## [2.0.15] - 2025-07-02

### Fixed

- Improved image resize speed;

## [2.0.14] - 2025-06-20

### Added

- Record editor: continue from last edited page;
- Records list: added symbols legend;

### Fixed

- Multiple entity creation: added delay to avoid data storage issues;

## [2.0.13] - 2025-06-12

### Added

- Settings: added maximum file size limit;

## [2.0.12] - 2025-06-03

### Fixed

- Fixed coordinate attribute not editable in some cases;

## [2.0.11] - 2025-05-29

### Fixed

- Fixed taxon autocompletion filtering;

## [2.0.10] - 2025-05-28

### Fixed

- Fixed single code attribute de-selection;

## [2.0.9] - 2025-05-26

### Fixed

- Fixed category items filtering;
- Fixed coordinate attribute compass target location calculation;

## [2.0.8] - 2025-05-21

### Fixed

- Fixed error opening records created with old surveys;

## [2.0.7] - 2025-05-16

### Fixed

- Taxon autocomplete: show vernacular names in single row;

## [2.0.6] - 2025-05-04

### Added

- Expressions: support new custom functions (recordOwnerName etc.);

## [2.0.5] - 2025-04-17

### Added

- Data entry: limit items' selection when max count is reached;

### Fixed

- Fixed bottom bar navigation inside single entity;

## [2.0.4] - 2025-04-15

### Added

- Support enumerated entities using hierarchical code attributes;
- Multiple entities summary: display all columns when screen is rotated (landscape mode);

## [2.0.3] - 2025-03-06

### Added

- Support new survey security properties (data download/upload from mobile);
- Support dateTimeDiff function in expressions;
- Support "Include in previous cycle link" option;

## [2.0.2] - 2025-03-02

### Fixed

- Fixed records list sync in iOS;

## [2.0.1] - 2025-03-01

### Fixed

- Fixed translations; layout adjustments;

## [2.0.0] - 2025-02-13

### First release
