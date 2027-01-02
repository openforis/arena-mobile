# Change Log

What's new, changed and fixed in each version of Arena Mobile.

## [3.1.7] - 2027-01-02

### Changed

- General improvements;

## [3.1.6] - 2026-12-29

### Fixed

- Data entry: fields that should appear after a change in another field sometimes stayed hidden (problem introduced in 3.1.5);

## [3.1.5] - 2026-12-27

### Changed

- Key fields already filled in are now protected from accidental changes: press the lock icon next to a field to edit it;
- New background at the top of the home page;
- General improvements;

### Fixed

- Android: online maps (e.g. satellite) not visible;
- iPhone and iPad: map disappearing when zooming in very close;
- iPhone: the data entry form now works with the VoiceOver screen reader;
- Long names no longer cut off by the edge of the screen in the "New ..." buttons;

## [3.1.4] - 2026-12-23

### Changed

- New look for the whole app, with the Open Foris colors, in both light and dark mode;
- Records list: records are now shown as cards; you can still switch to the table view;
- Coordinates: the buttons to show the point on the map, navigate to the target and see the target location now have a text label, and are placed below the values;
- Images of items and species: swipe left or right to move from one image to the next, also in full screen;
- Privacy policy rewritten, to explain more clearly which data the app uses and why;
- General improvements;

### Fixed

- Images of the selected item or species now visible also when the record is locked or the field cannot be edited;
- Surveys where the fields to fill in depend on the user: when you open a record created by someone else, the fields you can see and edit are now the ones meant for you. They are also kept up to date while the record is open;
- Changes made to your user profile in Arena are now received by the app when you select a survey or download records, without logging in again;

## [3.1.3] - 2026-12-15

### Changed

- General improvements;

## [3.1.2] - 2026-12-10

### Changed

- Images of items and species: tap an image to see it in full screen, then pinch or double tap to zoom in and drag to move around;
- Code fields: the image of the selected item is shown next to its name, also when several items are selected;
- Species fields with more than one value: the search is available only for the last value, and the delete button is always visible, even with long names;

### Fixed

- Error when changing a value just added to a field with more than one value;

## [3.1.1] - 2026-12-09

### Changed

- Code fields with more than one value: the image of each selected item is shown next to it;

## [3.1.0] - 2026-12-09

### Added

- Code and species fields: the images added in Arena are shown next to the choices and in the species search results;
- Tap an image to enlarge it and browse the other images of the same item, with their caption and credit;
- Species fields: the selected species is shown with a larger image, its scientific and common names and its code;
- Settings: new "Show item images" option, to show or hide these images;

### Changed

- Code fields: the choices can be shown as a list or as tiles, as chosen in Arena;

## [3.0.3] - 2026-12-03

### Added

- Records list: "Continue last record" card, to go back to the last record you worked on, at the page where you left it;
- Records list: filters to show only the records to send, with errors or modified today, and an icon that shows whether each record has been sent;

### Changed

- Surveys: the surveys in the device and on the server are now in a single screen, with two tabs; the app checks for survey updates automatically;
- Clearer messages when a calculation defined in the survey fails;

### Fixed

- Error when creating a new record in surveys where the initial value of a field is taken from another field;

## [3.0.2] - 2026-11-28

### Changed

- Connection to server: new users can now create their Arena account directly, with "Create an account";
- Send data: large amounts of data (e.g. many photos) are sent in smaller parts, one after the other;
- Send data: a clear message is shown when there is not enough free space in the device;
- Improved Indonesian translation;

### Fixed

- Send data: error when sending a large amount of data on iPhone and iPad;
- General improvements and bug fixes;

## [3.0.1] - 2026-11-27

### Added

- For survey designers: new functions to know which app, app version and type of device are used to fill in a record, and when a value was created or modified;
- Surveys in the device: the description of each survey is shown;
- Surveys on the server: the surveys with a newer version available are marked as "updated";
- Coordinates: a warning is shown when the GPS location cannot be converted to the selected coordinate system;

### Fixed

- Coordinates: the app closed unexpectedly when the GPS location could not be converted to the selected coordinate system;
- Coordinates: wrong values when averaging several GPS readings, if some information (e.g. the altitude) was missing;
- Sliders not working correctly on Android 8.1 and earlier;
- General improvements and bug fixes;

