# Item images

Images of category items and taxa are defined in Arena (`images` prop of the item / taxon: file uuid, picture type, captions, credit) and shown during data entry.

## Download

The image files are part of the survey package (`surveyfiles/<fileUuid>.bin`, like preloaded map layers), stored in the survey package folder (`SurveyFSRepository`).

When a survey is updated, the app sends the uuids of the item images already on the device (`POST api/mobile/survey/:id/package` with `excludedFileUuids`): the server leaves them out of the package and the app moves them into the new package folder, if the updated survey still uses them. An image file never changes (a new image in Arena is a new file uuid), so a kept file is always up to date. Servers without the POST endpoint (404) get the usual GET request, with every file.

## Data entry

- `ItemImages.getDisplay(cycle)(nodeDef)` reads the `itemImagesDisplay` layout prop set in Arena: `none`, `thumbnails` (default) or `tiles` (large images above the checkboxes / radio buttons).
- Code attributes: thumbnails or tiles next to the checkboxes / radio buttons, thumbnails of the selected items in the dropdown preview and in the read-only value.
- Taxon attributes: thumbnail of the selected taxon.
- Pressing a thumbnail opens the viewer (all the images of the item with picture type, caption in the survey preferred language, credit).
- The "Show item images" setting (data entry group) hides them all.

## Web preview

In the web preview embedded in Arena there are no survey package files: `useItemImageUri` asks the parent window for each image (`itemImageRequest` message, `PreviewItemImages` in `src/preview/previewItemImages.ts`) and shows the received Blob through an object URL, cached by file uuid. The preview uses the default settings (`SettingsActions.initDefaultSettings`), so the images are shown.
