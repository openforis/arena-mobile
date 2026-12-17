import { ArenaAnyNodeDef, ArenaSurvey, ArenaUuid } from "@openforis/arena-core";

// Images of category items and taxa (`images` prop), defined in Arena; the files are in the survey package

export type ItemImage = {
  fileUuid: ArenaUuid;
  name?: string;
  size?: number;
  pictureType?: string;
  captions?: Record<string, string>;
  credit?: string;
};

export enum ItemImagesDisplay {
  none = "none",
  thumbnails = "thumbnails",
  tiles = "tiles",
}

type ItemWithProps = { props?: object } | null | undefined;

const getImages = (item: ItemWithProps): ItemImage[] => {
  const images = (item?.props as { images?: unknown } | undefined)?.images;
  return Array.isArray(images)
    ? images.filter((image): image is ItemImage => !!image?.fileUuid)
    : [];
};

const getMainImage = (item: ItemWithProps): ItemImage | undefined =>
  getImages(item)[0];

const hasImages = (item: ItemWithProps): boolean => getImages(item).length > 0;

const getCaption =
  (lang: string | undefined) =>
  (image: ItemImage): string | undefined => {
    const { captions } = image;
    if (!captions) return undefined;
    return (lang ? captions[lang] : undefined) ?? Object.values(captions)[0];
  };

const getExtension = (image: ItemImage): string | undefined => {
  const match = /\.([a-z0-9]+)$/i.exec(image.name ?? "");
  return match?.[1]?.toLowerCase();
};

// file uuids of the images of every category item and taxon in the survey ref data
const getSurveyImageFileUuids = (
  survey: ArenaSurvey | null | undefined,
): ArenaUuid[] => {
  const refData = survey?.refData;
  if (!refData) return [];
  const items = [
    ...Object.values(refData.categoryItemIndex ?? {}),
    ...Object.values(refData.taxonIndex ?? {}),
  ];
  const uuids = new Set<ArenaUuid>();
  for (const item of items) {
    for (const image of getImages(item)) {
      uuids.add(image.fileUuid);
    }
  }
  return [...uuids];
};

// layout prop set in Arena (thumbnails when not specified)
const getDisplay =
  (cycle: string | undefined) =>
  (nodeDef: ArenaAnyNodeDef): ItemImagesDisplay => {
    const layout = (nodeDef.props as { layout?: Record<string, unknown> })
      ?.layout;
    const layoutCycle = (layout?.[cycle ?? "0"] ?? {}) as {
      itemImagesDisplay?: string;
    };
    const display = layoutCycle.itemImagesDisplay;
    return Object.values(ItemImagesDisplay).includes(
      display as ItemImagesDisplay,
    )
      ? (display as ItemImagesDisplay)
      : ItemImagesDisplay.thumbnails;
  };

export const ItemImages = {
  getImages,
  getMainImage,
  hasImages,
  getCaption,
  getExtension,
  getSurveyImageFileUuids,
  getDisplay,
};