## [3.0.0] - 2026-11-19

### Added

- Connection to server: sign in with Google, Microsoft or the account of your organization, if the Arena server supports it (registered users only);
- Connection to server: new users can request access to Arena;

### Changed

- New app logo;
- Connection to server: two-step verification also when you sign in with Google or Microsoft;
- Translations completed in all languages;
- Android: the app can be installed on more devices (e.g. some tablets and rugged devices);

### Fixed

- Logging out from the app now also logs you out from the server;
- General improvements and bug fixes;

## [2.11.4] - 2026-11-18

### Added

- New languages: Amharic and Swedish;
- External GPS: support for Juniper Systems Geode receivers (Android);
- Offline maps: you can import GeoTIFF maps (e.g. aerial photos or scanned maps); the "PDF maps" tab is now called "Imported maps";

### Changed

- The app starts faster and data entry is quicker;
- Records list: the table is now split into pages;

### Fixed

- Values sometimes lost when moving quickly to another page after typing them;
- Data export (CSV): the export could not be canceled;
- Send data: records with errors were sent even when the survey does not allow it;
- General improvements and bug fixes;

## [2.11.2] - 2026-11-11

### Fixed

- Records map: the button to choose what to show on the map was hidden by another button when using PDF maps;
- Position tracking: in some cases it was not stopped when leaving a record;
- General improvements and bug fixes;

## [2.11.1] - 2026-11-11

### Added

- About page: link to the user manual, in your language when available;

### Changed

- Connection to server: easier two-step verification, with the option to use a backup code;
- Guest users of a survey can only view the records, not add or copy them;

### Fixed

- Links in read-only fields not opening the right page;
- General improvements and bug fixes;

### Security

- Safer export of data with files;
- Safer opening of the links to the survey manual;

## [2.11.0] - 2026-11-07

### Added

- Records map: shows the areas of interest and the map layers included in the survey;

### Changed

- Records map: the layers are grouped by type;

### Fixed

- Android: highlighted area in the wrong place when filling in text automatically;
- General improvements and bug fixes;

## [2.10.9] - 2026-11-05

### Fixed

- Dates and times filled in automatically did not follow the time zone of the device;

## [2.10.8] - 2026-11-03

### Changed

- Connection to server: when you are logged in, your user and a logout button are shown; new look of the login page;

### Fixed

- Data is saved more reliably, also when making many changes quickly;
- General improvements and bug fixes;

## [2.10.7] - 2026-11-03

### Fixed

- Error when attaching a picture from the gallery;
- General improvements and bug fixes;

## [2.10.6] - 2026-10-30

### Added

- Surveys are downloaded together with their files (e.g. areas of interest);
- Records of other user groups can be viewed, but not modified;
- Data entry tables: choose which columns to show;

### Changed

- Records and surveys lists: new view with cards;

### Fixed

- General improvements and bug fixes;

## [2.10.5] - 2026-10-26

### Changed

- Small improvements to the look of the app;

## [2.10.4] - 2026-10-25

### Added

- "What's new" window, with a guide to the new features, shown when the app starts and in the About page;

## [2.10.3] - 2026-10-22

### Fixed

- General improvements and bug fixes;

## [2.10.2] - 2026-10-21

### Added

- Warning when the version of the app is not supported by the server;
- Navigation with other map apps: "Other app" choice, and support for MAPS.ME and Organic Maps (Android);

### Changed

- Offline maps: step-by-step guide to choose the area to download, and more space for the map;
- Windows have a single close button, next to the title;

## [2.10.1] - 2026-10-21

### Fixed

- General improvements and bug fixes;

## [2.10.0] - 2026-10-20

### Fixed

- Settings: the selected GPS source is now shown correctly;
- General improvements and bug fixes;

## [2.9.1] - 2026-10-16

### Added

- Fields can be required only in certain cases, as defined in the survey;

## [2.9.0] - 2026-10-16

### Added

- Records list: view the records on a map;
- Choose among different maps, and download an area of the map to use it offline;
- Offline maps: you can use PDF maps that include their geographic position;
- Move a sampling point by hand on the map;

## [2.8.3] - 2026-10-09

### Fixed

