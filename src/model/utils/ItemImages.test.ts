import { ArenaAnyNodeDef, ArenaSurvey } from "@openforis/arena-core";

import { ItemImages, ItemImagesDisplay } from "./ItemImages";

const image1 = {
  fileUuid: "f1",
  name: "leaf.WEBP",
  captions: { en: "Leaf", fr: "Feuille" },
};
const image2 = { fileUuid: "f2", name: "bark.jpg" };

const item = { uuid: "i1", props: { code: "1", images: [image1, image2] } };

describe("ItemImages", () => {
  it("gets the images of an item, skipping invalid ones", () => {
    expect(ItemImages.getImages(item)).toEqual([image1, image2]);
    expect(ItemImages.getMainImage(item)).toBe(image1);
    expect(
      ItemImages.getImages({ props: { images: [null, { name: "x" }] } }),
    ).toEqual([]);
    expect(ItemImages.getImages({ props: {} })).toEqual([]);
    expect(ItemImages.hasImages(undefined)).toBe(false);
  });

  it("gets the caption in the given language, or the first one", () => {
    expect(ItemImages.getCaption("fr")(image1)).toBe("Feuille");
    expect(ItemImages.getCaption("es")(image1)).toBe("Leaf");
    expect(ItemImages.getCaption("en")(image2)).toBeUndefined();
  });

  it("gets the file extension from the image name", () => {
    expect(ItemImages.getExtension(image1)).toBe("webp");
    expect(ItemImages.getExtension({ fileUuid: "f3" })).toBeUndefined();
  });

  it("collects the image file uuids of category items and taxa", () => {
    const survey = {
      refData: {
        categoryItemIndex: { i1: item },
        taxonIndex: { t1: { uuid: "t1", props: { images: [image2] } } },
      },
    } as unknown as ArenaSurvey;
    expect(ItemImages.getSurveyImageFileUuids(survey).sort()).toEqual([
      "f1",
      "f2",
    ]);
    expect(ItemImages.getSurveyImageFileUuids({} as ArenaSurvey)).toEqual([]);
  });

  it("gets the display type from the node def layout of the cycle", () => {
    const nodeDef = {
      props: {
        layout: { "0": { itemImagesDisplay: "tiles" }, "1": {} },
      },
    } as unknown as ArenaAnyNodeDef;
    expect(ItemImages.getDisplay("0")(nodeDef)).toBe(ItemImagesDisplay.tiles);
    expect(ItemImages.getDisplay("1")(nodeDef)).toBe(
      ItemImagesDisplay.thumbnails,
    );
  });
});