- Values of fields that no longer apply are now deleted when adding or removing items;
- Bad Elf external GPS: support for older devices (iPhone and iPad);

## [2.8.2] - 2026-10-06

### Fixed

- Values of fields that no longer apply are now deleted when adding or removing items;
- Bad Elf external GPS: support for older devices (iPhone and iPad);

## [2.8.1] - 2026-10-02

### Fixed

- Automatic synchronization: better handling of records modified both in the device and on the server;

## [2.8.0] - 2026-10-02

### Added

- Option to synchronize the data with the server automatically;
- Records list: check the records for errors again;
- Offline maps;

## [2.7.5] - 2026-08-28

### Added

- Records modified both in the device and on the server can be merged;

## [2.7.4] - 2026-08-23

### Added

- When a survey requires a minimum number of items, they are added automatically;

## [2.7.3] - 2026-08-14

### Fixed

- Record completion progress bar: new option in the settings to show or hide it;

## [2.7.2] - 2026-08-10

### Added

- Progress bar showing how much of a record has been completed;

## [2.7.1] - 2026-08-06

### Added

- Audio files can be attached to a record;

## [2.7.0] - 2026-07-29

### Added

- Support for user groups;

## [2.6.5] - 2026-07-22

### Added

- Support for external GPS devices;

## [2.6.4] - 2026-07-09

### Fixed

- General improvements and bug fixes;

## [2.6.3] - 2026-06-23

### Fixed

- Navigate to location: support for more ways to calculate distances in the survey;

## [2.6.2] - 2026-06-12

### Fixed

- Navigate to location: new radar view;

## [2.6.1] - 2026-06-10

### Fixed

- Navigate to location: improved look;

## [2.6.0] - 2026-06-08

### Added

- Fields can be shown or made editable only in certain cases, as defined in the survey;
- Improved side menu;

## [2.5.9] - 2026-05-23

### Fixed

- Read-only fields looked like they could be edited;

## [2.5.8] - 2026-05-20

### Fixed

- Navigate to location: improved look;

## [2.5.7] - 2026-05-19

### Fixed

- Data entry tables: hidden fields are no longer shown;

## [2.5.6] - 2026-05-16

### Fixed

- Records list: improved options menu;

## [2.5.5] - 2026-05-12

### Fixed

- Error when opening the list of validation errors in some surveys;
- The option to lock the fields that identify a record is no longer shown when they are read-only;

## [2.5.4] - 2026-05-10

### Fixed

- The "Update survey" message is no longer shown after unexpected errors;

## [2.5.3] - 2026-05-08

### Fixed

- Better handling of errors when creating a record;

## [2.5.2] - 2026-04-27

### Fixed

- The fields that identify a record were locked in new records;

## [2.5.1] - 2026-04-25

### Added

- Confirmation asked before deleting the values of fields that no longer apply;
- The fields that identify a record are locked, to avoid changing them by mistake;

## [2.5.0] - 2026-04-07

### Added

- Japanese translation;

## [2.4.1] - 2026-04-02

### Fixed

- Error when sending data;

## [2.4.0] - 2026-03-30

### Added

- When only one survey is available, it is downloaded, updated and selected automatically;

## [2.3.11] - 2026-03-14

### Fixed

- Tables with a fixed list of items: the items can no longer be deleted;

## [2.3.10] - 2026-03-01

### Added

- Species fields: the common name can be included automatically when there is only one;

## [2.3.9] - 2026-02-23

### Fixed

- Data export (CSV): error when some files were missing;

## [2.3.8] - 2026-02-24

### Fixed

- Image preview not shown on iPhone and iPad;

## [2.3.7] - 2026-02-17

### Added

- Images can be rotated;

## [2.3.6] - 2026-02-13

### Added

- Support for two-step verification when logging in;

## [2.3.5] - 2026-02-11

### Fixed

- Error when sending data on iPhone and iPad;

## [2.3.4] - 2026-02-07

### Fixed

- Sending data is more reliable;

## [2.3.3] - 2026-01-28

### Fixed

- Records can be deleted from the list;

## [2.3.2] - 2026-01-23

### Fixed

- Bug fixes;

## [2.3.1] - 2026-01-22

### Added

- Log in by scanning a QR code created in Arena;

## [2.3.0] - 2026-01-19

### Added

- Support for the new login system of Arena;

## [2.2.6] - 2026-01-12

### Fixed

- Navigate to location: wrong direction when rotating the screen;

## [2.2.5] - 2026-01-10

### Added

- Data export (CSV): the attached files can be included;

## [2.2.4] - 2026-01-09

### Added

- Data export in CSV format;

### Fixed

- Compass not shown correctly when the screen is horizontal;

## [2.2.3] - 2025-12-11

### Added

- Coordinates: average of several GPS readings, for a better accuracy (option in the settings);
- Settings: export the app logs, useful when asking for support;

## [2.2.2] - 2025-11-28

### Added

- Data entry tables can be sorted;
- Updated logo;

## [2.2.1] - 2025-11-16

### Fixed

- Code fields: selected value not shown correctly;

## [2.2.0] - 2025-11-15

### Fixed

- Improved side menu in the data entry page;
- Settings: error on versions of Android earlier than 8;
- Settings: lists of options stopped working after choosing the option already selected;
- Records list: sorting not working correctly on some columns;

## [2.1.7] - 2025-10-16

### Fixed

- Updated translations;
- Error when choosing images from the gallery on Android 8;

## [2.1.6] - 2025-10-13

### Fixed

- Problem with the permission to access photos and videos;

## [2.1.5] - 2025-10-10

### Added

- Records list: more summary information can be shown;

## [2.1.4] - 2025-10-03

### Fixed

- Images chosen from the gallery keep the information on where they were taken;
- Large files are sent in smaller parts, so that sending can be retried after a problem;

## [2.1.3] - 2025-09-24

### Added

- Records list: new column showing the errors;
- Sending records with errors can be prevented (optional);

## [2.1.2] - 2025-08-11

### Added

- Code fields: the selected item is shown in a different color;

### Fixed

- Navigation bar at the bottom: shows only the sections that have their own page;

## [2.1.1] - 2025-07-30

### Added

- Send data: a progress bar is shown;

## [2.1.0] - 2025-07-24

### Added

- Images: the place where they were taken is saved and can be shown on the map;

## [2.0.17] - 2025-07-18

### Fixed

- Problem with the link to the data of the previous survey cycle;

## [2.0.16] - 2025-07-14

### Fixed

- No more items can be added when the maximum number is reached;

## [2.0.15] - 2025-07-02

### Fixed

- Images are resized faster;

## [2.0.14] - 2025-06-20

### Added

- Data entry: continue from the last page you edited;
- Records list: explanation of the symbols;

### Fixed

- Data entry tables: problems saving the data when adding items;

## [2.0.13] - 2025-06-12

### Added

- Settings: maximum size of the files;

## [2.0.12] - 2025-06-03

### Fixed

- Coordinates could not be edited in some cases;

## [2.0.11] - 2025-05-29

### Fixed

- Species search: wrong results in some cases;

## [2.0.10] - 2025-05-28

### Fixed

- Code fields: the selected item could not be deselected;

## [2.0.9] - 2025-05-26

### Fixed

- Code fields: wrong items shown in some cases;
- Compass: wrong position of the target location;

## [2.0.8] - 2025-05-21

### Fixed

- Error when opening records created with older surveys;

## [2.0.7] - 2025-05-16

### Fixed

- Species search: the common names are shown in a single row;

## [2.0.6] - 2025-05-04

### Added

- For survey designers: new functions available (e.g. to get the name of the record owner);

## [2.0.5] - 2025-04-17

### Added

- No more items can be selected when the maximum number is reached;

### Fixed

- Problem with the navigation bar at the bottom in some pages;

## [2.0.4] - 2025-04-15

### Added

- Tables with a fixed list of items: support for lists organized in levels (e.g. region and province);
- Data entry tables: all the columns are shown when the screen is horizontal;

## [2.0.3] - 2025-03-06

### Added

- Downloading and sending data from the app can be allowed or not in each survey;
- For survey designers: new function to calculate the time between two dates;
- Choose which fields are linked to the data of the previous survey cycle;

## [2.0.2] - 2025-03-02

### Fixed

- Records list: problem with the synchronization on iPhone and iPad;

## [2.0.1] - 2025-03-01

### Fixed

- Improved translations and look of the app;

## [2.0.0] - 2025-02-13

### First release
